export interface ReservationFormValues {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

export type ReservationFieldErrors = Partial<
  Record<keyof ReservationFormValues, string>
>;

export type ReservationSubmissionMode = 'demo' | 'live' | 'error';

export interface ReservationSubmissionResult {
  status: ReservationSubmissionMode;
  message: string;
}

export interface ReservationService {
  submitReservationRequest: (
    values: ReservationFormValues
  ) => Promise<ReservationSubmissionResult>;
}

export const INITIAL_RESERVATION_VALUES: ReservationFormValues = {
  fullName: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  specialRequests: '',
};

export const RESERVATION_TIME_SLOTS: readonly {
  value: string;
  label: string;
}[] = [
  { value: '09:00', label: '09:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '14:00', label: '02:00 PM' },
  { value: '15:30', label: '03:30 PM' },
  { value: '17:00', label: '05:00 PM' },
  { value: '18:30', label: '06:30 PM' },
  { value: '20:00', label: '08:00 PM' },
] as const;

export const RESERVATION_GUEST_OPTIONS: readonly {
  value: string;
  label: string;
}[] = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6', label: '6 Guests' },
  { value: '8', label: '7–8 Guests (Salon Table)' },
] as const;
