import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { validateThemeCss } from '#style/customThemes';

// Ogge's fork: a value the validator rejects silently drops the whole theme.
// The files are read directly because the test runner does not load CSS
// imports. They are imported with ?raw (not ?inline) in defaultThemes.ts,
// because ?inline minifies rgba(0, 0, 0, 0.4) to "#0006", which the
// validator refuses.
describe('bundled Catppuccin themes', () => {
  it.each(['catppuccin-latte.css', 'catppuccin-mocha.css'])(
    '%s passes theme validation',
    file => {
      const css = readFileSync(join(__dirname, file), 'utf8');
      expect(() => validateThemeCss(css)).not.toThrow();
    },
  );
});
