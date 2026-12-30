'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND } from '@/config/brand';
import {
  INITIAL_RESERVATION_VALUES,
  RESERVATION_GUEST_OPTIONS,
  RESERVATION_TIME_SLOTS,
  type ReservationFieldErrors,
  type ReservationFormValues,
  type ReservationSubmissionResult,
} from '@/lib/reservations/types';
import {
  getLocalTodayISO,
  validateReservationForm,
} from '@/lib/reservations/validation';
import { reservationService } from '@/lib/reservations/reservationService';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SplitWords } from '@/components/ui/AnimatedText';
import {
  FormInput,
  FormSelect,
  FormTextarea,
} from '@/components/ui/FormField';
import {
  animateHorizontalRule,
  animateMaskedReveal,
  ensureGSAPRegistered,
  LUXURY_EASE,
  prefersReducedMotion,
} from '@/components/animations/animationUtils';

export function ReservationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formPanelRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  const motionReduced = useReducedMotion();

  const [values, setValues] = useState<ReservationFormValues>(
    INITIAL_RESERVATION_VALUES
  );
  const [errors, setErrors] = useState<ReservationFieldErrors>({});
  const [todayISO, setTodayISO] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<ReservationSubmissionResult | null>(null);

  // Resolve client-local today date after mount to prevent SSR/hydration mismatches
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setTodayISO(getLocalTodayISO());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useGSAP(
    () => {
      ensureGSAPRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      const headingWords =
        sectionRef.current.querySelectorAll('.reserve-head-word');
      if (headingWords.length > 0) {
        animateMaskedReveal(headingWords, {
          trigger: sectionRef.current,
          start: 'top 80%',
          stagger: 0.055,
        });
      }

      if (ruleRef.current) {
        animateHorizontalRule(ruleRef.current, {
          trigger: sectionRef.current,
          start: 'top 78%',
        });
      }

      const reveals = sectionRef.current.querySelectorAll('.reserve-reveal');
      if (reveals.length > 0) {
        gsap.from(reveals, {
          y: 22,
          opacity: 0,
          stagger: 0.09,
          duration: 0.85,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }

      if (formPanelRef.current) {
        gsap.from(formPanelRef.current, {
          y: 28,
          opacity: 0.2,
          duration: 0.95,
          ease: LUXURY_EASE,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: formPanelRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const updateField = useCallback(
    <K extends keyof ReservationFormValues>(
      field: K,
      nextValue: ReservationFormValues[K]
    ) => {
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    },
    []
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const currentToday = todayISO || getLocalTodayISO();
    const validationErrors = validateReservationForm(values, currentToday);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmissionResult(null);

      // Focus the first invalid field cleanly
      const firstErrorField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`res-${firstErrorField}`);
      targetEl?.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const result = await reservationService.submitReservationRequest(values);
      setSubmissionResult(result);
    } catch {
      setSubmissionResult({
        status: 'error',
        message:
          'We could not process your reservation request right now. Please try again or reach out directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetDemo = () => {
    setValues(INITIAL_RESERVATION_VALUES);
    setErrors({});
    setSubmissionResult(null);
  };

  return (
    <section
      id="reserve"
      ref={sectionRef}
      aria-labelledby="reserve-heading"
      className="relative overflow-hidden border-t border-[#C9A477]/15 bg-[#24150F] py-28 sm:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,164,119,0.14),transparent_62%)]"
      />

      <Container size="wide" className="relative z-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Invitation & Sample Hours */}
          <div className="lg:col-span-5">
            <SectionHeading
              indexLabel="06"
              eyebrow="YOUR TABLE AWAITS"
              title={
                <span id="reserve-heading" className="block">
                  <SplitWords
                    text="MAKE TIME FOR"
                    wordClassName="reserve-head-word"
                  />
                  <br />
                  <SplitWords
                    text="SOMETHING SPECIAL."
                    wordClassName="reserve-head-word"
                    highlightWords={['SPECIAL']}
                    highlightClassName="italic text-[#C9A477]"
                  />
                </span>
              }
            />

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-8 h-px w-full max-w-md bg-gradient-to-r from-[#C9A477]/60 via-[#C9A477]/20 to-transparent"
            />

            <p className="reserve-reveal mt-7 max-w-md font-serif text-xl leading-[1.5] text-[#F3E9D8]">
              Whether it&apos;s a quiet coffee, a conversation with friends, or
              a moment worth celebrating, we&apos;d love to welcome you.
            </p>

            {/* Sample Hours Preview */}
            <div className="reserve-reveal mt-10 border-t border-[#C9A477]/18 pt-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10.5px] tracking-[0.22em] text-[#C9A477] uppercase">
                  Sample Opening Hours
                </p>
                <span className="text-[9.5px] tracking-[0.18em] text-[#AFA194] uppercase">
                  Demonstration Schedule
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#C9A477]/12 text-sm">
                {BRAND.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-baseline justify-between gap-4 py-2.5"
                  >
                    <dt className="text-[#D9C9B3]">{entry.days}</dt>
                    <dd className="text-[#F8F5EF]">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="reserve-reveal mt-6 text-xs leading-relaxed text-[#AFA194]">
              Submitting a request does not finalize a live booking—our
              demonstration mode previews the request workflow without storing
              personal details.
            </p>

            {/* Open visual breathing space for the calm 3D table cup & saucer */}
            <div aria-hidden="true" className="hidden lg:block lg:h-36" />
          </div>

          {/* Right Column: Accessible Reservation Form */}
          <div className="lg:col-span-7">
            <div
              ref={formPanelRef}
              className="border border-[#C9A477]/22 bg-[#17100D]/88 p-6 sm:p-10 lg:p-12"
            >
              <AnimatePresence mode="wait">
                {submissionResult && submissionResult.status !== 'error' ? (
                  <motion.div
                    key="reservation-demo-state"
                    role="status"
                    aria-live="polite"
                    initial={motionReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: motionReduced ? 0.01 : 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-6 sm:py-10"
                  >
                    <div className="flex items-center gap-3 text-[#C9A477]">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#C9A477]"
                      />
                      <span className="type-eyebrow">
                        Request Received (Demonstration Mode)
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-3xl text-[#F8F5EF] sm:text-4xl">
                      Thank You, {values.fullName.trim()}.
                    </h3>

                    <p className="type-body mt-4 max-w-xl text-[#D9C9B3]">
                      {submissionResult.message}
                    </p>

                    <dl className="mt-8 grid grid-cols-2 gap-5 border-y border-[#C9A477]/16 py-6 text-sm sm:grid-cols-3">
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] text-[#AFA194] uppercase">
                          Requested Date
                        </dt>
                        <dd className="mt-1 text-[#F8F5EF]">{values.date}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] text-[#AFA194] uppercase">
                          Preferred Time
                        </dt>
                        <dd className="mt-1 text-[#F8F5EF]">
                          {RESERVATION_TIME_SLOTS.find(
                            (slot) => slot.value === values.time
                          )?.label ?? values.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] tracking-[0.2em] text-[#AFA194] uppercase">
                          Party Size
                        </dt>
                        <dd className="mt-1 text-[#F8F5EF]">
                          {values.guests}{' '}
                          {values.guests === '1' ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-8">
                      <Button
                        type="button"
                        variant="secondary"
                        size="md"
                        onClick={handleResetDemo}
                      >
                        Submit Another Request
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="reservation-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={motionReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: motionReduced ? 0.01 : 0.25 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <FormInput
                        id="res-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        label="Full Name"
                        placeholder="Aarav Mehta"
                        required
                        value={values.fullName}
                        onChange={(e) =>
                          updateField('fullName', e.target.value)
                        }
                        error={errors.fullName}
                      />

                      <FormInput
                        id="res-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        label="Email Address"
                        placeholder="you@example.com"
                        required
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        error={errors.email}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <FormInput
                        id="res-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        label="Phone Number"
                        placeholder="+1 212 555 0194 or +91 98765 43210"
                        required
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        error={errors.phone}
                      />

                      <FormSelect
                        id="res-guests"
                        name="guests"
                        label="Number of Guests"
                        required
                        value={values.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                        options={RESERVATION_GUEST_OPTIONS}
                        error={errors.guests}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <FormInput
                        id="res-date"
                        name="date"
                        type="date"
                        label="Reservation Date"
                        required
                        min={todayISO || undefined}
                        value={values.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        error={errors.date}
                      />

                      <FormSelect
                        id="res-time"
                        name="time"
                        label="Preferred Time"
                        required
                        placeholderOption="Select a sitting window"
                        value={values.time}
                        onChange={(e) => updateField('time', e.target.value)}
                        options={RESERVATION_TIME_SLOTS}
                        error={errors.time}
                      />
                    </div>

                    <FormTextarea
                      id="res-specialRequests"
                      name="specialRequests"
                      rows={3}
                      maxLength={400}
                      label="Special Requests"
                      placeholder="Window seating, pour-over tasting preference, or celebratory note..."
                      value={values.specialRequests}
                      onChange={(e) =>
                        updateField('specialRequests', e.target.value)
                      }
                      error={errors.specialRequests}
                    />

                    {submissionResult?.status === 'error' && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="border border-[#e08b6f]/50 bg-[#2c1510] px-4 py-3 text-xs text-[#f2b8a5]"
                      >
                        {submissionResult.message}
                      </div>
                    )}

                    <div className="flex flex-col gap-4 border-t border-[#C9A477]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={isSubmitting}
                        className="disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting
                          ? 'Sending Request...'
                          : 'Request a Reservation'}
                      </Button>

                      <p className="text-[11px] tracking-[0.14em] text-[#AFA194]">
                        * Required fields · Demonstration form
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
