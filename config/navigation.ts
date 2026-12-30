export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'HOME', href: '#home', sectionId: 'home' },
  { label: 'OUR STORY', href: '#our-story', sectionId: 'our-story' },
  { label: 'COFFEE', href: '#coffee', sectionId: 'coffee' },
  { label: 'EXPERIENCE', href: '#experience', sectionId: 'experience' },
] as const;

export const MOBILE_NAV_ITEMS: readonly NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  { label: 'GALLERY', href: '#gallery', sectionId: 'gallery' },
  { label: 'RESERVE A TABLE', href: '#reserve', sectionId: 'reserve' },
] as const;

export const NAV_CTA: NavItem = {
  label: 'RESERVE A TABLE',
  href: '#reserve',
  sectionId: 'reserve',
};

export const FOOTER_NAVIGATION: readonly NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'The Ritual', href: '#the-ritual', sectionId: 'the-ritual' },
  { label: 'Our Story', href: '#our-story', sectionId: 'our-story' },
  { label: 'Signature Coffees', href: '#coffee', sectionId: 'coffee' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Gallery', href: '#gallery', sectionId: 'gallery' },
  { label: 'Reservations', href: '#reserve', sectionId: 'reserve' },
] as const;
