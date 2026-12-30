import { BRAND } from '@/config/brand';

interface OpeningHoursProps {
  className?: string;
}

export function OpeningHours({ className = '' }: OpeningHoursProps) {
  return (
    <div
      className={`border border-[#C9A477]/20 bg-[#24150F]/55 p-7 sm:p-10 ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C9A477]/16 pb-5">
        <div>
          <p className="type-eyebrow text-[#C9A477]">Opening Hours</p>
          <h3 className="mt-2 font-serif text-2xl text-[#F8F5EF] sm:text-3xl">
            Weekly Rhythm
          </h3>
        </div>

        {BRAND.hoursAreSample && (
          <span className="rounded-full border border-[#C9A477]/28 px-3.5 py-1 text-[9.5px] tracking-[0.2em] text-[#D9C9B3] uppercase">
            Sample Hours
          </span>
        )}
      </div>

      <dl className="mt-6 divide-y divide-[#C9A477]/14">
        {BRAND.hours.map((entry) => (
          <div
            key={entry.days}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <dt className="font-serif text-lg text-[#F3E9D8]">{entry.days}</dt>
            <dd className="text-sm tracking-wide text-[#C9A477]">
              {entry.time}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 border-t border-[#C9A477]/14 pt-4 text-xs leading-relaxed text-[#AFA194]">
        Hours shown are demonstration schedule defaults and can be updated from{' '}
        <code className="font-mono text-[#D9C9B3]">config/brand.ts</code>.
      </p>
    </div>
  );
}
