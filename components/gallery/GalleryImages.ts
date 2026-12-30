import type { StaticImageData } from 'next/image';
import type { GalleryImageKey } from '@/config/brand';
import interiorImg from '@/public/images/gallery/atelier-bar.jpg';
import baristaImg from '@/public/images/story/barista-craft.jpg';
import extractionImg from '@/public/images/gallery/espresso-extraction.jpg';
import roastingImg from '@/public/images/story/roastery-beans.jpg';
import latteImg from '@/public/images/coffee/velvet-cortado.jpg';
import servingImg from '@/public/images/menu/noire-signature.jpg';
import detailsImg from '@/public/images/gallery/crema-macro.jpg';
import atmosphereImg from '@/public/images/story/moment-experience.jpg';

export const GALLERY_IMAGE_MAP: Record<GalleryImageKey, StaticImageData> = {
  interior: interiorImg,
  barista: baristaImg,
  extraction: extractionImg,
  roasting: roastingImg,
  latte: latteImg,
  serving: servingImg,
  details: detailsImg,
  atmosphere: atmosphereImg,
};
