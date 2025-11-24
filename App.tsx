import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Play, Pause, RotateCcw, Edit3, BookOpen, Keyboard, Layers, ChevronDown } from 'lucide-react';
import SettingsPanel from './components/SettingsPanel';
import ReaderDisplay from './components/ReaderDisplay';
import ShortcutsModal from './components/ShortcutsModal';
import { DEFAULT_SETTINGS, SAMPLE_TEXT, DEFAULT_SHORTCUTS } from './constants';
import { ReaderSettings, ShortcutMap, ReadingMode } from './types';

function App() {
  const [inputText, setInputText] = useState<string>(SAMPLE_TEXT);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_SETTINGS);
  const [mode, setMode] = useState<'edit' | 'read'>('read');
  
  // New States
  const [shortcuts, setShortcuts] = useState<ShortcutMap>(DEFAULT_SHORTCUTS);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false);

  // Split text into words
  const words = useMemo(() => {
    return inputText.trim().split(/\s+/).filter(w => w.length > 0);
  }, [inputText]);

  // Timer logic
  useEffect(() => {
    let intervalId: number | undefined;

    if (isPlaying && currentIndex < words.length - 1) {
      const delay = 60000 / settings.wpm;

      intervalId = window.setInterval(() => {
        setCurrentIndex(prev => {
          if (prev >= words.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, delay);
    } else if (currentIndex >= words.length - 1) {
      setIsPlaying(false);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, settings.wpm, words.length, currentIndex]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(-1);
  }, []);

  const togglePlay = useCallback(() => {
    if (currentIndex >= words.length - 1) {
      handleReset();
      setTimeout(() => setIsPlaying(true), 10);
    } else {
      setIsPlaying(p => !p);
    }
  }, [currentIndex, words.length, handleReset]);

  const updateSettings = useCallback((newSettings: Partial<ReaderSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  // Fullscreen Helper for Reader Only
  const toggleReaderFullscreen = () => {
    const el = document.getElementById('reader-container');
    if (!el) return;

    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(err => {
        console.error(`Error enabling reader fullscreen: ${err.message}`);
      });
      // Add a class or style if needed to handle specific fullscreen styles, 
      // though default behavior usually centers content nicely.
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  const toggleAppFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error enabling app fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
      if (isShortcutsOpen) return; // Don't trigger if modal is open

      const key = e.key;
      const lowerKey = key.toLowerCase();

      // Helper to check match case-insensitively for letters, exact for others
      const matches = (targetKey: string) => {
        if (targetKey.length === 1 && targetKey.toLowerCase() !== targetKey.toUpperCase()) {
           return lowerKey === targetKey.toLowerCase();
        }
        return key === targetKey;
      };

      if (matches(shortcuts.togglePlay)) {
        e.preventDefault();
        togglePlay();
      } else if (matches(shortcuts.prevWord)) {
        e.preventDefault();
        setCurrentIndex(prev => Math.max(-1, prev - 1));
      } else if (matches(shortcuts.nextWord)) {
        e.preventDefault();
        setCurrentIndex(prev => Math.min(words.length - 1, prev + 1));
      } else if (matches(shortcuts.incFontSize)) {
        updateSettings({ fontSize: Math.min(72, settings.fontSize + 2) });
      } else if (matches(shortcuts.decFontSize)) {
        updateSettings({ fontSize: Math.max(12, settings.fontSize - 2) });
      } else if (matches(shortcuts.incSpeed)) {
        updateSettings({ wpm: Math.min(1000, settings.wpm + 20) });
      } else if (matches(shortcuts.decSpeed)) {
        updateSettings({ wpm: Math.max(60, settings.wpm - 20) });
      } else if (matches(shortcuts.toggleFullscreenApp)) {
        e.preventDefault();
        toggleAppFullscreen();
      } else if (matches(shortcuts.toggleFullscreenReader)) {
        e.preventDefault();
        toggleReaderFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, settings, updateSettings, words.length, shortcuts, isShortcutsOpen]);

  const progressPercentage = useMemo(() => {
    if (words.length === 0) return 0;
    return Math.min(100, Math.max(0, ((currentIndex + 1) / words.length) * 100));
  }, [currentIndex, words.length]);

  return (
    <div className="flex flex-col h-screen bg-background text-slate-200 font-sans">
      
      {/* Header */}
      <header className="flex-none h-16 border-b border-slate-700 bg-surface/50 backdrop-blur-md flex items-center justify-between px-4 md:px-8 z-30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <BookOpen size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white hidden md:block">
            RapidRead <span className="text-primary font-light">Arabic</span>
          </h1>
        </div>
        
        {/* Right Controls */}
        <div className="flex items-center gap-2 md:gap-4">
           {/* Shortcuts Menu Button */}
           <button
            onClick={() => setIsShortcutsOpen(true)}
            className="p-2 text-slate-400 hover:text-primary hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
            title="Keyboard Shortcuts"
          >
            <Keyboard size={20} />
            <span className="hidden xl:inline text-xs font-medium">Shortcuts</span>
          </button>

          <div className="h-6 w-px bg-slate-700 mx-1" />

          {/* Reading Mode Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsModeMenuOpen(!isModeMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
            >
              <Layers size={16} className="text-primary" />
              <span className="hidden lg:inline capitalize">Mode: {settings.readingMode}</span>
              <span className="lg:hidden">Mode</span>
              <ChevronDown size={14} className={`transition-transform ${isModeMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            {isModeMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsModeMenuOpen(false)} />
                <div className="absolute top-full right-0 mt-2 w-48 bg-surface border border-slate-700 rounded-xl shadow-xl z-20 py-1 flex flex-col">
                  {[
                    { id: 'typewriter', label: 'Typewriter (Word by Word)' },
                    { id: 'rsvp', label: 'Single Word (RSVP)' },
                    { id: 'highlight', label: 'Highlight Focus' }
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        updateSettings({ readingMode: m.id as ReadingMode });
                        setIsModeMenuOpen(false);
                      }}
                      className={`px-4 py-2 text-left text-sm hover:bg-slate-700 transition-colors ${
                        settings.readingMode === m.id ? 'text-primary font-bold bg-slate-800' : 'text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="h-6 w-px bg-slate-700 mx-1" />

          <button
            onClick={() => setMode(mode === 'read' ? 'edit' : 'read')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              mode === 'edit' 
                ? 'bg-slate-700 text-white' 
                : 'bg-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Edit3 size={16} />
            <span className="hidden md:inline">{mode === 'edit' ? 'Close' : 'Edit'}</span>
          </button>
          
          <button
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
            title="Reset"
          >
            <RotateCcw size={20} />
          </button>

          <button
            onClick={togglePlay}
            disabled={mode === 'edit'}
            className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold shadow-lg shadow-primary/20 transition-all transform hover:scale-105 active:scale-95 ${
               mode === 'edit' 
               ? 'bg-slate-700 opacity-50 cursor-not-allowed text-slate-400' 
               : isPlaying 
                 ? 'bg-amber-500 hover:bg-amber-400 text-slate-900'
                 : 'bg-primary hover:bg-sky-400 text-slate-900'
            }`}
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            <span className="hidden md:inline">{isPlaying ? 'PAUSE' : 'READ'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col min-h-0">
        
        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-800">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-linear"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Dynamic View: Either Editor or Reader */}
        {mode === 'edit' ? (
          <div className="flex-1 w-full h-full p-4 md:p-8 flex items-center justify-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-full max-w-4xl h-full flex flex-col gap-2">
               <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Input Text</label>
               <textarea
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  handleReset();
                }}
                dir="auto"
                className="w-full flex-1 bg-surface border border-slate-700 rounded-xl p-6 text-lg md:text-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none leading-relaxed shadow-inner font-sans"
                placeholder="Paste your Arabic text here..."
              />
              <p className="text-right text-xs text-slate-500">
                {words.length} words
              </p>
            </div>
          </div>
        ) : (
          <ReaderDisplay 
            words={words} 
            currentIndex={currentIndex} 
            settings={settings} 
          />
        )}
      </main>

      {/* Settings Footer */}
      <SettingsPanel 
        settings={settings} 
        onUpdate={updateSettings}
        className="flex-none" 
      />

      {/* Modals */}
      <ShortcutsModal 
        isOpen={isShortcutsOpen} 
        onClose={() => setIsShortcutsOpen(false)}
        shortcuts={shortcuts}
        onUpdateShortcuts={setShortcuts}
      />
    </div>
  );
}

export default App;