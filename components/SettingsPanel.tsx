import React from 'react';
import { Settings, Type, AlignRight, AlignCenter, AlignLeft, Bold, Minus, Plus } from 'lucide-react';
import { ARABIC_FONTS } from '../constants';
import { ReaderSettings } from '../types';

interface SettingsPanelProps {
  settings: ReaderSettings;
  onUpdate: (newSettings: Partial<ReaderSettings>) => void;
  className?: string;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onUpdate, className }) => {
  
  const handleWpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ wpm: Number(e.target.value) });
  };

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.max(12, Math.min(72, settings.fontSize + delta));
    onUpdate({ fontSize: newSize });
  };

  return (
    <div className={`bg-surface border-t border-slate-700 p-4 shadow-2xl z-20 ${className}`}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-center text-slate-300">
        
        {/* Speed Control */}
        <div className="flex flex-col gap-2 w-full md:w-1/4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase tracking-wider text-primary">Speed (WPM)</label>
            <span className="text-sm font-mono bg-slate-900 px-2 py-1 rounded text-primary">{settings.wpm}</span>
          </div>
          <input
            type="range"
            min="60"
            max="1000"
            step="20"
            value={settings.wpm}
            onChange={handleWpmChange}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-sky-300"
          />
        </div>

        {/* Font Controls */}
        <div className="flex flex-col gap-2 w-full md:w-1/3">
          <label className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Type size={14} /> Font Family
          </label>
          <select
            value={settings.fontFamily}
            onChange={(e) => onUpdate({ fontFamily: e.target.value })}
            className="w-full bg-slate-900 border border-slate-600 text-slate-200 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5"
            style={{ fontFamily: settings.fontFamily }}
          >
            {ARABIC_FONTS.map((font) => (
              <option key={font.name} value={font.family} style={{ fontFamily: font.family }}>
                {font.name} {font.isQuranic ? '(Quranic)' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Style Controls */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Size */}
          <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-slate-700">
             <button 
                onClick={() => handleFontSizeChange(-2)}
                className="p-2 hover:text-primary transition-colors"
                title="Decrease font size"
             >
               <Minus size={16} />
             </button>
             <span className="w-8 text-center text-sm font-mono">{settings.fontSize}</span>
             <button 
                onClick={() => handleFontSizeChange(2)}
                className="p-2 hover:text-primary transition-colors"
                title="Increase font size"
             >
               <Plus size={16} />
             </button>
          </div>

          {/* Bold Toggle */}
          <button
            onClick={() => onUpdate({ isBold: !settings.isBold })}
            className={`p-3 rounded-lg border border-slate-700 transition-all ${
              settings.isBold ? 'bg-primary text-slate-900 font-bold' : 'bg-slate-900 hover:bg-slate-800'
            }`}
            title="Toggle Bold"
          >
            <Bold size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
