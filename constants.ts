import { FontOption, ReaderSettings, ShortcutMap } from './types';

export const ARABIC_FONTS: FontOption[] = [
  { name: 'Amiri (Classic)', family: '"Amiri", serif', isQuranic: true },
  { name: 'Scheherazade New', family: '"Scheherazade New", serif', isQuranic: true },
  { name: 'Cairo', family: '"Cairo", sans-serif' },
  { name: 'Tajawal', family: '"Tajawal", sans-serif' },
  { name: 'Almarai', family: '"Almarai", sans-serif' },
  { name: 'Lateef', family: '"Lateef", serif', isQuranic: true },
  { name: 'Aref Ruqaa', family: '"Aref Ruqaa", serif' },
  { name: 'IBM Plex Sans Arabic', family: '"IBM Plex Sans Arabic", sans-serif' },
  { name: 'Mada', family: '"Mada", sans-serif' },
  { name: 'Reem Kufi', family: '"Reem Kufi", sans-serif' },
  { name: 'El Messiri', family: '"El Messiri", sans-serif' },
  { name: 'Lalezar', family: '"Lalezar", system-ui' },
  { name: 'Changa', family: '"Changa", sans-serif' },
  { name: 'Mirza', family: '"Mirza", serif' },
];

export const DEFAULT_SHORTCUTS: ShortcutMap = {
  togglePlay: ' ',
  prevWord: 'ArrowLeft',
  nextWord: 'ArrowRight',
  incFontSize: 'g',
  decFontSize: 's',
  incSpeed: 'i',
  decSpeed: 'd',
  toggleFullscreenApp: 'Shift',
  toggleFullscreenReader: 'z',
};

export const DEFAULT_SETTINGS: ReaderSettings = {
  wpm: 200,
  fontSize: 24,
  fontFamily: ARABIC_FONTS[0].family,
  isBold: false,
  textAlign: 'right', // Default to right for Arabic content
  readingMode: 'typewriter',
};

export const SAMPLE_TEXT = `مرحباً بك في تطبيق القراءة السريعة.
هذا النص هو مثال لتجربة طريقة العرض التي تحاكي الكتابة الآلية.
يمكنك تغيير الخطوط والسرعة من الإعدادات في الأسفل.
جرب اختيار خط "الأميري" أو "شهرزاد" للنصوص القرآنية والأدبية.`;