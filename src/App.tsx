import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import CodeEditor from './components/CodeEditor';
import Settings from './components/Settings';

function App() {
  const [code, setCode] = useState('// Write your code here...');
  const [windowStyle, setWindowStyle] = useState<'macos' | 'windows'>('macos');
  const [backgroundColor, setBackgroundColor] = useState('#1e1e1e');
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [theme, setTheme] = useState('oneDark');
  const editorRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!editorRef.current) return;

    try {
      const canvas = await html2canvas(editorRef.current, {
        backgroundColor: backgroundColor,
        scale: 2, // Увеличиваем масштаб в 2 раза
        useCORS: true, // Разрешаем загрузку внешних изображений
        allowTaint: true, // Разрешаем использование tainted canvas
        logging: false, // Отключаем логирование
        removeContainer: false, // Не удаляем контейнер после рендеринга
      });

      const dataUrl = canvas.toDataURL('image/png', 1.0); // Максимальное качество PNG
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
            backgroundPosition: 'center'
          }}
        >
          <CodeEditor
            windowStyle={windowStyle}
            onCodeChange={setCode}
            backgroundColor={backgroundColor}
            theme={theme}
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
            theme={theme}
            setTheme={setTheme}
          />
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
