import { useTranslation } from 'react-i18next';

import { Select } from '@actual-app/components/select';

import { useGlobalPref } from '#hooks/useGlobalPref';
import { DEFAULT_FONT_ID, FONT_OPTIONS } from '#style/ogge/fonts';

import { SettingsRow } from './SettingsRow';

/** Ogge's fork: pick the font used across the app. */
export function FontSettings() {
  const { t } = useTranslation();
  const [fontId, setFontId] = useGlobalPref('fontFamily');

  return (
    <SettingsRow
      title={t('Font')}
      description={t(
        'The font used across the app. Inter, Figtree and Nunito are bundled, so they look the same on every device.',
      )}
      control={
        <Select
          aria-label={t('Select font')}
          options={FONT_OPTIONS.map(option => [option.id, option.label])}
          value={fontId ?? DEFAULT_FONT_ID}
          onChange={setFontId}
        />
      }
    />
  );
}
