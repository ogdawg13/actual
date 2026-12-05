import { useGlobalPref } from '#hooks/useGlobalPref';

import { getFontFamily } from './fonts';

/** Ogge's fork: applies the font chosen in Settings. */
export function FontStyle() {
  const [fontId] = useGlobalPref('fontFamily');
  const fontFamily = getFontFamily(fontId);

  if (!fontFamily) {
    return null;
  }

  return (
    <style id="ogge-font">{`:root { --font-family: ${fontFamily}; }`}</style>
  );
}
