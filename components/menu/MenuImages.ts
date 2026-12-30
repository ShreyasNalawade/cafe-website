import type { StaticImageData } from 'next/image';
import type { MenuImageKey } from '@/config/menu';
import noireEspressoImg from '@/public/images/menu/noire-espresso.jpg';
import velvetLatteImg from '@/public/images/menu/velvet-latte.jpg';
import ethiopianSunriseImg from '@/public/images/menu/ethiopian-sunrise.jpg';
import colombianReserveImg from '@/public/images/menu/colombian-reserve.jpg';
import midnightColdBrewImg from '@/public/images/menu/midnight-cold-brew.jpg';
import noireSignatureImg from '@/public/images/menu/noire-signature.jpg';

export const MENU_IMAGE_MAP: Record<MenuImageKey, StaticImageData> = {
  'noire-espresso': noireEspressoImg,
  'velvet-latte': velvetLatteImg,
  'ethiopian-sunrise': ethiopianSunriseImg,
  'colombian-reserve': colombianReserveImg,
  'midnight-cold-brew': midnightColdBrewImg,
  'noire-signature': noireSignatureImg,
};
