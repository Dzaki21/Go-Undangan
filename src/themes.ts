export type ThemeType = 'minimalist' | 'floral' | 'dark-luxury' | 'royal-vintage' | 'batik-modern' | 'tropical-garden' | 'art-deco' | 'pastel-lavender' | 'rustic-wood' | 'ocean-breeze' | 'cherry-blossom' | 'emerald-royal';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  // Page container & background
  pageBg: string;
  containerBg: string;
  containerBorder: string;
  bodyText: string;
  mutedText: string;
  accentText: string;
  subtleBg: string;
  cardBg: string;
  cardBorder: string;
  
  // Header / Titles
  headingFont: string;
  titleColor: string;
  sectionSubtitleColor: string;
  dividerColor: string;

  // Buttons & Badges
  primaryBtn: string;
  secondaryBtn: string;
  badgeBg: string;
  badgeText: string;
  
  // Ornaments & Decor
  showFloralDecor: boolean;
  ornamentColor: string;
  
  // Floating Music Button
  musicBtnBg: string;
  musicBtnBorder: string;
  musicBtnIcon: string;

  // Cover Specific
  coverOverlay: string;
  coverGreetingBox: string;
  coverButton: string;
}

export const themes: Record<ThemeType, ThemeConfig> = {
  minimalist: {
    id: 'minimalist',
    name: 'Minimalist Warm',
    pageBg: 'bg-[#faf8f5]',
    containerBg: 'bg-[#fdfcf9]',
    containerBorder: 'border-stone-200/60',
    bodyText: 'text-stone-700',
    mutedText: 'text-stone-500',
    accentText: 'text-[#9c7b4c]',
    subtleBg: 'bg-[#f5f1eb]',
    cardBg: 'bg-white',
    cardBorder: 'border-stone-200/80',

    headingFont: 'font-serif',
    titleColor: 'text-stone-800',
    sectionSubtitleColor: 'text-[#9c7b4c]',
    dividerColor: 'bg-[#9c7b4c]',

    primaryBtn: 'bg-stone-900 text-stone-100 hover:bg-stone-800 shadow-md',
    secondaryBtn: 'bg-stone-100 text-stone-800 hover:bg-stone-200 border border-stone-300/80',
    badgeBg: 'bg-[#f4efe8]',
    badgeText: 'text-[#876537]',

    showFloralDecor: false,
    ornamentColor: 'text-[#b08d57]',

    musicBtnBg: 'bg-white/90 text-stone-800 shadow-stone-300/50',
    musicBtnBorder: 'border-stone-300',
    musicBtnIcon: 'text-stone-800',

    coverOverlay: 'bg-stone-900/40',
    coverGreetingBox: 'bg-white/85 backdrop-blur-md border border-stone-200 text-stone-900 shadow-xl',
    coverButton: 'bg-stone-900 hover:bg-stone-800 text-stone-100 ring-2 ring-stone-400/40',
  },

  floral: {
    id: 'floral',
    name: 'Soft Floral Sage',
    pageBg: 'bg-[#f0f4f1]',
    containerBg: 'bg-[#fbfcfb]',
    containerBorder: 'border-emerald-900/10',
    bodyText: 'text-[#35433a]',
    mutedText: 'text-[#5e7165]',
    accentText: 'text-[#4d7159]',
    subtleBg: 'bg-[#e7eee9]',
    cardBg: 'bg-white/95',
    cardBorder: 'border-[#c7d9cc]/70',

    headingFont: 'font-serif',
    titleColor: 'text-[#243429]',
    sectionSubtitleColor: 'text-[#486b53]',
    dividerColor: 'bg-[#5e8369]',

    primaryBtn: 'bg-[#3b5943] text-emerald-50 hover:bg-[#2f4736] shadow-md shadow-emerald-900/15',
    secondaryBtn: 'bg-[#e5ede7] text-[#2c3d31] hover:bg-[#d6e3d9] border border-[#bed2c4]',
    badgeBg: 'bg-[#e2ede4]',
    badgeText: 'text-[#30533b]',

    showFloralDecor: true,
    ornamentColor: 'text-[#4d7159]',

    musicBtnBg: 'bg-[#3b5943]/90 text-emerald-100 shadow-emerald-900/30',
    musicBtnBorder: 'border-[#a9c9b1]',
    musicBtnIcon: 'text-emerald-100',

    coverOverlay: 'bg-emerald-950/45',
    coverGreetingBox: 'bg-[#f7faf8]/90 backdrop-blur-md border border-[#c1d6c6] text-[#283b2e] shadow-xl',
    coverButton: 'bg-[#3b5943] hover:bg-[#304a37] text-white ring-2 ring-emerald-300/40',
  },

  'dark-luxury': {
    id: 'dark-luxury',
    name: 'Dark Luxury & Gold',
    pageBg: 'bg-[#0d0d0f]',
    containerBg: 'bg-[#151518]',
    containerBorder: 'border-gold-500/25',
    bodyText: 'text-stone-300',
    mutedText: 'text-stone-400',
    accentText: 'text-gold-400',
    subtleBg: 'bg-[#1b1b20]',
    cardBg: 'bg-[#1e1e24]',
    cardBorder: 'border-gold-500/20',

    headingFont: 'font-serif',
    titleColor: 'text-gold-200',
    sectionSubtitleColor: 'text-gold-400',
    dividerColor: 'bg-gold-500',

    primaryBtn: 'bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-stone-950 font-semibold shadow-lg shadow-gold-900/50',
    secondaryBtn: 'bg-stone-800 text-gold-300 hover:bg-stone-700 border border-gold-500/30',
    badgeBg: 'bg-gold-950/70 border border-gold-500/30',
    badgeText: 'text-gold-300',

    showFloralDecor: false,
    ornamentColor: 'text-gold-400',

    musicBtnBg: 'bg-stone-900/90 text-gold-400 shadow-gold-500/20',
    musicBtnBorder: 'border-gold-400',
    musicBtnIcon: 'text-gold-400',

    coverOverlay: 'bg-stone-950/75',
    coverGreetingBox: 'bg-stone-900/85 backdrop-blur-md border border-gold-500/40 text-stone-100 shadow-2xl',
    coverButton: 'bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-stone-950 font-medium ring-2 ring-gold-300/30',
  },

  'royal-vintage': {
    id: 'royal-vintage',
    name: 'Royal Vintage Burgundy',
    pageBg: 'bg-[#f4efe8]',
    containerBg: 'bg-[#faf6f0]',
    containerBorder: 'border-[#7b1828]/25',
    bodyText: 'text-[#442b2d]',
    mutedText: 'text-[#7d5659]',
    accentText: 'text-[#8b1e2f]',
    subtleBg: 'bg-[#ece4d9]',
    cardBg: 'bg-[#fdfaf5]',
    cardBorder: 'border-[#7b1828]/20',

    headingFont: 'font-serif',
    titleColor: 'text-[#611320]',
    sectionSubtitleColor: 'text-[#8b1e2f]',
    dividerColor: 'bg-[#8b1e2f]',

    primaryBtn: 'bg-gradient-to-r from-[#6e1322] to-[#8b1e2f] hover:from-[#580d19] hover:to-[#731624] text-[#faede7] font-serif tracking-wide shadow-md shadow-[#6e1322]/30',
    secondaryBtn: 'bg-[#ebdcd3] text-[#5c1621] hover:bg-[#decbc0] border border-[#a84453]/40',
    badgeBg: 'bg-[#f0dfd8] border border-[#8b1e2f]/30',
    badgeText: 'text-[#6e1322]',

    showFloralDecor: false,
    ornamentColor: 'text-[#8b1e2f]',

    musicBtnBg: 'bg-[#6e1322]/95 text-[#f5e9e2] shadow-[#6e1322]/40',
    musicBtnBorder: 'border-[#cda183]',
    musicBtnIcon: 'text-[#fceee6]',

    coverOverlay: 'bg-gradient-to-b from-[#3a0810]/85 via-[#540c17]/75 to-[#1f0307]/95',
    coverGreetingBox: 'bg-[#f8f3eb]/95 backdrop-blur-md border-2 border-[#b88e63] text-[#42171d] shadow-2xl rounded-2xl',
    coverButton: 'bg-gradient-to-r from-[#e7d8c4] to-[#f5ecdf] hover:from-[#d8c3aa] hover:to-[#ebdcc9] text-[#5a111c] font-serif font-bold tracking-wider ring-2 ring-[#9e754a]/40 shadow-lg',
  },

  'batik-modern': {
    id: 'batik-modern',
    name: 'Batik Modern',
    pageBg: 'bg-[#1a140d]',
    containerBg: 'bg-[#251d14]',
    containerBorder: 'border-[#c49a46]/20',
    bodyText: 'text-[#e8d5c6]',
    mutedText: 'text-[#a88866]',
    accentText: 'text-[#d4a853]',
    subtleBg: 'bg-[#3d2e1f]',
    cardBg: 'bg-[#1f2621]',
    cardBorder: 'border-[#c49a46]/30',

    headingFont: 'font-serif',
    titleColor: 'text-[#f5e9e2]',
    sectionSubtitleColor: 'text-[#d4a853]',
    dividerColor: 'bg-[#d4a853]',

    primaryBtn: 'bg-[#d4a853] text-[#1a140d] hover:bg-[#c59845] shadow-lg shadow-[#d4a853]/25',
    secondaryBtn: 'bg-[#1f2621] text-[#d4a853] hover:bg-[#3d2e1f] border border-[#c49a46]/40',
    badgeBg: 'bg-[#3d2e1f] border border-[#c49a46]/30',
    badgeText: 'text-[#d4a853]',

    showFloralDecor: false,
    ornamentColor: 'text-[#c49a46]',

    musicBtnBg: 'bg-[#1f2621]/90 text-[#d4a853] shadow-[#d4a853]/30',
    musicBtnBorder: 'border-[#c49a46]',
    musicBtnIcon: 'text-[#d4a853]',

    coverOverlay: 'bg-[#1a140d]/80',
    coverGreetingBox: 'bg-[#251d14]/95 backdrop-blur-md border border-[#c49a46] text-[#e8d5c6] shadow-2xl rounded-2xl',
    coverButton: 'bg-[#d4a853] text-[#1a140d] hover:bg-[#c59845] font-serif font-bold tracking-wider ring-2 ring-[#9b7d3e]/40 shadow-lg',
  },

  'tropical-garden': {
    id: 'tropical-garden',
    name: 'Tropical Garden',
    pageBg: 'bg-[#0f2027]',
    containerBg: 'bg-[#1b323c]',
    containerBorder: 'border-[#e9c46a]/25',
    bodyText: 'text-[#d8f3ff]',
    mutedText: 'text-[#a5d6e7]',
    accentText: 'text-[#e9c46a]',
    subtleBg: 'bg-[#2a4b5c]',
    cardBg: 'bg-[#162d3a]',
    cardBorder: 'border-[#e9c46a]/30',

    headingFont: 'font-sans',
    titleColor: 'text-[#e9c46a]',
    sectionSubtitleColor: 'text-[#a5d6e7]',
    dividerColor: 'bg-[#e9c46a]',

    primaryBtn: 'bg-[#e9c46a] text-[#0f2027] hover:bg-[#d4af38] shadow-lg shadow-[#e9c46a]/25',
    secondaryBtn: 'bg-[#162d3a] text-[#e9c46a] hover:bg-[#2a4b5c] border border-[#e9c46a]/40',
    badgeBg: 'bg-[#2a4b5c] border border-[#e9c46a]/30',
    badgeText: 'text-[#e9c46a]',

    showFloralDecor: true,
    ornamentColor: 'text-[#26de81]',

    musicBtnBg: 'bg-[#162d3a]/90 text-[#e9c46a] shadow-[#e9c46a]/30',
    musicBtnBorder: 'border-[#e9c46a]',
    musicBtnIcon: 'text-[#e9c46a]',

    coverOverlay: 'bg-[#0f2027]/80',
    coverGreetingBox: 'bg-[#1b323c]/95 backdrop-blur-md border border-[#e9c46a] text-[#d8f3ff] shadow-2xl rounded-2xl',
    coverButton: 'bg-[#e9c46a] text-[#0f2027] hover:bg-[#d4af38] font-sans font-bold tracking-wider ring-2 ring-[#a5b1c2]/40 shadow-lg',
  },

  'art-deco': {
    id: 'art-deco',
    name: 'Art Deco Glamour',
    pageBg: 'bg-[#0a0a0a]',
    containerBg: 'bg-[#141414]',
    containerBorder: 'border-[#b0c4de]/20',
    bodyText: 'text-[#e0e7f0]',
    mutedText: 'text-[#849cb3]',
    accentText: 'text-[#b0c4de]',
    subtleBg: 'bg-[#0f0f0f]',
    cardBg: 'bg-[#1a1a1a]',
    cardBorder: 'border-[#b0c4de]/20',

    headingFont: 'font-serif',
    titleColor: 'text-[#b0c4de]',
    sectionSubtitleColor: 'text-[#849cb3]',
    dividerColor: 'bg-[#b0c4de]',

    primaryBtn: 'bg-[#b0c4de] text-[#0a0a0a] hover:#a3b7d0 shadow-lg shadow-[#b0c4de]/30',
    secondaryBtn: 'bg-[#1a1a1a] text-[#b0c4de] hover:#2a3a52 border border-[#b0c4de]/40',
    badgeBg: 'bg-[#2a3a52] border border-[#b0c4de]/30',
    badgeText: 'text-[#b0c4de]',

    showFloralDecor: false,
    ornamentColor: 'text-[#f39c12]',

    musicBtnBg: 'bg-[#1a1a1a]/90 text-[#b0c4de] shadow-[#b0c4de]/30',
    musicBtnBorder: 'border-[#b0c4de]',
    musicBtnIcon: 'text-[#f39c12]',

    coverOverlay: 'bg-[#0a0a0a]/85',
    coverGreetingBox: 'bg-[#141414]/95 backdrop-blur-md border border-[#b0c4de] text-[#e0e7f0] shadow-2xl rounded-0',
    coverButton: 'bg-[#b0c4de] text-[#0a0a0a] hover:#a3b7d0 font-serif font-bold tracking-wide ring-2 ring-[#647db9]/40 shadow-lg',
  },
  'pastel-lavender': {
    id: 'pastel-lavender',
    name: 'Pastel Lavender',
    pageBg: 'bg-[#f8f5fc]',
    containerBg: 'bg-[#fdfbfe]',
    containerBorder: 'border-[#d8c4eb]/50',
    bodyText: 'text-[#3b2d4a]',
    mutedText: 'text-[#7c6990]',
    accentText: 'text-[#8b5cf6]',
    subtleBg: 'bg-[#f3edf9]',
    cardBg: 'bg-white',
    cardBorder: 'border-[#e4d4f4]',

    headingFont: 'font-serif',
    titleColor: 'text-[#4c1d95]',
    sectionSubtitleColor: 'text-[#7c3aed]',
    dividerColor: 'bg-[#c4b5fd]',

    primaryBtn: 'bg-[#7c3aed] text-white hover:bg-[#6d28d9] shadow-lg shadow-[#7c3aed]/25',
    secondaryBtn: 'bg-[#f3edf9] text-[#5b21b6] hover:bg-[#ede9fe] border border-[#ddd6fe]',
    badgeBg: 'bg-[#ede9fe] border border-[#c4b5fd]',
    badgeText: 'text-[#5b21b6]',

    showFloralDecor: true,
    ornamentColor: 'text-[#a78bfa]',

    musicBtnBg: 'bg-white/95 text-[#6d28d9] shadow-[#7c3aed]/20',
    musicBtnBorder: 'border-[#c4b5fd]',
    musicBtnIcon: 'text-[#7c3aed]',

    coverOverlay: 'bg-[#2e1065]/50',
    coverGreetingBox: 'bg-white/90 backdrop-blur-md border border-[#ddd6fe] text-[#3b2d4a] shadow-2xl',
    coverButton: 'bg-[#7c3aed] text-white hover:bg-[#6d28d9] font-serif font-semibold tracking-wide ring-2 ring-[#c4b5fd]/50 shadow-lg',
  },
  'rustic-wood': {
    id: 'rustic-wood',
    name: 'Rustic Wood',
    pageBg: 'bg-[#f4efe6]',
    containerBg: 'bg-[#faf7f2]',
    containerBorder: 'border-[#c2a886]/40',
    bodyText: 'text-[#3e2f23]',
    mutedText: 'text-[#7a6350]',
    accentText: 'text-[#9a5b32]',
    subtleBg: 'bg-[#ede4d7]',
    cardBg: 'bg-[#fffdf9]',
    cardBorder: 'border-[#d6c2a8]',

    headingFont: 'font-serif',
    titleColor: 'text-[#4a3222]',
    sectionSubtitleColor: 'text-[#9a5b32]',
    dividerColor: 'bg-[#b08d6a]',

    primaryBtn: 'bg-[#7c4728] text-[#faf7f2] hover:bg-[#63381f] shadow-lg shadow-[#7c4728]/25',
    secondaryBtn: 'bg-[#ede4d7] text-[#5c3620] hover:bg-[#e2d5c3] border border-[#c2a886]',
    badgeBg: 'bg-[#ede4d7] border border-[#c2a886]',
    badgeText: 'text-[#6b3e24]',

    showFloralDecor: true,
    ornamentColor: 'text-[#9a5b32]',

    musicBtnBg: 'bg-[#faf7f2]/95 text-[#7c4728] shadow-[#7c4728]/20',
    musicBtnBorder: 'border-[#c2a886]',
    musicBtnIcon: 'text-[#9a5b32]',

    coverOverlay: 'bg-[#2c1c11]/60',
    coverGreetingBox: 'bg-[#faf7f2]/92 backdrop-blur-md border border-[#c2a886] text-[#3e2f23] shadow-2xl',
    coverButton: 'bg-[#7c4728] text-[#faf7f2] hover:bg-[#63381f] font-serif font-semibold tracking-wide ring-2 ring-[#c2a886]/50 shadow-lg',
  },
  'ocean-breeze': {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    pageBg: 'bg-[#f0f7fa]',
    containerBg: 'bg-[#f8fcfe]',
    containerBorder: 'border-[#93c5fd]/40',
    bodyText: 'text-[#1e3a5f]',
    mutedText: 'text-[#5b7c99]',
    accentText: 'text-[#0284c7]',
    subtleBg: 'bg-[#e0f2fe]',
    cardBg: 'bg-white',
    cardBorder: 'border-[#bae6fd]',

    headingFont: 'font-serif',
    titleColor: 'text-[#0c4a6e]',
    sectionSubtitleColor: 'text-[#0284c7]',
    dividerColor: 'bg-[#38bdf8]',

    primaryBtn: 'bg-[#0369a1] text-white hover:bg-[#075985] shadow-lg shadow-[#0369a1]/25',
    secondaryBtn: 'bg-[#e0f2fe] text-[#0c4a6e] hover:bg-[#bae6fd] border border-[#7dd3fc]',
    badgeBg: 'bg-[#e0f2fe] border border-[#7dd3fc]',
    badgeText: 'text-[#0369a1]',

    showFloralDecor: false,
    ornamentColor: 'text-[#0284c7]',

    musicBtnBg: 'bg-white/95 text-[#0369a1] shadow-[#0369a1]/20',
    musicBtnBorder: 'border-[#7dd3fc]',
    musicBtnIcon: 'text-[#0284c7]',

    coverOverlay: 'bg-[#0c4a6e]/55',
    coverGreetingBox: 'bg-white/90 backdrop-blur-md border border-[#bae6fd] text-[#1e3a5f] shadow-2xl',
    coverButton: 'bg-[#0369a1] text-white hover:bg-[#075985] font-serif font-semibold tracking-wide ring-2 ring-[#7dd3fc]/50 shadow-lg',
  },
  'cherry-blossom': {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    pageBg: 'bg-[#fff5f7]',
    containerBg: 'bg-[#fffafb]',
    containerBorder: 'border-[#fbcfe8]/60',
    bodyText: 'text-[#4a2033]',
    mutedText: 'text-[#9d5c76]',
    accentText: 'text-[#db2777]',
    subtleBg: 'bg-[#fce7f3]',
    cardBg: 'bg-white',
    cardBorder: 'border-[#fbcfe8]',

    headingFont: 'font-serif',
    titleColor: 'text-[#831843]',
    sectionSubtitleColor: 'text-[#db2777]',
    dividerColor: 'bg-[#f472b6]',

    primaryBtn: 'bg-[#db2777] text-white hover:bg-[#be185d] shadow-lg shadow-[#db2777]/25',
    secondaryBtn: 'bg-[#fce7f3] text-[#9d174d] hover:bg-[#fbcfe8] border border-[#f9a8d4]',
    badgeBg: 'bg-[#fce7f3] border border-[#f9a8d4]',
    badgeText: 'text-[#9d174d]',

    showFloralDecor: true,
    ornamentColor: 'text-[#f472b6]',

    musicBtnBg: 'bg-white/95 text-[#be185d] shadow-[#db2777]/20',
    musicBtnBorder: 'border-[#f9a8d4]',
    musicBtnIcon: 'text-[#db2777]',

    coverOverlay: 'bg-[#500724]/50',
    coverGreetingBox: 'bg-white/90 backdrop-blur-md border border-[#fbcfe8] text-[#4a2033] shadow-2xl',
    coverButton: 'bg-[#db2777] text-white hover:bg-[#be185d] font-serif font-semibold tracking-wide ring-2 ring-[#f9a8d4]/50 shadow-lg',
  },
  'emerald-royal': {
    id: 'emerald-royal',
    name: 'Emerald Royal',
    pageBg: 'bg-[#062419]',
    containerBg: 'bg-[#0a3324]',
    containerBorder: 'border-[#d4af37]/30',
    bodyText: 'text-[#ecfdf5]',
    mutedText: 'text-[#6ee7b7]',
    accentText: 'text-[#fbbf24]',
    subtleBg: 'bg-[#064e3b]',
    cardBg: 'bg-[#083d2b]',
    cardBorder: 'border-[#d4af37]/30',

    headingFont: 'font-serif',
    titleColor: 'text-[#fde68a]',
    sectionSubtitleColor: 'text-[#34d399]',
    dividerColor: 'bg-[#d4af37]',

    primaryBtn: 'bg-[#d4af37] text-[#062419] hover:bg-[#eab308] shadow-lg shadow-[#d4af37]/30',
    secondaryBtn: 'bg-[#064e3b] text-[#fde68a] hover:bg-[#047857] border border-[#d4af37]/40',
    badgeBg: 'bg-[#064e3b] border border-[#d4af37]/40',
    badgeText: 'text-[#fde68a]',

    showFloralDecor: true,
    ornamentColor: 'text-[#fbbf24]',

    musicBtnBg: 'bg-[#064e3b]/95 text-[#fde68a] shadow-[#d4af37]/30',
    musicBtnBorder: 'border-[#d4af37]',
    musicBtnIcon: 'text-[#fbbf24]',

    coverOverlay: 'bg-[#02140d]/75',
    coverGreetingBox: 'bg-[#0a3324]/92 backdrop-blur-md border border-[#d4af37]/60 text-[#ecfdf5] shadow-2xl',
    coverButton: 'bg-[#d4af37] text-[#062419] hover:bg-[#eab308] font-serif font-bold tracking-wide ring-2 ring-[#fde68a]/40 shadow-lg',
  },
};