export type OpenerStyle =
  | 'silk-cloth-drape'
  | 'royal-scroll-unroll'
  | 'lotus-mandala-veil'
  | 'split-plaque-doors'
  | 'palace-doors'
  | 'wax-envelope'
  | 'velvet-curtain'
  | 'floral-arch'
  | 'starlight-portal';

export type TemplateCategory = 'Royal' | 'Classic' | 'Cultural' | 'Modern';

export type LayoutVariant =
  | 'royal-sanctuary'
  | 'garden-estate'
  | 'darbar-night'
  | 'vogue-editorial'
  | 'celestial-orbit';

export type MotifPattern =
  | 'mughal-arch'
  | 'arabesque'
  | 'linen-crest'
  | 'botanical-vine'
  | 'celestial-stars'
  | 'jaipur-lotus'
  | 'editorial-frame'
  | 'coastal-wave';

export interface TemplateTheme {
  id: string;
  name: string;
  subtitle: string;
  category: TemplateCategory;
  layoutVariant: LayoutVariant;
  layoutLabel: string;
  defaultOpener: OpenerStyle;
  motif: MotifPattern;
  doorImageUrl?: string;
  backdropImageUrl?: string;
  coupleIllustrationUrl?: string;
  previewGradient: string;
  previewTextColor: string;
  bgPrimary: string;
  bgSecondary: string;
  surfaceCard: string;
  surfaceBorder: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  buttonBg: string;
  buttonText: string;
  foilColor: string;
  foilAccent: string;
  isDark: boolean;
  displayFontClass: string;
  scriptFontClass: string;
  sampleCouple: {
    partnerOne: string;
    partnerTwo: string;
    headline: string;
    blessing: string;
  };
}

export interface CeremonyEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  dressCode: string;
  description: string;
}

export type MemoryIconType = 'coffee' | 'roadtrip' | 'proposal' | 'rings';

export interface StoryMilestone {
  id: string;
  year: string;
  title: string;
  caption: string;
  imageUrl?: string;
  illustration: MemoryIconType;
}

export interface InvitationData {
  templateId: string;
  openerStyle: OpenerStyle;
  partnerOne: string;
  partnerOneSubtitle: string;
  partnerTwo: string;
  partnerTwoSubtitle: string;
  parentsLine: string;
  blessingLine: string;
  ganeshMantra: string;
  showGaneshSanctuary: boolean;
  weddingDateISO: string;
  weddingDateDisplay: string;
  auspiciousTimeDisplay: string;
  cityDisplay: string;
  heroQuote: string;
  enableScratchCard: boolean;
  scratchPrompt: string;
  enableMusic: boolean;
  musicMode: 'ambient-harp' | 'custom-url' | 'uploaded-file';
  customMusicUrl: string;
  uploadedSongName: string;
  musicTitle: string;
  cinemaAutoPlay: boolean;
  venueName: string;
  venueAddress: string;
  useGoogleMaps: boolean;
  venueMapQuery: string;
  venueNote: string;
  ceremonies: CeremonyEvent[];
  story: StoryMilestone[];
  hostWhatsapp: string;
}
