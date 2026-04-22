from services.text_to_speech import generate_speech

def outbound_reminder(user_id, date, time):
    message = f"Reminder: You have an appointment on {date} at {time}"

    audio_file = generate_speech(message, "en")

    return {
        "user_id": user_id,
        "message": message,
        "audio_file": audio_file
    }