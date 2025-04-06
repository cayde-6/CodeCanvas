import { useState, useRef } from 'react';
import * as domtoimage from 'dom-to-image';
import CodeEditor from './components/CodeEditor';
import Settings from './components/Settings';

function App() {
  const [code, setCode] = useState('// Write your code here');
  const [windowStyle, setWindowStyle] = useState<'macos' | 'windows'>('macos');
  const [backgroundColor, setBackgroundColor] = useState('#1e1e1e');
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (editorRef.current) {
      try {
        const dataUrl = await domtoimage.toPng(editorRef.current, {
          bgcolor: backgroundColor,
          style: {
            'background-image': backgroundImage ? `url(${backgroundImage})` : 'none',
            'background-size': 'cover',
            'background-position': 'center',
            'background-repeat': 'no-repeat',
          },
          filter: (node: Node) => {
            return !(node instanceof HTMLElement && node.className.includes('bg-indigo-600'));
          }
        });
        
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
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div 
          className="p-8 rounded-lg inline-block relative" 
          style={{ 
            backgroundColor,
            backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} 
          ref={editorRef}
        >
          <CodeEditor
            windowStyle={windowStyle}
            onCodeChange={setCode}
            backgroundColor="#1e1e1e"
          />
        </div>
        <div>
          <Settings
            windowStyle={windowStyle}
            setWindowStyle={setWindowStyle}
            backgroundColor={backgroundColor}
            setBackgroundColor={setBackgroundColor}
            backgroundImage={backgroundImage}
            setBackgroundImage={setBackgroundImage}
          />
        </div>
      </div>
      <div className="mt-4">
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
