import React, { useEffect, useRef } from 'react';
import { ReaderSettings } from '../types';

interface ReaderDisplayProps {
  words: string[];
  currentIndex: number;
  settings: ReaderSettings;
}

const ReaderDisplay: React.FC<ReaderDisplayProps> = ({ words, currentIndex, settings }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const currentWordRef = useRef<HTMLSpanElement>(null);

  // Auto-scroll logic depending on mode
  useEffect(() => {
    if (settings.readingMode === 'typewriter') {
      if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    } else if (settings.readingMode === 'highlight') {
       if (currentWordRef.current) {
          currentWordRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
       }
    }
  }, [currentIndex, words, settings.readingMode]);

  const isRTL = true; // Forcing RTL for this Arabic-centric app

  // --- Rendering Logic based on Mode ---

  const renderContent = () => {
    // 1. RSVP Mode (Single Word)
    if (settings.readingMode === 'rsvp') {
      const currentWord = words[currentIndex] || "";
      return (
        <div className="flex items-center justify-center h-full w-full">
           <span 
              className="text-primary transition-all duration-100"
              style={{
                fontFamily: settings.fontFamily,
                fontSize: `${settings.fontSize * 2}px`, // Larger font for single word
                fontWeight: settings.isBold ? 700 : 400,
              }}
            >
              {currentWord}
            </span>
        </div>
      );
    }

    // 2. Highlight Mode (Show all, dim others)
    if (settings.readingMode === 'highlight') {
      return (
        <div 
          className="leading-relaxed transition-all duration-300"
          style={{
            fontFamily: settings.fontFamily,
            fontSize: `${settings.fontSize}px`,
            fontWeight: settings.isBold ? 700 : 400,
          }}
        >
          {words.map((word, index) => (
            <span 
              key={index} 
              ref={index === currentIndex ? currentWordRef : null}
              className={`inline-block mx-1 transition-all duration-200 ${
                 index === currentIndex 
                  ? 'text-primary scale-110 opacity-100 font-bold' 
                  : 'text-slate-500 opacity-40 blur-[0.5px]'
              }`}
            >
              {word}
            </span>
          ))}
          <div className="h-32 w-full" />
        </div>
      );
    }

    // 3. Typewriter / Accumulative (Default)
    const displayedWords = words.slice(0, currentIndex + 1);
    return (
      <div 
        className="leading-relaxed transition-all duration-300"
        style={{
          fontFamily: settings.fontFamily,
          fontSize: `${settings.fontSize}px`,
          fontWeight: settings.isBold ? 700 : 400,
        }}
      >
        {displayedWords.map((word, index) => (
          <span 
            key={index} 
            className={`inline-block mx-1 transition-opacity duration-200 ${
               index === currentIndex ? 'text-primary scale-105 opacity-100' : 'text-slate-200 opacity-90'
            }`}
          >
            {word}
          </span>
        ))}
        {/* Cursor effect */}
        <span className="inline-block w-1 h-[1em] bg-primary ml-1 animate-pulse align-middle translate-y-[10%]" />
        
        <div ref={bottomRef} className="h-4 w-full" />
      </div>
    );
  };

  return (
    <div 
      className="flex-1 w-full bg-slate-900/50 relative overflow-hidden flex flex-col items-center justify-start p-4 md:p-8"
    >
      <div 
        id="reader-container" // ID used for 'z' key fullscreen
        ref={containerRef}
        className="w-full max-w-4xl h-full overflow-y-auto overflow-x-hidden p-6 rounded-2xl bg-surface/30 border border-slate-700 shadow-inner scroll-smooth relative"
        style={{
          direction: isRTL ? 'rtl' : 'ltr',
          textAlign: settings.readingMode === 'rsvp' ? 'center' : settings.textAlign,
        }}
      >
        {renderContent()}
      </div>
      
      {/* Decorative gradient overlay at top/bottom to smooth scroll appearance */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-background to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  );
};

export default ReaderDisplay;