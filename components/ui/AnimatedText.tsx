import type { ReactNode } from 'react';

interface SplitWordsProps {
  text: string;
  wordClassName?: string;
  className?: string;
  highlightWords?: readonly string[];
  highlightClassName?: string;
}

/**
 * Splits a headline cleanly into overflow-hidden word masks for GSAP staggered reveals,
 * while preserving an accessible screen-reader copy of the full text.
 */
export function SplitWords({
  text,
  wordClassName = 'word-reveal',
  className = '',
  highlightWords = [],
  highlightClassName = 'italic text-[#D9C9B3]',
}: SplitWordsProps) {
  const words = text.trim().split(/\s+/);
  const highlightSet = new Set(highlightWords.map((w) => w.toUpperCase()));

  return (
    <span className={`inline-block ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[.,!?'"“”]/g, '').toUpperCase();
          const isHighlighted = highlightSet.has(cleanWord);

          return (
            <span key={`${word}-${idx}`}>
              <span className="inline-block overflow-hidden align-top pb-[0.06em]">
                <span
                  className={`inline-block ${wordClassName} ${
                    isHighlighted ? highlightClassName : ''
                  }`.trim()}
                >
                  {word}
                </span>
              </span>
              {idx < words.length - 1 ? ' ' : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  lineClassName?: string;
  className?: string;
}

export function MaskedLine({
  children,
  lineClassName = 'line-reveal',
  className = '',
}: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`.trim()}>
      <span className={`block ${lineClassName}`}>{children}</span>
    </span>
  );
}
