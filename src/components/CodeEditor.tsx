import React, { useState, useCallback, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';

interface CodeEditorProps {
  windowStyle: 'macos' | 'windows';
  onCodeChange: (code: string) => void;
  backgroundColor: string;
}

const createCustomTheme = (backgroundColor: string) => {
  return EditorView.theme({
    '&': {
      backgroundColor,
    },
    '.cm-content': {
      backgroundColor,
    },
    '.cm-gutters': {
      backgroundColor,
      display: 'none',
    },
  });
};

const CodeEditor = ({ windowStyle, onCodeChange, backgroundColor }: CodeEditorProps) => {
  const [code, setCode] = useState('// Write your code here...');
  const [isDragging, setIsDragging] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0 });
  const [startDimensions, setStartDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleChange = (value: string) => {
    setCode(value);
    onCodeChange(value);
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

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    setResizeStart({ x: e.clientX, y: e.clientY });
    setStartDimensions(dimensions);
  }, [dimensions]);

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return;

    const deltaX = e.clientX - resizeStart.x;
    const deltaY = e.clientY - resizeStart.y;

    setDimensions({
      width: Math.max(400, startDimensions.width + deltaX),
      height: Math.max(300, startDimensions.height + deltaY),
    });
  }, [isResizing, resizeStart, startDimensions]);

  const handleResizeEnd = useCallback(() => {
    setIsResizing(false);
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
      className={`rounded-lg overflow-hidden shadow-window relative ${
        isDragging ? 'ring-2 ring-indigo-500' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{ 
        width: dimensions.width,
        height: dimensions.height,
        backgroundColor: '#1e1e1e'
      }}
    >
      <div className={`${getWindowStyle()} p-3 flex justify-between items-center`}>
        {windowStyle === 'macos' ? (
          <>
            {renderWindowControls()}
            <div className="text-gray-400 text-sm">code-editor.js</div>
            <div className="w-16" />
          </>
        ) : (
          <>
            <div className="text-white text-sm">code-editor.js</div>
            {renderWindowControls()}
          </>
        )}
      </div>
      <div className="h-[calc(100%-40px)]">
        <CodeMirror
          value={code}
          height="100%"
          theme={[oneDark, createCustomTheme('#1e1e1e')]}
          extensions={[javascript()]}
          onChange={handleChange}
          className="text-sm"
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
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
        onMouseDown={handleResizeStart}
      >
        <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-gray-400" />
      </div>
    </div>
  );
};

export default CodeEditor; 