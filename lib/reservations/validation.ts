import type { ReservationFieldErrors, ReservationFormValues } from './types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^\+?[\d\s\-().]+$/;

/**
 * Returns today's date in YYYY-MM-DD formatted from local calendar fields.
 * Intended for client-side handlers and effects so SSR prerendering remains deterministic.
 */
export function getLocalTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateReservationForm(
  values: ReservationFormValues,
  todayISO: string
): ReservationFieldErrors {
  const errors: ReservationFieldErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Please provide a phone number.';
  } else if (
    !PHONE_ALLOWED_CHARS_REGEX.test(trimmedPhone) ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    errors.phone =
      'Please enter a valid phone number (7 to 15 digits, optional + country code).';
  }

  if (!values.date) {
    errors.date = 'Please select a reservation date.';
  } else if (todayISO && values.date < todayISO) {
    errors.date = 'Past dates cannot be selected for a reservation.';
  }

  if (!values.time) {
    errors.time = 'Please select a preferred time.';
  }

  const guestCount = Number.parseInt(values.guests, 10);
  if (
    !values.guests ||
    Number.isNaN(guestCount) ||
    guestCount < 1 ||
    guestCount > 12
  ) {
    errors.guests = 'Please choose a valid number of guests.';
  }

  if (values.specialRequests.trim().length > 400) {
    errors.specialRequests =
      'Special requests must be 400 characters or fewer.';
  }

  return errors;
}
