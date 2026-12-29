import { legalMessages, legalTranslations, type LegalMessages } from './legal-messages';

export const en = {
  brand: 'CamPush',
  weeklyPrizes: {
    eyebrow: 'Weekly competition prizes',
    title: 'Your effort. Your reward.',
    intro: 'Compete for a place in the top five and win a prize box from Fitness Formula.',
    rules: 'Competition rules',
    boxes: [
      ['1st place', 'Sports supplement set', ['USN Pure Creatine Monohydrate creatine.', 'Olimp Chela-Min Sport Formula mineral complex.']],
      ['2nd place', 'Sports nutrition supplement set', ['USN Pure Creatine Monohydrate creatine.', 'Olimp Caffeine Kick.']],
      ['3rd place', 'SNT Taurine', ['SNT taurine, 90 capsules.']],
      ['4th place', 'Olimp Caffeine Kick', ['Sports supplement with caffeine, 60 capsules.']],
      ['5th place', 'Olimp Chela-Mag B6', ['Liquid magnesium and vitamin B6, 25 ml.']],
    ],
  },
  partners: 'General partners',
  partnerNames: ['Fitness Formula', 'Silence AI', 'Федерация Street Workout Казахстан'],
  title: 'CamPush | Your body. Your controller.',
  intro:
    'Turn real workouts into games with your phone camera. Train solo or challenge your friends.',
  nav: ['How it works', 'Games', 'Progress', 'FAQ'],
  menu: 'Menu',
  get: 'Get CamPush',
  watch: 'See how it works',
  close: 'Close',
  eyebrow: 'Camera-powered fitness',
  headline: ['Your body.', 'Your', 'controller.'],
  scroll: 'Scroll to explore',
  select: 'Pick a game',
  previous: 'Previous preview',
  next: 'Next preview',
  games: [
    [
      'plank_flight',
      'Plank Flight',
      'Endurance',
      'Hold a plank and guide your pilot through the gates. Practice offline or sign in to compete on the weekly course.',
    ],
    [
      'pushup_duel',
      'Push-up Duel',
      'Multiplayer',
      'Meet a friend in a room. Once your camera is ready, you have one minute to rack up clean reps.',
    ],
    [
      'snow_tundra',
      'Adventure',
      'Campaign',
      'Explore the map, pick an encounter and complete exercise waves to move forward.',
    ],
    [
      'rush_roof',
      'Rush Roof',
      'Practice',
      'Use archer push-ups to steer on the rooftops. Dodge obstacles and see how far you can run.',
    ],
  ],
  how: 'Move. Track. Play.',
  steps: [
    [
      'Set up your camera',
      'Prop up your phone so the camera can see your movement. Follow the framing guide before you start.',
    ],
    [
      'Make every rep count',
      'Move through the exercise and return to the starting position. CamPush tracks your pose on your device.',
    ],
    [
      'Play with your body',
      'Take that movement into Plank Flight. Aim for the gaps and try to beat your last run.',
    ],
  ],
  demo: 'Motion preview',
  reps: 'Reps',
  gates: 'Gates',
  flight: 'Fly through the gates.',
  weekly: 'Weekly course',
  play: 'Play preview',
  pause: 'Pause preview',
  rooms: 'Rooms',
  vs: 'VS',
  together: 'Better together.',
  friends:
    'Share a room code, approve your friends and start a round. Race through the same flight course or go head-to-head in a push-up duel.',
  progress: 'See your progress.',
  stats:
    'Review your sessions, compare rep counts and follow your hero’s progress. Use Mirror Mode to check your form as you train.',
  gallery: 'Explore CamPush',
  preview: 'Interface preview',
  history: 'Workout history',
  week: 'This week',
  sessions: 'Sessions',
  profile: 'My hero',
  days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  faq: 'Questions?',
  questions: [
    [
      'How does tracking work?',
      'The camera estimates your pose on your phone. CamPush uses changes in your position to track movements and count reps.',
    ],
    [
      'Do I need any equipment?',
      'For bodyweight workouts, bring your phone, a stable place to set it and enough space to move in view of the camera.',
    ],
    [
      'Can I train offline?',
      'Yes. Choose guest mode for solo training and Plank Flight practice. Offline practice scores stay out of the weekly standings.',
    ],
    [
      'How do I play with friends?',
      'Sign in and open Rooms in Compete. Share a room link or code with a friend. The host approves entry and starts the round.',
    ],
    [
      'What happens to my data?',
      'Pose tracking runs on your device. Online play uses the server for room participation and results. Optional video calls share media with other participants.',
    ],
    [
      'Which devices can I use?',
      'CamPush is designed for iOS and Android phones with a camera. Check availability below for download links.',
    ],
  ],
  ready: 'Ready to move?',
  availability: 'Download availability',
  download: {
    title: 'Get CamPush',
    stores: ['App Store', 'Google Play'],
    pending: 'Coming soon',
  },
  stores: ['iOS', 'Android'],
  pending: 'No public download link yet',
  support: 'Support',
  supportEmail: 'support@campush.online',
  privacy: 'Privacy',
  terms: 'Terms',
  privacyText:
    'This static site does not request camera access or use analytics. Your hosting provider may log requests. In the app, camera tracking runs locally. Online features involve account, room and result data. Video calls are optional.',
  termsText:
    'This site introduces CamPush. Illustrations and sample scores show how features work. Features can vary by build. Use a clear workout space and follow the setup instructions in the app.',
  missing: 'Page not found',
  home: 'Back to CamPush',
  language: 'Language',
  searchLanguage: 'Search country or language',
  noLanguages: 'No languages found',
  switchToLight: 'Switch to light theme',
  switchToDark: 'Switch to dark theme',
  countries: [
    'United Kingdom',
    'Kazakhstan',
    'Russia',
    'Armenia',
    'Belarus',
    'Kyrgyzstan',
    'Spain',
    'Portugal',
    'Italy',
    'Japan',
    'South Korea',
    'Germany',
    'Saudi Arabia',
    'Turkey',
    'Poland',
    'Malaysia',
    'Indonesia',
  ],
} as const;
type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;
import { translations } from './translations';
export const locales = [
  'en',
  'kk',
  'ru',
  'hy',
  'be',
  'ky',
  'es',
  'pt',
  'it',
  'ja',
  'ko',
  'de',
  'ar',
  'tr',
  'pl',
  'ms',
  'id',
] as const;
export type Locale = (typeof locales)[number];
export const languageNames: Record<Locale, string> = {
  en: 'English',
  kk: 'Қазақша',
  ru: 'Русский',
  hy: 'Հայերեն',
  be: 'Беларуская',
  ky: 'Кыргызча',
  es: 'Español',
  pt: 'Português',
  it: 'Italiano',
  ja: '日本語',
  ko: '한국어',
  de: 'Deutsch',
  ar: 'العربية',
  tr: 'Türkçe',
  pl: 'Polski',
  ms: 'Bahasa Melayu',
  id: 'Bahasa Indonesia',
};
export const languageOptions: Record<Locale, { flag: string; search: string }> = {
  en: {
    flag: 'gb',
    search:
      'English United Kingdom Britain UK GB England англійская английский ағылшын англис անգլերեն',
  },
  kk: {
    flag: 'kz',
    search:
      'Kazakh Qazaq Qazaqsha Kazakhstan Qazaqstan Қазақ Қазақша Қазақстан казахский казахская',
  },
  ru: {
    flag: 'ru',
    search: 'Russian Russkiy Russkii Russia Rossiya Русский Россия Орусия Орусча Ресей орыс',
  },
  hy: {
    flag: 'am',
    search: 'Armenian Hayeren Armenia Hayastan Հայերեն Հայաստան Армения армянский армянская',
  },
  be: {
    flag: 'by',
    search:
      'Belarusian Belaruskaya Bielaruskaja Belarus Беларуская Беларусь белорусский белорусская',
  },
  ky: {
    flag: 'kg',
    search:
      'Kyrgyz Kirgiz Kyrgyzcha Kyrgyzstan Kirghizstan Кыргыз Кыргызча Кыргызстан Киргизия киргизский',
  },
  es: {
    flag: 'es',
    search: 'Spanish Español Espana Spain España испанский испанская Іспанія Hispania',
  },
  pt: {
    flag: 'pt',
    search: 'Portuguese Português Portugal Português португальский Партугалія Portugali',
  },
  it: {
    flag: 'it',
    search: 'Italian Italiano Italy Italia итальянский Італія Itali',
  },
  ja: {
    flag: 'jp',
    search: 'Japanese Japan Nihon Nippon 日本 日本語 японский Японія Japon',
  },
  ko: {
    flag: 'kr',
    search: 'Korean Hangugeo South Korea 한국 한국어 корейский Карэя Koryo',
  },
  de: {
    flag: 'de',
    search: 'German Deutsch Germany Deutschland немецкий Нямеччына Germaniya',
  },
  ar: {
    flag: 'sa',
    search: 'Arabic Arabia العربية Saudi Arabia арабский Аравія Arabistan',
  },
  tr: {
    flag: 'tr',
    search: 'Turkish Türkçe Turkey Türkiye турецкий Турцыя Turkiye',
  },
  pl: {
    flag: 'pl',
    search: 'Polish Polski Poland Polska польский Польшча Polsha',
  },
  ms: {
    flag: 'my',
    search: 'Malay Melayu Bahasa Malaysia малайский Малайзія Malezya',
  },
  id: {
    flag: 'id',
    search: 'Indonesian Bahasa Indonesia индонезийский Інданезія Indoneziya',
  },
};
export const useMessages = (locale: Locale = 'en'): Messages & LegalMessages => ({
  download: en.download,
  ...(locale === 'en' ? legalMessages : legalTranslations[locale]),
  ...(locale === 'en' ? en : translations[locale]),
});
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const localizedPath = (locale: Locale, page = '') =>
  `${base}${locale === 'en' ? '' : locale + '/'}${page}`;
