import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { ThemeId } from '../constants/themes';

export type WindowStyle = 'macos' | 'windows';
export type Language = 'javascript' | 'typescript' | 'cpp' | 'plain';

interface EditorState {
  code: string;
  windowStyle: WindowStyle;
  backgroundColor: string;
  backgroundImage: string | null;
  theme: ThemeId;
  language: Language;
  fontSize: number;
  lineNumbers: boolean;
  autoSize: boolean;
  setCode: (code: string) => void;
  setWindowStyle: (style: WindowStyle) => void;
  setBackgroundColor: (color: string) => void;
  setBackgroundImage: (image: string | null) => void;
  setTheme: (theme: ThemeId) => void;
  setLanguage: (language: Language) => void;
  setFontSize: (size: number) => void;
  setLineNumbers: (enabled: boolean) => void;
  setAutoSize: (enabled: boolean) => void;
  reset: () => void;
}

const DEFAULT_STATE = {
  code: `// CodeCanvas\n// Drop a file or start typing.\n\nfunction greet(name) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet('world'))`,
  windowStyle: 'macos' as WindowStyle,
  backgroundColor: '#f8f2e9',
  backgroundImage: null,
  theme: 'one-dark' as ThemeId,
  language: 'javascript' as Language,
  fontSize: 15,
  lineNumbers: false,
  autoSize: true,
};

export const useEditorStore = create<EditorState>()(
  devtools(
    persist(
      (set) => ({
        ...DEFAULT_STATE,
        setCode: (code) => set({ code }),
        setWindowStyle: (windowStyle) => set({ windowStyle }),
        setBackgroundColor: (backgroundColor) => set({ backgroundColor }),
        setBackgroundImage: (backgroundImage) => set({ backgroundImage }),
        setTheme: (theme) => set({ theme }),
        setLanguage: (language) => set({ language }),
        setFontSize: (fontSize) => set({ fontSize }),
        setLineNumbers: (lineNumbers) => set({ lineNumbers }),
        setAutoSize: (autoSize) => set({ autoSize }),
        reset: () => set({ ...DEFAULT_STATE, backgroundImage: null }),
      }),
      {
        name: 'codecanvas-settings',
        version: 1,
        partialize: ({ backgroundImage, ...rest }) => rest,
      }
    ),
    { name: 'EditorStore' }
  )
);
