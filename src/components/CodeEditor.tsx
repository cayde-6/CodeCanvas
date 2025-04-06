import { useState, useCallback } from 'react';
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
    },
  });
};

const CodeEditor = ({ windowStyle, onCodeChange, backgroundColor }: CodeEditorProps) => {
  const [code, setCode] = useState('// Write your code here...');
  const [isDragging, setIsDragging] = useState(false);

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
      className={`rounded-lg overflow-hidden shadow-window relative ${
        isDragging ? 'ring-2 ring-indigo-500' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{ backgroundColor }}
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
      <div>
        <CodeMirror
          value={code}
          height="400px"
          theme={[oneDark, createCustomTheme(backgroundColor)]}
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
    </div>
  );
};

export default CodeEditor; 