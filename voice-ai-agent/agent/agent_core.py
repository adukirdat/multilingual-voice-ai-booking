from agent.tools import handle_booking, handle_reschedule, handle_cancellation


def run_agent(intent, date, time, prev_memory):
    if intent == "book":
        return handle_booking(date, time)

    elif intent == "reschedule":
        old_time = prev_memory.get("time")
        return handle_reschedule(date, old_time, time)

    elif intent == "cancel":
        # Reuse memory to fill missing date/time
        if not date:
            date = prev_memory.get("date")
        if not time:
            time = prev_memory.get("time")
        return handle_cancellation(date, time)

    return {
        "status": "unknown",
        "message": "Could not determine action"
    }