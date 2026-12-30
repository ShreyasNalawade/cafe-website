import { BRAND } from '@/config/brand';
import { FOOTER_NAVIGATION } from '@/config/navigation';
import { Container } from '@/components/ui/Container';
import { CurrentYear } from '@/components/layout/CurrentYear';
import { FooterReveal } from '@/components/layout/FooterReveal';

export function Footer() {
  const configuredSocials = BRAND.socialChannels.filter((channel) =>
    Boolean(channel.url)
  );
  const hasConfiguredEmail = BRAND.contact.emailConfigured;
  const hasConfiguredPhone = BRAND.contact.phoneConfigured;

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-[#C9A477]/18 bg-[#17100D] pt-24 pb-12 sm:pt-32"
    >
      {/* Warm closing ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_50%_100%,rgba(184,121,70,0.12),transparent_65%)]"
      />

      <FooterReveal>
        <Container size="wide" className="relative z-10">
          <div className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
            {/* Brand & Tagline */}
            <div className="footer-reveal-item lg:col-span-5">
              <p className="type-eyebrow text-[#C9A477]">
                {BRAND.footerTagline}
              </p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,5.5vw,5rem)] leading-none tracking-[0.16em] text-[#F8F5EF]">
                {BRAND.name}
              </h2>
              <p className="type-body mt-6 max-w-md text-[#AFA194]">
                {BRAND.description}
              </p>
            </div>

            {/* Directory Columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
              {/* Column 1: Navigation */}
              <div className="footer-reveal-item">
                <h3 className="type-eyebrow text-[#F3E9D8]">Navigation</h3>
                <ul className="mt-6 flex flex-col gap-3.5">
                  {FOOTER_NAVIGATION.map((item) => (
                    <li key={item.sectionId}>
                      <a
                        href={item.href}
                        className="nav-link-underline inline-block text-sm text-[#AFA194] transition-colors duration-300 hover:text-[#F8F5EF]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Contact (only renders live contact channels when configured) */}
              <div className="footer-reveal-item">
                <h3 className="type-eyebrow text-[#F3E9D8]">Contact</h3>
                {hasConfiguredEmail || hasConfiguredPhone ? (
                  <ul className="mt-6 flex flex-col gap-3.5 text-sm text-[#AFA194]">
                    {hasConfiguredEmail && (
                      <li>
                        <a
                          href={`mailto:${BRAND.contact.email}`}
                          className="nav-link-underline inline-block transition-colors duration-300 hover:text-[#F8F5EF]"
                        >
                          {BRAND.contact.email}
                        </a>
                      </li>
                    )}
                    {hasConfiguredPhone && (
                      <li>
                        <a
                          href={`tel:${BRAND.contact.phone.replace(/[^+\d]/g, '')}`}
                          className="nav-link-underline inline-block transition-colors duration-300 hover:text-[#F8F5EF]"
                        >
                          {BRAND.contact.phone}
                        </a>
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="mt-6 text-xs leading-relaxed text-[#AFA194]">
                    Sample details shown in Contact; configure live email &amp;
                    phone in{' '}
                    <code className="font-mono text-[#D9C9B3]">
                      config/brand.ts
                    </code>
                    .
                  </p>
                )}

                <div className="mt-7">
                  <h4 className="text-[10.5px] tracking-[0.2em] text-[#C9A477] uppercase">
                    Sample Hours
                  </h4>
                  <ul className="mt-3 flex flex-col gap-2 text-xs text-[#AFA194]">
                    {BRAND.hours.map((entry) => (
                      <li key={entry.days} className="flex flex-col gap-0.5">
                        <span className="text-[#D9C9B3]">{entry.days}</span>
                        <span>{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 3: Configured Social Links */}
              <div className="footer-reveal-item">
                <h3 className="type-eyebrow text-[#F3E9D8]">Social</h3>
                {configuredSocials.length > 0 ? (
                  <ul className="mt-6 flex flex-col gap-3.5 text-sm text-[#AFA194]">
                    {configuredSocials.map((channel) => (
                      <li key={channel.id}>
                        <a
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-link-underline inline-flex items-center gap-2 transition-colors duration-300 hover:text-[#F8F5EF]"
                        >
                          <span>{channel.name}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 text-xs leading-relaxed text-[#AFA194]">
                    No live social accounts configured yet. Add URLs in{' '}
                    <code className="font-mono text-[#D9C9B3]">
                      config/brand.ts
                    </code>
                    .
                  </p>
                )}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="footer-rule h-px w-full bg-[#C9A477]/18"
          />

          {/* Bottom Legal & Back-to-Top Bar */}
          <div className="footer-reveal-item flex flex-col gap-4 pt-8 text-xs text-[#AFA194] sm:flex-row sm:items-center sm:justify-between">
            <p className="tracking-[0.12em] uppercase">
              &copy; <CurrentYear fallbackYear={BRAND.copyrightYear} />{' '}
              {BRAND.name}. ALL RIGHTS RESERVED.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <span
                aria-disabled="true"
                className="text-[#AFA194]/75"
                title="Privacy Policy page placeholder"
              >
                Privacy Policy (Placeholder)
              </span>
              <span
                aria-disabled="true"
                className="text-[#AFA194]/75"
                title="Terms & Conditions page placeholder"
              >
                Terms &amp; Conditions (Placeholder)
              </span>
              <a
                href="#home"
                className="nav-link-underline tracking-[0.18em] text-[#F3E9D8] uppercase transition-colors hover:text-[#C9A477]"
              >
                Back to Top
              </a>
            </div>
          </div>
        </Container>
      </FooterReveal>
    </footer>
  );
}
