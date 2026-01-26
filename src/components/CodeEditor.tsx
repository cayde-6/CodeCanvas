import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { cpp } from '@codemirror/lang-cpp';
import { EditorView } from '@codemirror/view';
import { getThemeExtension } from '../constants/themes';
import { useEditorStore } from '../store/editorStore';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const MIN_WIDTH = 640;
const MAX_WIDTH = 1400;
const MIN_HEIGHT = 360;
const MAX_HEIGHT = 920;

const getLanguageExtension = (language: string) => {
  switch (language) {
    case 'typescript':
      return javascript({ typescript: true, jsx: true });
    case 'cpp':
      return cpp();
    case 'plain':
      return [];
    case 'javascript':
    default:
      return javascript({ jsx: true });
  }
};

const calcAutoSize = (value: string) => {
  const lines = value.split('\n');
  const lineCount = Math.max(lines.length, 6);
  const maxLineLength = Math.max(...lines.map((line) => line.length), 20);
  const height = clamp(lineCount * 20 + 120, MIN_HEIGHT, MAX_HEIGHT);
  const width = clamp(maxLineLength * 9 + 120, MIN_WIDTH, MAX_WIDTH);
  return { width, height };
};

const CodeEditor = () => {
  const {
    code,
    setCode,
    windowStyle,
    theme,
    language,
    fontSize,
    lineNumbers,
    autoSize,
  } = useEditorStore();

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dimensions, setDimensions] = useState(() => calcAutoSize(code));
  const resizeStartRef = useRef<{
    x: number;
    y: number;
    width: number;
    height: number;
    direction: 'horizontal' | 'vertical';
  } | null>(null);

  const themeExtension = useMemo(() => getThemeExtension(theme), [theme]);
  const extensions = useMemo(() => {
    const languageExtension = getLanguageExtension(language);
    return [languageExtension, EditorView.lineWrapping].flat();
  }, [language]);

  useEffect(() => {
    if (!autoSize) return;
    setDimensions(calcAutoSize(code));
  }, [autoSize, code]);

  const handleChange = useCallback(
    (value: string) => {
      setCode(value);
      if (!autoSize) return;
      setDimensions(calcAutoSize(value));
    },
    [autoSize, setCode]
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);

      const file = event.dataTransfer.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setCode(content);
      };
      reader.readAsText(file);
    },
    [setCode]
  );

  const startResize = useCallback(
    (direction: 'horizontal' | 'vertical', event: React.PointerEvent) => {
      event.preventDefault();
      resizeStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        width: dimensions.width,
        height: dimensions.height,
        direction,
      };
      setIsResizing(true);
    },
    [dimensions.height, dimensions.width]
  );

  useEffect(() => {
    if (!isResizing) return;

    const handleMove = (event: PointerEvent) => {
      const start = resizeStartRef.current;
      if (!start) return;
      const deltaX = event.clientX - start.x;
      const deltaY = event.clientY - start.y;
      if (start.direction === 'horizontal') {
        setDimensions((prev) => ({
          ...prev,
          width: clamp(start.width + deltaX, MIN_WIDTH, MAX_WIDTH),
        }));
      } else {
        setDimensions((prev) => ({
          ...prev,
          height: clamp(start.height + deltaY, MIN_HEIGHT, MAX_HEIGHT),
        }));
      }
    };

    const handleUp = () => {
      resizeStartRef.current = null;
      setIsResizing(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [isResizing]);

  return (
    <div
      className={`code-shell code-shell--${windowStyle}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        width: dimensions.width,
        height: dimensions.height,
        ['--code-size' as string]: `${fontSize}px`,
      }}
    >
      <div className="code-shell__titlebar">
        <div className="window-controls" aria-hidden="true">
          <span className="window-dot window-dot--red" />
          <span className="window-dot window-dot--yellow" />
          <span className="window-dot window-dot--green" />
        </div>
        <div className="window-title">
          {language === 'plain' ? 'Plain Text' : language.toUpperCase()}
        </div>
        <div className="window-controls window-controls--ghost" aria-hidden="true">
          <span className="window-square" />
          <span className="window-square" />
          <span className="window-square" />
        </div>
      </div>
      <div className="code-shell__editor">
        <CodeMirror
          value={code}
          height="100%"
          theme={themeExtension}
          extensions={extensions}
          onChange={handleChange}
          className="code-editor"
          basicSetup={{
            lineNumbers,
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
        <div className="drop-overlay">
          <div>
            <strong>Drop your file here</strong>
            <span>We will load it into the editor.</span>
          </div>
        </div>
      )}
      <button
        type="button"
        className="resize-handle resize-handle--vertical"
        aria-label="Resize editor height"
        onPointerDown={(event) => startResize('vertical', event)}
      />
      <button
        type="button"
        className="resize-handle resize-handle--horizontal"
        aria-label="Resize editor width"
        onPointerDown={(event) => startResize('horizontal', event)}
      />
    </div>
  );
};

export default CodeEditor;
