import { PixelRatio } from 'react-native';
import type { Rating } from '@sokrat/study';

// Shared by grade-bar.tsx and grade-bar.ios.tsx. It must live in its own file: on iOS, Metro resolves './grade-bar' to grade-bar.ios.tsx itself, so importing these from there gave undefined and crashed the Release app on "Prikaži odgovor".
export const GRADES: { rating: Rating; label: string }[] = [
  { rating: 1, label: 'Opet' },
  { rating: 2, label: 'Teško' },
  { rating: 3, label: 'Dobro' },
  { rating: 4, label: 'Lako' },
];

/** From this font scale on, the four buttons wrap to a 2 x 2 grid (accessibility text sizes). */
export const wrapAt = 1.5;
export const useWrapGrades = () => PixelRatio.getFontScale() >= wrapAt;
