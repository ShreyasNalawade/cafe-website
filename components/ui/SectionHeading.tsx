import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  indexLabel?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  indexLabel,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto text-center items-center' : 'text-left items-start'} flex flex-col gap-5 ${className}`.trim()}
    >
      <div
        className={`flex items-center gap-3.5 text-[#C9A477] ${isCentered ? 'justify-center' : ''}`}
      >
        {indexLabel && (
          <span className="font-serif text-sm italic tracking-wider text-[#C9A477]/80">
            {indexLabel}
          </span>
        )}
        <span
          aria-hidden="true"
          className="h-px w-7 bg-[#C9A477]/50"
        />
        <span className="type-eyebrow text-[#C9A477]">{eyebrow}</span>
      </div>

      <h2 className="type-section text-[#F8F5EF]">{title}</h2>

      {description && (
        <p
          className={`type-body max-w-xl text-[#AFA194] ${isCentered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
