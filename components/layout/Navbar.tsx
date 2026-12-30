'use client';

import { useEffect, useRef, useState } from 'react';
import { BRAND } from '@/config/brand';
import {
  MOBILE_NAV_ITEMS,
  NAV_CTA,
  PRIMARY_NAV_ITEMS,
} from '@/config/navigation';
import { useAnimationContext } from '@/components/animations/AnimationProvider';
import { Container } from '@/components/ui/Container';

export function Navbar() {
  const { scrollToTarget, setScrollLocked } = useAnimationContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setIsScrolled(next);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track visible section to highlight desktop nav links subtly
  useEffect(() => {
    const sectionIds = ['home', 'our-story', 'coffee', 'experience', 'gallery', 'reserve'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Prevent background interaction, trap focus, and handle Escape when mobile drawer is open
  useEffect(() => {
    const shell = document.getElementById('page-shell');

    if (isMobileOpen) {
      setScrollLocked(true);
      shell?.setAttribute('inert', '');
      closeBtnRef.current?.focus();
    } else {
      setScrollLocked(false);
      shell?.removeAttribute('inert');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMobileOpen) return;

      if (e.key === 'Escape') {
        setIsMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && mobileDrawerRef.current) {
        const focusables =
          mobileDrawerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href]:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
          );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      shell?.removeAttribute('inert');
      setScrollLocked(false);
    };
  }, [isMobileOpen, setScrollLocked]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    if (isMobileOpen) {
      setIsMobileOpen(false);
      // Allow scroll unlock before navigating smoothly
      window.requestAnimationFrame(() => {
        scrollToTarget(href);
      });
    } else {
      scrollToTarget(href);
    }
  };

  return (
    <>
      <header
        inert={isMobileOpen || undefined}
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'border-b border-[#C9A477]/18 bg-[#17100D]/88 py-4 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#17100D]/75 to-transparent py-6 lg:py-7'
        }`}
      >
        <Container size="wide">
          <div className="flex items-center justify-between lg:grid lg:grid-cols-12">
            {/* Left: NOIRÉ wordmark */}
            <div className="lg:col-span-3">
              <a
                href="#home"
                onClick={(e) => handleLinkClick(e, '#home')}
                aria-label={`${BRAND.name} — Return to top`}
                className="inline-flex items-baseline gap-2.5 text-[#F8F5EF] transition-opacity duration-300 hover:opacity-85"
              >
                <span className="font-serif text-[1.45rem] font-normal tracking-[0.26em] sm:text-[1.65rem]">
                  {BRAND.name}
                </span>
              </a>
            </div>

            {/* Center: Editorial navigation links (Desktop) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:col-span-6 lg:flex lg:items-center lg:justify-center lg:gap-9 xl:gap-12"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`nav-link-underline text-[11px] font-medium tracking-[0.24em] uppercase transition-colors duration-300 ${
                      isActive
                        ? 'text-[#F3E9D8]'
                        : 'text-[#AFA194] hover:text-[#F8F5EF]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: CTA & Mobile Menu Toggle */}
            <div className="flex items-center justify-end gap-4 lg:col-span-3">
              <a
                href={NAV_CTA.href}
                onClick={(e) => handleLinkClick(e, NAV_CTA.href)}
                data-cursor="button"
                className="hidden lg:inline-flex items-center gap-2.5 rounded-full border border-[#C9A477]/45 px-5 py-2.5 text-[10.5px] font-medium tracking-[0.22em] text-[#F3E9D8] uppercase transition-[background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F3E9D8] hover:bg-[#F3E9D8] hover:text-[#17100D]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C9A477] transition-colors duration-300"
                />
                {NAV_CTA.label}
              </a>

              <button
                ref={toggleBtnRef}
                type="button"
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation"
                aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setIsMobileOpen((prev) => !prev)}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A477]/30 text-[#F8F5EF] transition-colors duration-300 hover:border-[#C9A477]/70 lg:hidden"
              >
                <span className="flex w-5 flex-col items-end gap-1.5">
                  <span
                    className={`block h-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isMobileOpen ? 'w-5 translate-y-[3.5px] rotate-45' : 'w-5'
                    }`}
                  />
                  <span
                    className={`block h-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isMobileOpen
                        ? 'w-5 -translate-y-[3.5px] -rotate-45'
                        : 'w-3.5 group-hover:w-5'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Full-Screen Accessible Mobile Navigation Overlay */}
      <div
        id="mobile-navigation"
        ref={mobileDrawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen || undefined}
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#17100D] px-6 py-7 transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-10 lg:hidden ${
          isMobileOpen
            ? 'pointer-events-auto visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(184,121,70,0.16),transparent_55%)]"
        />

        {/* Overlay Header */}
        <div className="relative flex items-center justify-between border-b border-[#C9A477]/15 pb-5">
          <span className="font-serif text-2xl tracking-[0.26em] text-[#F8F5EF]">
            {BRAND.name}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            tabIndex={isMobileOpen ? 0 : -1}
            onClick={() => {
              setIsMobileOpen(false);
              toggleBtnRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="inline-flex h-11 items-center gap-2.5 rounded-full border border-[#C9A477]/35 px-4 text-[10.5px] tracking-[0.22em] text-[#F3E9D8] uppercase transition-colors hover:border-[#F3E9D8]"
          >
            <span>Close</span>
            <span aria-hidden="true" className="text-base leading-none">
              ×
            </span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Mobile menu links" className="relative my-auto py-8">
          <ul className="flex flex-col divide-y divide-[#C9A477]/12">
            {MOBILE_NAV_ITEMS.map((item, idx) => (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  tabIndex={isMobileOpen ? 0 : -1}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  style={{
                    transitionDelay: isMobileOpen ? `${80 + idx * 45}ms` : '0ms',
                  }}
                  className={`group flex items-baseline justify-between py-4 transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMobileOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                >
                  <span className="font-serif text-[clamp(2rem,8vw,3.1rem)] leading-tight text-[#F8F5EF] transition-colors group-hover:text-[#C9A477]">
                    {item.label}
                  </span>
                  <span className="font-serif text-sm italic text-[#C9A477]/75">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Overlay Footer */}
        <div className="relative flex flex-col gap-2 border-t border-[#C9A477]/15 pt-5 text-xs text-[#AFA194] sm:flex-row sm:items-center sm:justify-between">
          <p>{BRAND.location.name} · {BRAND.location.city}</p>
          <p className="text-[#C9A477]">{BRAND.hours[0].days} · {BRAND.hours[0].time}</p>
        </div>
      </div>
    </>
  );
}
