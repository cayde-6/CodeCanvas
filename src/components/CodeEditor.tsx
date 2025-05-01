import React, { useState, useCallback, useRef, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { 
  abcdef, abyss, androidstudio, andromeda, atomone, aura, bbedit, bespin,
  copilot, dracula, darcula, eclipse, githubLight, githubDark,
  gruvboxDark, kimbie, material, monokaiInit, noctisLilac, nord, okaidia,
  quietlight, red, solarizedLight, solarizedDark, sublime, tokyoNight,
  tokyoNightStorm, tokyoNightDay, vscodeDark, tomorrowNightBlue, xcodeLight
} from '@uiw/codemirror-themes-all';
import { EditorView } from '@codemirror/view';

interface CodeEditorProps {
  windowStyle: 'macos' | 'windows';
  onCodeChange: (code: string) => void;
  backgroundColor: string;
  theme: string;
}

const getTheme = (themeName: string) => {
  switch (themeName) {
    case 'abcdef': return abcdef;
    case 'abyss': return abyss;
    case 'androidstudio': return androidstudio;
    case 'andromeda': return andromeda;
    case 'atomone': return atomone;
    case 'aura': return aura;
    case 'bbedit': return bbedit;
    case 'bespin': return bespin;
    case 'copilot': return copilot;
    case 'dracula': return dracula;
    case 'darcula': return darcula;
    case 'eclipse': return eclipse;
    case 'github': return githubDark;
    case 'gruvbox': return gruvboxDark;
    case 'kimbie': return kimbie;
    case 'material': return material;
    case 'monokai': return monokaiInit();
    case 'noctis': return noctisLilac;
    case 'nord': return nord;
    case 'okaidia': return okaidia;
    case 'quietlight': return quietlight;
    case 'red': return red;
    case 'solarized': return solarizedDark;
    case 'sublime': return sublime;
    case 'tokyo': return tokyoNight;
    case 'tokyo-storm': return tokyoNightStorm;
    case 'tokyo-day': return tokyoNightDay;
    case 'vscode': return vscodeDark;
    case 'tomorrow': return tomorrowNightBlue;
    case 'xcode': return xcodeLight;
    default: return oneDark;
  }
};


const CodeEditor = ({ windowStyle, onCodeChange, backgroundColor, theme }: CodeEditorProps) => {
  const [code, setCode] = useState('// Write your code here...');
  const [isDragging, setIsDragging] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0 });
  const [startDimensions, setStartDimensions] = useState({ width: 0, height: 0 });
  const [resizeDirection, setResizeDirection] = useState<'horizontal' | 'vertical' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleChange = (value: string) => {
    setCode(value);
    onCodeChange(value);
    
    // Обновляем высоту окна в зависимости от количества строк
    const lines = value.split('\n');
    const lineCount = lines.length;
    const newHeight = Math.max(400, lineCount * 20 + 100); // 20px на строку + отступы

    // Находим самую длинную строку
    const maxLineLength = Math.max(...lines.map(line => line.length));
    // Устанавливаем ширину в зависимости от длины строки (примерно 8px на символ)
    const newWidth = Math.max(800, maxLineLength * 8 + 100); // 8px на символ + отступы

    setDimensions(prev => ({ 
      width: newWidth,
      height: newHeight 
    }));
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setCode(content);
        onCodeChange(content);
      };
      reader.readAsText(file);
    }
  }, [onCodeChange]);

  const handleResizeStart = useCallback((direction: 'horizontal' | 'vertical', e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    setResizeDirection(direction);
    setResizeStart({ x: e.clientX, y: e.clientY });
    setStartDimensions(dimensions);
  }, [dimensions]);

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return;

    const deltaX = e.clientX - resizeStart.x;
    const deltaY = e.clientY - resizeStart.y;

    if (resizeDirection === 'horizontal') {
      setDimensions({
        ...dimensions,
        width: Math.max(400, startDimensions.width + deltaX),
      });
    } else if (resizeDirection === 'vertical') {
      setDimensions({
        ...dimensions,
        height: Math.max(300, startDimensions.height + deltaY),
      });
    }
  }, [isResizing, resizeStart, startDimensions, dimensions, resizeDirection]);

  const handleResizeEnd = useCallback(() => {
    setIsResizing(false);
    setResizeDirection(null);
  }, []);

  React.useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleResizeMove);
      window.addEventListener('mouseup', handleResizeEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleResizeMove);
      window.removeEventListener('mouseup', handleResizeEnd);
    };
  }, [isResizing, handleResizeMove, handleResizeEnd]);

  const renderWindowControls = () => {
    switch (windowStyle) {
      case 'macos':
        return (
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600" />
            <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600" />
            <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600" />
          </div>
        );
      case 'windows':
        return (
          <div className="flex space-x-2 ml-auto">
            <div className="w-4 h-4 flex items-center justify-center hover:bg-gray-200">
              <div className="w-3 h-0.5 bg-gray-600" />
            </div>
            <div className="w-4 h-4 flex items-center justify-center hover:bg-gray-200">
              <div className="w-3 h-3 border border-gray-600" />
            </div>
            <div className="w-4 h-4 flex items-center justify-center hover:bg-red-500">
              <div className="w-3 h-0.5 bg-gray-600 rotate-45 absolute" />
              <div className="w-3 h-0.5 bg-gray-600 -rotate-45 absolute" />
            </div>
          </div>
        );
    }
  };

  const getWindowStyle = () => {
    switch (windowStyle) {
      case 'macos':
        return 'bg-[#2D2D2D] text-gray-200';
      case 'windows':
        return 'bg-[#0078D4] text-white';
    }
  };

  return (
    <div 
      ref={containerRef}
      className="rounded-lg overflow-hidden relative"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{ 
        width: dimensions.width,
        height: dimensions.height,
        backgroundColor: '#1e1e1e',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className={`${getWindowStyle()} p-3 flex justify-between items-center`}>
        {windowStyle === 'macos' ? (
          <>
            {renderWindowControls()}
            <div className="w-16" />
          </>
        ) : (
          <>
            <div className="w-16" />
            {renderWindowControls()}
          </>
        )}
      </div>
      <div className="h-[calc(100%-40px)] p-2">
        <CodeMirror
          value={code}
          height="100%"
          theme={getTheme(theme)}
          extensions={[
            javascript({ jsx: true, typescript: true }),
            cpp(),
            EditorView.lineWrapping,
            EditorView.editable.of(true)
          ]}
          onChange={handleChange}
          className="text-sm"
          style={{ backgroundColor }}
          basicSetup={{
            lineNumbers: false,
            highlightActiveLine: false,
            highlightActiveLineGutter: false,
            allowMultipleSelections: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightSelectionMatches: true,
            searchKeymap: true,
            foldKeymap: false,
            foldGutter: false,
            completionKeymap: true,
            lintKeymap: true,
          }}
        />
      </div>
      {isDragging && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-white text-lg font-medium">
            Drop your file here
          </div>
        </div>
      )}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 cursor-ns-resize hover:bg-gray-600"
        onMouseDown={(e) => handleResizeStart('vertical', e)}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-1 cursor-ew-resize hover:bg-gray-600"
        onMouseDown={(e) => handleResizeStart('horizontal', e)}
      />
    </div>
  );
};

export default CodeEditor; 