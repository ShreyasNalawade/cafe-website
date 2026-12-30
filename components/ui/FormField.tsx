import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface BaseFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
}

const CONTROL_BASE_CLASSES =
  'w-full border bg-[#17100D]/85 px-4 py-3.5 text-sm text-[#F8F5EF] placeholder:text-[#AFA194]/50 transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-1';

function getStateClasses(hasError: boolean): string {
  return hasError
    ? 'border-[#e08b6f]/70 focus:border-[#e08b6f] focus:ring-[#e08b6f]/40'
    : 'border-[#C9A477]/24 hover:border-[#C9A477]/48 focus:border-[#C9A477] focus:ring-[#C9A477]/45';
}

function FieldHeader({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="mb-2 flex items-center justify-between text-[10.5px] font-medium tracking-[0.22em] text-[#D9C9B3] uppercase"
    >
      <span>{label}</span>
      {required ? (
        <span aria-hidden="true" className="text-[#C9A477]">
          *
        </span>
      ) : (
        <span className="text-[9.5px] tracking-[0.16em] text-[#AFA194]/70">
          Optional
        </span>
      )}
    </label>
  );
}

function FieldFeedback({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: string;
}) {
  if (error) {
    return (
      <p
        id={`${id}-error`}
        role="alert"
        className="mt-2 text-xs text-[#e8a38c]"
      >
        {error}
      </p>
    );
  }

  if (hint) {
    return (
      <p id={`${id}-hint`} className="mt-2 text-[11px] text-[#AFA194]/75">
        {hint}
      </p>
    );
  }

  return null;
}

type FormInputProps = BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'>;

export function FormInput({
  id,
  label,
  required,
  error,
  hint,
  className = '',
  ...inputProps
}: FormInputProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div className={className}>
      <FieldHeader id={id} label={label} required={required} />
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${CONTROL_BASE_CLASSES} ${getStateClasses(Boolean(error))}`}
        {...inputProps}
      />
      <FieldFeedback id={id} error={error} hint={hint} />
    </div>
  );
}

type FormSelectProps = BaseFieldProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className'> & {
    options: readonly { value: string; label: string }[];
    placeholderOption?: string;
  };

export function FormSelect({
  id,
  label,
  required,
  error,
  hint,
  options,
  placeholderOption,
  className = '',
  ...selectProps
}: FormSelectProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div className={className}>
      <FieldHeader id={id} label={label} required={required} />
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${CONTROL_BASE_CLASSES} appearance-none pr-10 ${getStateClasses(Boolean(error))}`}
          {...selectProps}
        >
          {placeholderOption && (
            <option value="" className="bg-[#17100D] text-[#AFA194]">
              {placeholderOption}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-[#17100D] text-[#F8F5EF]"
            >
              {opt.label}
            </option>
          ))}
        </select>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#C9A477]"
        >
          <svg viewBox="0 0 12 8" fill="none" className="h-2.5 w-3">
            <path
              d="M1 1.5L6 6.5L11 1.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      <FieldFeedback id={id} error={error} hint={hint} />
    </div>
  );
}

type FormTextareaProps = BaseFieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'>;

export function FormTextarea({
  id,
  label,
  required,
  error,
  hint,
  className = '',
  ...textareaProps
}: FormTextareaProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div className={className}>
      <FieldHeader id={id} label={label} required={required} />
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`${CONTROL_BASE_CLASSES} resize-y ${getStateClasses(Boolean(error))}`}
        {...textareaProps}
      />
      <FieldFeedback id={id} error={error} hint={hint} />
    </div>
  );
}
