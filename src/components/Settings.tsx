import { useRef } from 'react';
import { THEMES, type ThemeId } from '../constants/themes';
import { useEditorStore } from '../store/editorStore';

type SettingsProps = {
  onExport: () => void;
  isExporting: boolean;
};

const Settings = ({ onExport, isExporting }: SettingsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    windowStyle,
    setWindowStyle,
    backgroundColor,
    setBackgroundColor,
    backgroundImage,
    setBackgroundImage,
    theme,
    setTheme,
    language,
    setLanguage,
    fontSize,
    setFontSize,
    lineNumbers,
    setLineNumbers,
    autoSize,
    setAutoSize,
    reset,
  } = useEditorStore();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setBackgroundImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setBackgroundImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="settings">
      <div className="panel__header">
        <h2>Studio Controls</h2>
        <p>Dial in the frame, theme, and typography.</p>
      </div>

      <fieldset className="control-group">
        <legend>Window</legend>
        <label className="control">
          <span>Frame style</span>
          <select
            value={windowStyle}
            onChange={(event) =>
              setWindowStyle(event.target.value as 'macos' | 'windows')
            }
          >
            <option value="macos">MacOS</option>
            <option value="windows">Windows</option>
          </select>
        </label>
        <label className="control">
          <span>Language</span>
          <select
            value={language}
            onChange={(event) =>
              setLanguage(
                event.target.value as 'javascript' | 'typescript' | 'cpp' | 'plain'
              )
            }
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="cpp">C++</option>
            <option value="plain">Plain text</option>
          </select>
        </label>
      </fieldset>

      <fieldset className="control-group">
        <legend>Backdrop</legend>
        <label className="control">
          <span>Background color</span>
          <input
            type="color"
            value={backgroundColor}
            onChange={(event) => setBackgroundColor(event.target.value)}
          />
        </label>
        <label className="control">
          <span>Background image</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />
        </label>
        {backgroundImage && (
          <button type="button" className="button button--ghost" onClick={handleRemoveImage}>
            Remove image
          </button>
        )}
      </fieldset>

      <fieldset className="control-group">
        <legend>Theme</legend>
        <label className="control">
          <span>Syntax theme</span>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as ThemeId)}
          >
            {THEMES.map((themeOption) => (
              <option key={themeOption.id} value={themeOption.id}>
                {themeOption.label}
              </option>
            ))}
          </select>
        </label>
        <label className="control">
          <span>Font size ({fontSize}px)</span>
          <input
            type="range"
            min={12}
            max={20}
            value={fontSize}
            onChange={(event) => setFontSize(Number(event.target.value))}
          />
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={lineNumbers}
            onChange={(event) => setLineNumbers(event.target.checked)}
          />
          <span className="toggle__ui" aria-hidden="true" />
          <span className="toggle__label">Show line numbers</span>
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={autoSize}
            onChange={(event) => setAutoSize(event.target.checked)}
          />
          <span className="toggle__ui" aria-hidden="true" />
          <span className="toggle__label">Auto-size to content</span>
        </label>
      </fieldset>

      <div className="actions">
        <button
          type="button"
          className="button"
          onClick={onExport}
          disabled={isExporting}
        >
          {isExporting ? 'Exporting...' : 'Export PNG'}
        </button>
        <button type="button" className="button button--ghost" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Settings;
