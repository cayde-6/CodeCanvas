import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import CodeEditor from './components/CodeEditor';
import Settings from './components/Settings';

function App() {
  const [code, setCode] = useState('// Write your code here');
  const [windowStyle, setWindowStyle] = useState<'macos' | 'windows'>('macos');
  const [backgroundColor, setBackgroundColor] = useState('#1e1e1e');
  const editorRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (editorRef.current) {
      try {
        const dataUrl = await toPng(editorRef.current);
        const link = document.createElement('a');
        link.download = 'code-screenshot.png';
        link.href = dataUrl;
        link.click();
      } catch (error) {
        console.error('Error exporting image:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="p-8 rounded-lg inline-block" style={{ backgroundColor }} ref={editorRef}>
            <CodeEditor
              windowStyle={windowStyle}
              onCodeChange={setCode}
              backgroundColor="#1e1e1e"
            />
          </div>
        </div>
        <div>
          <Settings
            windowStyle={windowStyle}
            setWindowStyle={setWindowStyle}
            backgroundColor={backgroundColor}
            setBackgroundColor={setBackgroundColor}
          />
        </div>
      </div>
      <div className="mt-4 text-center">
        <button
          onClick={handleExport}
          className="py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Export as PNG
        </button>
      </div>
    </div>
  );
}

export default App;
