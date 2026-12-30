'use client';

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import { useAnimationContext } from '@/components/animations/AnimationProvider';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'lg' | 'sm';

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
}

type AnchorButtonProps = SharedButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#F3E9D8] text-[#17100D] border border-[#F3E9D8] hover:bg-[#C9A477] hover:border-[#C9A477]',
  secondary:
    'bg-transparent text-[#F8F5EF] border border-[#C9A477]/45 hover:border-[#F3E9D8] hover:bg-[#F3E9D8]/8',
  ghost:
    'bg-transparent text-[#D9C9B3] border border-transparent hover:text-[#F8F5EF]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[11px] tracking-[0.2em]',
  md: 'px-7 py-3.5 text-[11px] tracking-[0.22em]',
  lg: 'px-8 py-4 text-xs tracking-[0.22em]',
};

function DirectionalArrow() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-3.5 w-4 items-center overflow-hidden"
    >
      <svg
        viewBox="0 0 18 12"
        fill="none"
        className="h-3 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
      >
        <path
          d="M1 6H16M16 6L11.5 1.5M16 6L11.5 10.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Button(props: ButtonProps) {
  const { scrollToTarget } = useAnimationContext();

  const {
    children,
    variant = 'primary',
    size = 'md',
    showArrow = true,
    className = '',
  } = props;

  const baseClasses =
    'group relative inline-flex items-center justify-center gap-3 rounded-full font-medium uppercase whitespace-nowrap transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A477] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17100D]';

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (typeof props.href === 'string') {
    const {
      href,
      onClick,
      variant: _v,
      size: _s,
      showArrow: _sa,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    void _v;
    void _s;
    void _sa;
    void _c;
    void _ch;

    const isHashLink = href.startsWith('#');

    if (isHashLink) {
      return (
        <a
          href={href}
          className={combinedClasses}
          data-cursor="button"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(href);
            onClick?.(e);
          }}
          {...anchorProps}
        >
          <span>{children}</span>
          {showArrow && <DirectionalArrow />}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={combinedClasses}
        data-cursor="button"
        onClick={onClick}
        {...anchorProps}
      >
        <span>{children}</span>
        {showArrow && <DirectionalArrow />}
      </Link>
    );
  }

  const {
    type = 'button',
    variant: _v,
    size: _s,
    showArrow: _sa,
    className: _c,
    children: _ch,
    ...buttonProps
  } = props;
  void _v;
  void _s;
  void _sa;
  void _c;
  void _ch;

  return (
    <button
      type={type}
      className={combinedClasses}
      data-cursor="button"
      {...buttonProps}
    >
      <span>{children}</span>
      {showArrow && <DirectionalArrow />}
    </button>
  );
}
