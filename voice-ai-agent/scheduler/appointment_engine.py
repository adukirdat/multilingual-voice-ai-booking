appointments = []


def is_slot_available(date, time):
    for appt in appointments:
        if appt["date"] == date and appt["time"] == time:
            return False
    return True


def book_appointment(date, time):
    if not date or not time:
        return {
            "status": "error",
            "message": "Missing date or time"
        }

    if not is_slot_available(date, time):
        return {
            "status": "conflict",
            "message": f"Slot at {time} on {date} is already booked"
        }

    appointment = {
        "date": date,
        "time": time
    }

    appointments.append(appointment)

    return {
        "status": "confirmed",
        "message": f"Appointment booked for {date} at {time}"
    }


def reschedule_appointment(date, old_time, new_time):
    if not date or not old_time or not new_time:
        return {
            "status": "error",
            "message": "Missing date or time for rescheduling"
        }

    for appt in appointments:
        if appt["date"] == date and appt["time"] == old_time:

            # Check if new slot is available
            if not is_slot_available(date, new_time):
                return {
                    "status": "conflict",
                    "message": f"Slot at {new_time} on {date} is already booked"
                }

            # Update appointment
            appt["time"] = new_time

            return {
                "status": "rescheduled",
                "message": f"Appointment moved to {new_time} on {date}"
            }

    return {
        "status": "error",
        "message": "No existing appointment found to reschedule"
    }


def cancel_appointment(date, time):
    if not date or not time:
        return {
            "status": "error",
            "message": "Missing date or time for cancellation"
        }

    for i, appt in enumerate(appointments):
        if appt["date"] == date and appt["time"] == time:
            # Remove appointment from list
            appointments.pop(i)
            
            return {
                "status": "cancelled",
                "message": f"Appointment cancelled for {date} at {time}"
            }

    return {
        "status": "error",
        "message": "No appointment found at that time"
    }