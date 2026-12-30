import type { StaticImageData } from 'next/image';
import type { MenuImageKey } from '@/config/menu';
import singleOriginEspressoImg from '@/public/images/coffee/single-origin-espresso.jpg';
import velvetCortadoImg from '@/public/images/coffee/velvet-cortado.jpg';
import coldBrewReserveImg from '@/public/images/coffee/cold-brew-reserve.jpg';
import ethiopianSunriseImg from '@/public/images/menu/ethiopian-sunrise.jpg';
import colombianReserveImg from '@/public/images/menu/colombian-reserve.jpg';
import noireSignatureImg from '@/public/images/menu/noire-signature.jpg';

export const MENU_IMAGE_MAP: Record<MenuImageKey, StaticImageData> = {
  'noire-espresso': singleOriginEspressoImg,
  'velvet-latte': velvetCortadoImg,
  'ethiopian-sunrise': ethiopianSunriseImg,
  'colombian-reserve': colombianReserveImg,
  'midnight-cold-brew': coldBrewReserveImg,
  'noire-signature': noireSignatureImg,
};
