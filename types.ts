export interface FontOption {
  name: string;
  family: string;
  isQuranic?: boolean;
}

export type ReadingMode = 'typewriter' | 'rsvp' | 'highlight';

export interface ShortcutMap {
  togglePlay: string;
  prevWord: string;
  nextWord: string;
  incFontSize: string;
  decFontSize: string;
  incSpeed: string;
  decSpeed: string;
  toggleFullscreenApp: string;
  toggleFullscreenReader: string; // New shortcut for 'z'
}

export interface ReaderSettings {
  wpm: number;
  fontSize: number;
  fontFamily: string;
  isBold: boolean;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  readingMode: ReadingMode;
}