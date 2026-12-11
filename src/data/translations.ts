export type InviteLanguage = 'en' | 'hi' | 'kn' | 'ar';

export interface InviteLabels {
  code: InviteLanguage;
  nativeName: string;
  rtl?: boolean;
  gettingMarried: string;
  scroll: string;
  tapToOpen: string;
  saveTheDate: string;
  auspiciousDay: string;
  capturedTogether: string;
  sweetMemories: string;
  location: string;
  weddingVenue: string;
  celebrations: string;
  eventsSchedule: string;
  openMaps: string;
  saveCalendar: string;
  concierge: string;
  blessingsFooter: string;
  days: string;
  hours: string;
  mins: string;
  secs: string;
  lightDiya: string;
  diyaLit: string;
}

export const INVITE_TRANSLATIONS: Record<InviteLanguage, InviteLabels> = {
  en: {
    code: 'en',
    nativeName: 'English',
    gettingMarried: "We're getting married",
    scroll: 'Scroll',
    tapToOpen: 'Tap to Open',
    saveTheDate: 'Save The Date',
    auspiciousDay: 'The Auspicious Day',
    capturedTogether: 'Captured Together',
    sweetMemories: 'Sweet Memories',
    location: 'Location',
    weddingVenue: 'The Wedding Venue',
    celebrations: 'Celebrations',
    eventsSchedule: 'Events & Schedule',
    openMaps: 'Open in Google Maps',
    saveCalendar: 'Save to Calendar',
    concierge: 'Family Concierge',
    blessingsFooter: 'With Love & Warm Blessings',
    days: 'Days',
    hours: 'Hours',
    mins: 'Mins',
    secs: 'Secs',
    lightDiya: 'Tap to Light Sacred Diya',
    diyaLit: 'Blessed with Light',
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    gettingMarried: 'हम विवाह के बंधन में बंध रहे हैं',
    scroll: 'नीचे स्क्रॉल करें',
    tapToOpen: 'खोलने के लिए टैप करें',
    saveTheDate: 'शुभ तिथि',
    auspiciousDay: 'शुभ विवाह दिवस',
    capturedTogether: 'मधुर यादें',
    sweetMemories: 'हमारी खूबसूरत यादें',
    location: 'विवाह स्थल',
    weddingVenue: 'शुभ विवाह स्थान',
    celebrations: 'मंगल उत्सव',
    eventsSchedule: 'मांगलिक कार्यक्रम',
    openMaps: 'गूगल मैप्स में देखें',
    saveCalendar: 'कैलेंडर में सहेजें',
    concierge: 'परिवार संपर्क',
    blessingsFooter: 'स्नेह और मंगल आशीर्वाद सहित',
    days: 'दिन',
    hours: 'घंटे',
    mins: 'मिनट',
    secs: 'सेकंड',
    lightDiya: 'मंगल दीप प्रज्वलित करें',
    diyaLit: 'दीप प्रज्वलित हुआ',
  },
  kn: {
    code: 'kn',
    nativeName: 'ಕನ್ನಡ',
    gettingMarried: 'ನಮ್ಮ ಶುಭ ವಿವಾಹ ಮಹೋತ್ಸವ',
    scroll: 'ಕೆಳಗೆ ನೋಡಿ',
    tapToOpen: 'ತೆರೆಯಲು ಒತ್ತಿರಿ',
    saveTheDate: 'ಶುಭ ದಿನಾಂಕ',
    auspiciousDay: 'ಶುಭ ಮುಹೂರ್ತ',
    capturedTogether: 'ಮಧುರ ಕ್ಷಣಗಳು',
    sweetMemories: 'ಸಿಹಿ ನೆನಪುಗಳು',
    location: 'ಸ್ಥಳ',
    weddingVenue: 'ವಿವಾಹ ಮಂಟಪ',
    celebrations: 'ಸಂಭ್ರಮ',
    eventsSchedule: 'ವಿವಾಹ ಕಾರ್ಯಕ್ರಮಗಳು',
    openMaps: 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡಿ',
    saveCalendar: 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ',
    concierge: 'ಕುಟುಂಬ ಸಂಪರ್ಕ',
    blessingsFooter: 'ಪ್ರೀತಿ ಮತ್ತು ಶುಭ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ',
    days: 'ದಿನಗಳು',
    hours: 'ಗಂಟೆ',
    mins: 'ನಿಮಿಷ',
    secs: 'ಸೆಕೆಂಡ್',
    lightDiya: 'ಮಂಗಳ ದೀಪ ಬೆಳಗಿಸಿ',
    diyaLit: 'ದೀಪ ಬೆಳಗಿತು',
  },
  ar: {
    code: 'ar',
    nativeName: 'العربية',
    rtl: true,
    gettingMarried: 'نتشرف بدعوتكم لحفل زفافنا',
    scroll: 'مرر للأسفل',
    tapToOpen: 'اضغط للفتح',
    saveTheDate: 'احفظ التاريخ',
    auspiciousDay: 'اليوم السعيد',
    capturedTogether: 'لحظاتنا الجميلة',
    sweetMemories: 'أجمل الذكريات',
    location: 'الموقع',
    weddingVenue: 'قاعة الاحتفال',
    celebrations: 'الاحتفالات',
    eventsSchedule: 'برنامج الحفل',
    openMaps: 'افتح في خرائط جوجل',
    saveCalendar: 'أضف إلى التقويم',
    concierge: 'تواصل مع العائلة',
    blessingsFooter: 'مع خالص المحبة والدعوات',
    days: 'أيام',
    hours: 'ساعات',
    mins: 'دقائق',
    secs: 'ثواني',
    lightDiya: 'أضئ شعلة البركة',
    diyaLit: 'تمت الإضاءة بالبركة',
  },
};
