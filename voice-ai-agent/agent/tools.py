from scheduler.appointment_engine import book_appointment, reschedule_appointment, cancel_appointment


def handle_booking(date, time):
    return book_appointment(date, time)


def handle_reschedule(date, old_time, new_time):
    return reschedule_appointment(date, old_time, new_time)


def handle_cancellation(date, time):
    return cancel_appointment(date, time)