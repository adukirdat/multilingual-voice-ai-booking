from fastapi import APIRouter, UploadFile, File
from services.speech_to_text import transcribe_audio
from services.intent_detector import detect_intent, extract_time, extract_date
from memory.user_memory import get_user_memory, update_user_memory
from agent.agent_core import run_agent
from services.text_to_speech import generate_speech
from scheduler.outbound import outbound_reminder
import time

router = APIRouter(prefix="/api/v1", tags=["speech-to-text"])


@router.post("/transcribe")
async def transcribe_audio_endpoint(file: UploadFile = File(...)):
    user_id = "user_1"

    # ⏱️ Start latency timer
    start_time = time.time()

    text, language = transcribe_audio(file)

    intent = detect_intent(text)
    time_val = extract_time(text)
    date = extract_date(text)

    # Get previous memory
    prev_memory = get_user_memory(user_id)

    # Fill missing values from memory
    if not date:
        date = prev_memory.get("date")

    if not time_val:
        time_val = prev_memory.get("time")

    # 🔥 Agent handles decision + tool calling
    result = run_agent(intent, date, time_val, prev_memory)

    # Generate response text
    response_text = result["message"] if result else "Sorry, I couldn't process your request"

    # Map language for TTS
    lang_map = {
        "English": "en",
        "Hindi": "hi",
        "Tamil": "ta"
    }
    tts_lang = lang_map.get(language, "en")

    # 🔊 Generate speech
    audio_file = generate_speech(response_text, tts_lang)

    # Convert file path → URL (cross-platform safe)
    audio_url = "/audio/" + audio_file.split("audio_responses")[-1].replace("\\", "/").replace("//", "/")

    # Update memory after processing
    update_user_memory(user_id, {
        "last_text": text,
        "language": language,
        "intent": intent,
        "date": date,
        "time": time_val
    })

    user_memory = get_user_memory(user_id)

    # ⏱️ End latency timer
    end_time = time.time()
    latency_ms = round((end_time - start_time) * 1000, 2)

    return {
        "text": text,
        "language": language,
        "intent": intent,
        "date": date,
        "time": time_val,
        "memory": user_memory,
        "result": result,
        "latency_ms": latency_ms,
        "audio_url": audio_url
    }


@router.post("/outbound-call")
async def outbound_call():
    user_id = "user_1"

    user_memory = get_user_memory(user_id)

    date = user_memory.get("date")
    time_val = user_memory.get("time")

    if not date or not time_val:
        return {
            "status": "error",
            "message": "No appointment found"
        }

    result = outbound_reminder(user_id, date, time_val)

    # Convert file path → URL
    audio_url = "/audio/" + result["audio_file"].split("audio_responses")[-1].replace("\\", "/").replace("//", "/")

    return {
        "status": "success",
        "message": result["message"],
        "audio_url": audio_url
    }