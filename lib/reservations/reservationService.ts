import type {
  ReservationFormValues,
  ReservationService,
  ReservationSubmissionResult,
} from './types';

/**
 * Demonstration reservation adapter.
 *
 * Future backend integration point:
 * Replace the simulated response below with a `fetch('/api/reservations', { method: 'POST', ... })`
 * request that validates input server-side and returns `{ status: 'live', message }` only when
 * a booking provider or database confirms persistence.
 *
 * Never store personal visitor details in localStorage or write PII to console logs.
 */
export const reservationService: ReservationService = {
  async submitReservationRequest(
    _values: ReservationFormValues
  ): Promise<ReservationSubmissionResult> {
    void _values;

    await new Promise((resolve) => {
      globalThis.setTimeout(resolve, 650);
    });

    return {
      status: 'demo',
      message:
        'Thank you for your request. Reservation submission is currently in demonstration mode. Please contact us directly to confirm your visit.',
    };
  },
};
