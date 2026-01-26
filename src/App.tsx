import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import CodeEditor from './components/CodeEditor';
import Settings from './components/Settings';
import { useEditorStore } from './store/editorStore';

function App() {
  const editorRef = useRef<HTMLDivElement>(null);
  const { backgroundColor, backgroundImage } = useEditorStore();

  const handleExport = async () => {
    if (!editorRef.current) return;

    try {
      const canvas = await html2canvas(editorRef.current, {
        backgroundColor: backgroundColor,
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        removeContainer: false,
      });

      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = 'code-screenshot.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Error exporting image:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div
          ref={editorRef}
          className="p-8 inline-block"
          style={{
            backgroundColor,
            backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <CodeEditor />
        </div>
        <div>
          <Settings />
          <button
            onClick={handleExport}
            className="mt-4 w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Export as PNG
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
