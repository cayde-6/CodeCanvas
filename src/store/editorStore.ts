import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface EditorState {
  code: string;
  windowStyle: 'macos' | 'windows';
  backgroundColor: string;
  backgroundImage: string | null;
  theme: string;
  setCode: (code: string) => void;
  setWindowStyle: (style: 'macos' | 'windows') => void;
  setBackgroundColor: (color: string) => void;
  setBackgroundImage: (image: string | null) => void;
  setTheme: (theme: string) => void;
}

export const useEditorStore = create<EditorState>()(
  devtools((set) => ({
    code: '// Write your code here...',
    windowStyle: 'macos',
    backgroundColor: '#ffffff',
    backgroundImage: null,
    theme: 'oneDark',
    setCode: (code) => set({ code }),
    setWindowStyle: (style) => set({ windowStyle: style }),
    setBackgroundColor: (color) => set({ backgroundColor: color }),
    setBackgroundImage: (image) => set({ backgroundImage: image }),
    setTheme: (theme) => set({ theme }),
  }))
);
