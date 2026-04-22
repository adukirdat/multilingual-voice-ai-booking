from gtts import gTTS
import uuid
import os

AUDIO_DIR = "audio_responses"

# create folder if not exists
os.makedirs(AUDIO_DIR, exist_ok=True)


def generate_speech(text, language="en"):
    try:
        filename = f"{uuid.uuid4()}.mp3"
        filepath = os.path.join(AUDIO_DIR, filename)

        tts = gTTS(text=text, lang=language)
        tts.save(filepath)

        return filepath

    except Exception as e:
        return None