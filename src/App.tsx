import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import CodeEditor from './components/CodeEditor';
import Settings from './components/Settings';
import { useEditorStore } from './store/editorStore';

function App() {
  const editorRef = useRef<HTMLDivElement>(null);
  const { backgroundColor, backgroundImage } = useEditorStore();
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!editorRef.current || isExporting) return;

    setIsExporting(true);
    try {
      const canvas = await html2canvas(editorRef.current, {
        backgroundColor,
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, 'image/png', 1.0);
      });

      if (!blob) return;

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'codecanvas.png';
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting image:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app">
      <div className="app__glow" aria-hidden="true" />
      <header className="app__header" data-animate>
        <div className="badge">CodeCanvas</div>
        <h1>Design crisp code visuals in minutes.</h1>
        <p>
          A lightweight studio for code screenshots. Customize the window, theme,
          and backdrop, then export a clean PNG.
        </p>
      </header>
      <main className="app__main">
        <section className="panel panel--settings" data-animate>
          <Settings onExport={handleExport} isExporting={isExporting} />
        </section>
        <div className="app__divider" aria-hidden="true" />
        <section className="panel panel--editor" data-animate>
          <div
            ref={editorRef}
            className="capture"
            style={{
              backgroundColor,
              backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <CodeEditor />
          </div>
        </section>
      </main>
      <footer className="app__footer" data-animate>
        <span>Tip: Drop a file directly onto the editor.</span>
      </footer>
    </div>
  );
}

export default App;
