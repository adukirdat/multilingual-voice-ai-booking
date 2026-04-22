from faster_whisper import WhisperModel
import io

# Load model once (optimized for speed)
model = WhisperModel("tiny", compute_type="int8")


def transcribe_audio(file, forced_lang=None):
    try:
        # Read audio directly into memory (no disk I/O)
        audio_bytes = file.file.read()
        audio_stream = io.BytesIO(audio_bytes)

        # ⚡ Faster transcription (no file write, beam_size=1)
        segments, info = model.transcribe(
        audio_stream,
        beam_size=1,
        language=forced_lang if forced_lang else None
    )

        # Combine text
        text = " ".join([segment.text for segment in segments]).strip()

        # Detect language
        detected_lang = info.language

        # Language mapping
        language_map = {
            "en": "English",
            "hi": "Hindi",
            "ta": "Tamil",
            "ur": "Hindi"
        }

        language = language_map.get(detected_lang, "Unknown")

        return text, language

    except Exception as e:
        return str(e), "Unknown"