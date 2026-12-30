import { BRAND } from '@/config/brand';
import { FOOTER_NAVIGATION } from '@/config/navigation';
import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-[#C9A477]/18 bg-[#17100D] pt-20 pb-12 sm:pt-28"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
          {/* Brand Presence */}
          <div className="lg:col-span-5">
            <p className="type-eyebrow text-[#C9A477]">{BRAND.tagline}</p>
            <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-none tracking-[0.16em] text-[#F8F5EF]">
              {BRAND.name}
            </h2>
            <p className="type-body mt-6 max-w-md text-[#AFA194]">
              {BRAND.description}
            </p>
            <p className="mt-8 text-[11px] tracking-[0.22em] text-[#C9A477]/80 uppercase">
              {BRAND.location.coordinates}
            </p>
          </div>

          {/* Structured Directory */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Navigation */}
            <div>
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

            {/* Column 2: Atelier & Hours */}
            <div>
              <h3 className="type-eyebrow text-[#F3E9D8]">Atelier</h3>
              <address className="mt-6 not-italic text-sm leading-relaxed text-[#AFA194]">
                <p className="text-[#F3E9D8]">{BRAND.location.neighborhood}</p>
                <p className="mt-1">{BRAND.location.addressLine}</p>
                <p>{BRAND.location.city}</p>
              </address>

              <div className="mt-7">
                <h4 className="text-[11px] tracking-[0.2em] text-[#C9A477] uppercase">
                  Hours
                </h4>
                <ul className="mt-3 flex flex-col gap-2 text-xs text-[#AFA194]">
                  {BRAND.hours.map((entry) => (
                    <li
                      key={entry.days}
                      className="flex flex-col gap-0.5"
                    >
                      <span className="text-[#D9C9B3]">{entry.days}</span>
                      <span>{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Concierge */}
            <div>
              <h3 className="type-eyebrow text-[#F3E9D8]">Concierge</h3>
              <ul className="mt-6 flex flex-col gap-3.5 text-sm text-[#AFA194]">
                <li>
                  <a
                    href={`mailto:${BRAND.contact.email}`}
                    className="nav-link-underline inline-block transition-colors duration-300 hover:text-[#F8F5EF]"
                  >
                    {BRAND.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${BRAND.contact.phone.replace(/[^+\d]/g, '')}`}
                    className="nav-link-underline inline-block transition-colors duration-300 hover:text-[#F8F5EF]"
                  >
                    {BRAND.contact.phone}
                  </a>
                </li>
                <li className="pt-2">
                  <span className="block text-[11px] tracking-[0.2em] text-[#C9A477] uppercase">
                    Journal
                  </span>
                  <span className="mt-1 block text-sm text-[#D9C9B3]">
                    {BRAND.contact.instagramHandle}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="flex flex-col gap-4 border-t border-[#C9A477]/15 pt-8 text-xs text-[#AFA194] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {BRAND.established}&ndash;{BRAND.copyrightYear}{' '}
            {BRAND.legalName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="tracking-[0.18em] text-[#C9A477]/80 uppercase">
              Crafted with Intention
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
    </footer>
  );
}
