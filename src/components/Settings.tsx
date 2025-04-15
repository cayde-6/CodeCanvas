import React, { useRef } from 'react';
import { Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';

interface SettingsProps {
  windowStyle: 'macos' | 'windows';
  setWindowStyle: (style: 'macos' | 'windows') => void;
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  backgroundImage: string | null;
  setBackgroundImage: (image: string | null) => void;
  theme: string;
  setTheme: (theme: string) => void;
}

const themes = [
  { name: 'One Dark', value: 'oneDark' },
  { name: 'ABCDEF', value: 'abcdef' },
  { name: 'Abyss', value: 'abyss' },
  { name: 'Android Studio', value: 'androidstudio' },
  { name: 'Andromeda', value: 'andromeda' },
  { name: 'Atom One', value: 'atomone' },
  { name: 'Aura', value: 'aura' },
  { name: 'BBEdit', value: 'bbedit' },
  { name: 'Bespin', value: 'bespin' },
  { name: 'Copilot', value: 'copilot' },
  { name: 'Dracula', value: 'dracula' },
  { name: 'Darcula', value: 'darcula' },
  { name: 'Eclipse', value: 'eclipse' },
  { name: 'GitHub', value: 'github' },
  { name: 'Gruvbox Dark', value: 'gruvbox' },
  { name: 'Kimbie', value: 'kimbie' },
  { name: 'Material', value: 'material' },
  { name: 'Monokai', value: 'monokai' },
  { name: 'Noctis Lilac', value: 'noctis' },
  { name: 'Nord', value: 'nord' },
  { name: 'Okaidia', value: 'okaidia' },
  { name: 'Quiet Light', value: 'quietlight' },
  { name: 'Red', value: 'red' },
  { name: 'Solarized', value: 'solarized' },
  { name: 'Sublime', value: 'sublime' },
  { name: 'Tokyo Night', value: 'tokyo' },
  { name: 'Tokyo Night Storm', value: 'tokyo-storm' },
  { name: 'Tokyo Night Day', value: 'tokyo-day' },
  { name: 'VSCode Dark', value: 'vscode' },
  { name: 'Tomorrow Night Blue', value: 'tomorrow' },
  { name: 'Xcode', value: 'xcode' },
];

const Settings = ({
  windowStyle,
  setWindowStyle,
  backgroundColor,
  setBackgroundColor,
  backgroundImage,
  setBackgroundImage,
  theme,
  setTheme,
}: SettingsProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setBackgroundImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setBackgroundImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow">
      <div>
        <label className="block text-sm font-medium text-gray-700">Window Style</label>
        <select
          value={windowStyle}
          onChange={(e) => setWindowStyle(e.target.value as 'macos' | 'windows')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="macos">MacOS</option>
          <option value="windows">Windows</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Background Color</label>
        <input
          type="color"
          value={backgroundColor}
          onChange={(e) => setBackgroundColor(e.target.value)}
          className="mt-1 block w-full h-10 p-1 rounded-md border border-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Background Image</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mt-1 block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-indigo-50 file:text-indigo-700
            hover:file:bg-indigo-100"
        />
        {backgroundImage && (
          <button
            onClick={handleRemoveImage}
            className="mt-2 w-full py-2 px-4 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            Remove Image
          </button>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Syntax Theme</label>
        <Listbox value={theme} onChange={setTheme}>
          <div className="relative mt-1">
            <Listbox.Button className="relative w-full cursor-default rounded-lg bg-white py-2 pl-3 pr-10 text-left border border-gray-300 focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-300 sm:text-sm">
              <span className="block truncate">{themes.find(t => t.value === theme)?.name}</span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon
                  className="h-5 w-5 text-gray-400"
                  aria-hidden="true"
                />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-10">
                {themes.map((theme) => (
                  <Listbox.Option
                    key={theme.value}
                    className={({ active }) =>
                      `relative cursor-default select-none py-2 pl-10 pr-4 ${
                        active ? 'bg-indigo-100 text-indigo-900' : 'text-gray-900'
                      }`
                    }
                    value={theme.value}
                  >
                    {({ selected }) => (
                      <>
                        <span
                          className={`block truncate ${
                            selected ? 'font-medium' : 'font-normal'
                          }`}
                        >
                          {theme.name}
                        </span>
                        {selected ? (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-indigo-600">
                            <CheckIcon className="h-5 w-5" aria-hidden="true" />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </div>
  );
};

export default Settings; 