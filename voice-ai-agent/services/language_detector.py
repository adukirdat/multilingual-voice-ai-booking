from langdetect import detect, DetectorFactory
import re

# Make detection consistent
DetectorFactory.seed = 0

def clean_text(text):
    # Remove punctuation and extra spaces
    text = re.sub(r'[^\w\s]', '', text)
    return text.strip()


def detect_language(text):
    try:
        cleaned = clean_text(text)

        # If text too short → unreliable
        if len(cleaned) < 5:
            return "Unknown"

        lang = detect(cleaned)

        if lang == "en":
            return "English"
        elif lang == "hi":
            return "Hindi"
        elif lang == "ta":
            return "Tamil"
        else:
            return "Unknown"

    except Exception as e:
        return "Unknown"