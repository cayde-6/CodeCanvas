import { oneDark } from '@codemirror/theme-one-dark';
import {
  andromeda,
  aura,
  dracula,
  githubDark,
  gruvboxDark,
  material,
  monokaiInit,
  nord,
  quietlight,
  solarizedDark,
  tokyoNight,
  vscodeDark,
  xcodeLight,
} from '@uiw/codemirror-themes-all';

export const THEMES = [
  { id: 'one-dark', label: 'One Dark' },
  { id: 'tokyo-night', label: 'Tokyo Night' },
  { id: 'github-dark', label: 'GitHub Dark' },
  { id: 'dracula', label: 'Dracula' },
  { id: 'gruvbox-dark', label: 'Gruvbox Dark' },
  { id: 'material', label: 'Material' },
  { id: 'nord', label: 'Nord' },
  { id: 'solarized-dark', label: 'Solarized Dark' },
  { id: 'xcode-light', label: 'Xcode Light' },
  { id: 'quiet-light', label: 'Quiet Light' },
  { id: 'monokai', label: 'Monokai' },
  { id: 'andromeda', label: 'Andromeda' },
  { id: 'aura', label: 'Aura' },
  { id: 'vscode-dark', label: 'VSCode Dark' },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

export const getThemeExtension = (themeId: ThemeId) => {
  switch (themeId) {
    case 'tokyo-night':
      return tokyoNight;
    case 'github-dark':
      return githubDark;
    case 'dracula':
      return dracula;
    case 'gruvbox-dark':
      return gruvboxDark;
    case 'material':
      return material;
    case 'nord':
      return nord;
    case 'solarized-dark':
      return solarizedDark;
    case 'xcode-light':
      return xcodeLight;
    case 'quiet-light':
      return quietlight;
    case 'monokai':
      return monokaiInit();
    case 'andromeda':
      return andromeda;
    case 'aura':
      return aura;
    case 'vscode-dark':
      return vscodeDark;
    case 'one-dark':
    default:
      return oneDark;
  }
};
