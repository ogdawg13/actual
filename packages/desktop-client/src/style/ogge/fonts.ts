/**
 * Ogge's fork: fonts offered by the font setting. Inter, Figtree and Nunito
 * are bundled with the app so they look the same on every device; the rest
 * use fonts the device already has.
 */
type FontOption = {
  id: string;
  label: string;
  fontFamily: string;
};

export const DEFAULT_FONT_ID = 'figtree';

export const FONT_OPTIONS: readonly FontOption[] = [
  {
    id: 'inter',
    label: 'Inter',
    fontFamily: "'Inter Variable', sans-serif",
  },
  {
    id: 'figtree',
    label: 'Figtree (default)',
    fontFamily: "'Figtree Variable', sans-serif",
  },
  {
    id: 'nunito',
    label: 'Nunito (rounded)',
    fontFamily: "'Nunito Variable', sans-serif",
  },
  {
    id: 'system',
    label: 'System font',
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  {
    id: 'serif',
    label: 'Serif',
    fontFamily: "Georgia, 'Times New Roman', serif",
  },
  {
    id: 'mono',
    label: 'Monospace',
    fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
  },
];

export function getFontFamily(id: string | undefined): string | null {
  // Inter is the font Actual itself ships with, so it needs no override
  if (id === 'inter') {
    return null;
  }
  return (
    FONT_OPTIONS.find(option => option.id === (id || DEFAULT_FONT_ID))
      ?.fontFamily ?? null
  );
}
