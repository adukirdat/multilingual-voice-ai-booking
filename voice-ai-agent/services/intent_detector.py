import re

def detect_intent(text):
    text = text.lower()

    # Booking intent
    if "book" in text or "appointment" in text:
        return "book"

    # Cancel intent
    elif ("cancel" in text or 
          "delete" in text or 
          "remove appointment" in text):
        return "cancel"

    # Reschedule intent
    elif (
        "reschedule" in text
        or "change" in text
        or "move" in text
        or "shift" in text
        or "update" in text
    ):
        return "reschedule"

    return "unknown"


def extract_time(text):
    text = text.lower()

    # Normalize formats like p.m. → pm
    text = text.replace("a.m.", "am").replace("p.m.", "pm")

    # Match time formats like 5 pm, 10am
    match = re.search(r'\b\d{1,2}\s?(am|pm)\b', text)

    return match.group() if match else None


def extract_date(text):
    text = text.lower()

    if "tomorrow" in text:
        return "tomorrow"
    elif "today" in text:
        return "today"

    return None