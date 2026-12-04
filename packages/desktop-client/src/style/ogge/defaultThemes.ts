/**
 * Ogge's fork: Catppuccin Latte (light) and Mocha (dark) are the default
 * themes whenever the theme is set to "auto" and no custom theme is
 * installed. Pick Light, Dark or Midnight in Settings to get Actual's
 * original look back.
 *
 * Theme CSS from https://github.com/noahjalex (Catppuccin palette:
 * https://github.com/catppuccin/catppuccin, MIT).
 */
import type { InstalledTheme } from '#style/customThemes';

import latteCss from './catppuccin-latte.css?inline';
import mochaCss from './catppuccin-mocha.css?inline';

export const DEFAULT_LIGHT_THEME: InstalledTheme = {
  id: 'ogge-catppuccin-latte',
  name: 'Catppuccin Latte',
  repo: 'noahjalex/catppuccin-latte-actual',
  cssContent: latteCss,
};

export const DEFAULT_DARK_THEME: InstalledTheme = {
  id: 'ogge-catppuccin-mocha',
  name: 'Catppuccin Mocha',
  repo: 'noahjalex/catppuccin-mocha-actual',
  cssContent: mochaCss,
};
