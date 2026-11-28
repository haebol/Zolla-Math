import { UnitId } from '../types/card';

export type UiLang = 'ko' | 'en' | 'vi' | 'bn';

export const SUPPORTED_LANGS: readonly {
  code: UiLang;
  label: string;
  shortCode: string;
}[] = [
  { code: 'ko', label: '한국어', shortCode: 'KO' },
  { code: 'en', label: 'English', shortCode: 'EN' },
  { code: 'vi', label: 'Tiếng Việt', shortCode: 'VI' },
  { code: 'bn', label: 'বাংলা', shortCode: 'BN' },
];

export const LANG_STORAGE_KEY = 'haebol_lang';
export const LANG_COOKIE_NAME = 'haebol_lang';

export function normalizeLang(raw: string | null | undefined): UiLang | null {
  if (!raw) return null;
  const base = raw.trim().toLowerCase().split(/[-_]/)[0];
  if (base === 'ko' || base === 'en' || base === 'vi' || base === 'bn') {
    return base;
  }
  return null;
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      try {
        return decodeURIComponent(trimmed.slice(prefix.length));
      } catch {
        return trimmed.slice(prefix.length);
      }
    }
  }
  return null;
}

export function detectInitialLang(): UiLang {
  if (typeof window === 'undefined') return 'ko';

  // 1. URL ?lang=
  try {
    const urlLang = normalizeLang(
      new URLSearchParams(window.location.search).get('lang')
    );
    if (urlLang) return urlLang;
  } catch {
    // Ignore URL parsing errors
  }

  // 2. haebol_lang cookie
  try {
    const cookieLang = normalizeLang(readCookie(LANG_COOKIE_NAME));
    if (cookieLang) return cookieLang;
  } catch {
    // Ignore cookie errors
  }

  // 3. localStorage
  try {
    const storedLang = normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
    if (storedLang) return storedLang;
  } catch {
    // Ignore storage errors
  }

  // 4. Browser language
  try {
    const browserLangs =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const candidate of browserLangs) {
      const normalized = normalizeLang(candidate);
      if (normalized) return normalized;
    }
  } catch {
    // Ignore navigator errors
  }

  return 'ko';
}

export function persistLang(lang: UiLang): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    try {
      document.cookie = `${LANG_COOKIE_NAME}=${lang}; domain=.haebol.com; path=/; max-age=31536000; SameSite=Lax`;
      const host = window.location.hostname;
      if (host !== 'haebol.com' && !host.endsWith('.haebol.com')) {
        document.cookie = `${LANG_COOKIE_NAME}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // Ignore cookie errors
    }
  }
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore localStorage errors
  }
}

export interface UiTranslations {
  brandLogoAlt: string;
  navAriaLabel: string;
  navGallery: string;
  navFavorites: string;
  navTeacher: string;
  printBtn: string;
  langMenuAriaLabel: string;
  familyMenuLabel: string;
  familyHomeLabel: string;
  gradeAll: string;
  gradeLabel: (g: '1' | '2' | '3' | '4' | '5' | '6') => string;
  gradeShortLabel: (g: '1' | '2' | '3' | '4' | '5' | '6') => string;
  domainMenuBtn: string;
  domainMenuAriaLabel: string;
  domains: Record<'calc' | 'measure' | 'shape' | 'other', string>;
  deckAll: (n: number) => string;
  deckBasic: (n: number) => string;
  deckSkill: (n: number) => string;
  deckSpecial: (n: number) => string;
  colGroupAria: string;
  colLabel: (mode: 'auto' | 2 | 3 | 4) => string;
  unitNavGroupAria: string;
  prevUnitAria: string;
  nextUnitAria: string;
  prevUnitTitle: (label: string) => string;
  nextUnitTitle: (label: string) => string;
  deleteCustomCard: string;
  footerTagline: string;
  zoomClose: string;
  zoomModalAria: (title: string) => string;
  prevCardAria: string;
  nextCardAria: string;
  bgmMuteAria: string;
  bgmUnmuteAria: string;
  favoritesTitle: string;
  favoriteAddAria: string;
  favoriteRemoveAria: string;
  favoritesEmptyTitle: string;
  favoritesEmptyDesc: string;
  backToGallery: string;
  pwModalTitle: string;
  pwClose: string;
  pwPrompt: string;
  pwPlaceholder: string;
  pwError: string;
  pwCancel: string;
  pwConfirm: string;
  conceptOnePageBtn: string;
  conceptOnePageDesc: string;
  conceptOnePagePrint: string;
  haebolMathPromoTitle: string;
  haebolMathPromoDesc: string;
  haebolMathPromoBtn: string;
  unitLabels: Record<UnitId, string>;
}

export const UI_TRANSLATIONS: Record<UiLang, UiTranslations> = {
  ko: {
    brandLogoAlt: 'J-man수학 로고',
    navAriaLabel: '주 메뉴',
    navGallery: '도감',
    navFavorites: '찜',
    navTeacher: '해볼쌤전용',
    printBtn: '인쇄',
    langMenuAriaLabel: '언어 선택',
    familyMenuLabel: 'HAEBOL 패밀리 앱',
    familyHomeLabel: '홈',
    gradeAll: '전체',
    gradeLabel: (g) => `${g}학년`,
    gradeShortLabel: (g) => `${g}학년`,
    domainMenuBtn: '계통',
    domainMenuAriaLabel: '계통 선택',
    domains: {
      calc: '연산',
      measure: '측정',
      shape: '도형',
      other: '기타',
    },
    deckAll: (n) => `전체 ${n}`,
    deckBasic: (n) => `기본 ${n}`,
    deckSkill: (n) => `필살 ${n}`,
    deckSpecial: (n) => `스페셜 ${n}`,
    colGroupAria: '열 보기 선택',
    colLabel: (mode) =>
      mode === 'auto' ? '1열' : mode === 2 ? '2열' : mode === 3 ? '3열' : '4열',
    unitNavGroupAria: '이전·다음 단원 이동',
    prevUnitAria: '이전 단원',
    nextUnitAria: '다음 단원',
    prevUnitTitle: (label) => `이전 단원: ${label}`,
    nextUnitTitle: (label) => `다음 단원: ${label}`,
    deleteCustomCard: '손글씨 포카 삭제',
    footerTagline: '수학포카, 어디까지 모아 봤니',
    zoomClose: '확대 닫기',
    zoomModalAria: (title) => `${title} 확대 보기`,
    prevCardAria: '이전 카드',
    nextCardAria: '다음 카드',
    bgmMuteAria: '배경음 끄기',
    bgmUnmuteAria: '배경음 켜기',
    favoritesTitle: '찜한 포카',
    favoriteAddAria: '찜하기',
    favoriteRemoveAria: '찜 해제',
    favoritesEmptyTitle: '아직 찜한 포카가 없어요',
    favoritesEmptyDesc: '카드 오른쪽 위 하트를 눌러 나만의 수학 포카를 모아 보세요.',
    backToGallery: '도감으로 돌아가기',
    pwModalTitle: '해볼쌤 전용 입장',
    pwClose: '닫기',
    pwPrompt: '비밀번호를 입력하세요',
    pwPlaceholder: '비밀번호',
    pwError: '비밀번호가 일치하지 않습니다.',
    pwCancel: '취소',
    pwConfirm: '확인',
    conceptOnePageBtn: '개념 1장',
    conceptOnePageDesc: '단원 핵심 포카 6장을 A4 1장에 모았어요 (선생님이 없어도 혼자 읽고 이해!)',
    conceptOnePagePrint: 'A4 1장 인쇄',
    haebolMathPromoTitle: '이 단원 연산 문제도 풀고 싶다면?',
    haebolMathPromoDesc: '선수학습부터 누적복습·오늘목표까지 해볼수학에서 무료 학습지를 바로 풀고 인쇄해 보세요.',
    haebolMathPromoBtn: '해볼수학 문제 풀러가기',
    unitLabels: {
      '1-2-3': '1-2 덧셈과 뺄셈(1)',
      '1-2-4': '1-2 시계 보기',
      '1-2-6': '1-2 덧셈과 뺄셈(3)',
      '2-2-1': '2-2 네 자리 수',
      '2-2-2': '2-2 곱셈구구',
      '2-2-4': '2-2 시각과 시간',
      '3-1-5L': '3-1 길이',
      '3-1-5': '3-1 시간',
      '3-1-6': '3-1 분수와 소수',
      '3-2-1': '3-2 곱셈',
      '3-2-2': '3-2 나눗셈',
      '3-2-3': '3-2 원',
      '3-2-4': '3-2 분수',
      '3-2-5': '3-2 들이와 무게',
      '4-2-1': '4-2 분수의 덧셈과 뺄셈',
      '4-2-3': '4-2 소수의 덧셈과 뺄셈',
      '5-1-6': '5-1 다각형의 둘레와 넓이',
      '5-2-1': '5-2 수의 범위와 어림하기',
      '5-2-2': '5-2 분수의 곱셈',
      '5-2-4': '5-2 소수의 곱셈',
      '6-2-1': '6-2 분수의 나눗셈',
      '6-2-2': '6-2 소수의 나눗셈',
      '6-2-4': '6-2 비례식과 비례배분',
    },
  },
  en: {
    brandLogoAlt: 'J-man Math Logo',
    navAriaLabel: 'Main navigation',
    navGallery: 'Collection',
    navFavorites: 'Favorites',
    navTeacher: 'Teacher',
    printBtn: 'Print',
    langMenuAriaLabel: 'Select language',
    familyMenuLabel: 'HAEBOL Family Apps',
    familyHomeLabel: 'Home',
    gradeAll: 'All',
    gradeLabel: (g) => `Grade ${g}`,
    gradeShortLabel: (g) => {
      const ordinals: Record<'1' | '2' | '3' | '4' | '5' | '6', string> = {
        '1': '1st',
        '2': '2nd',
        '3': '3rd',
        '4': '4th',
        '5': '5th',
        '6': '6th',
      };
      return ordinals[g];
    },
    domainMenuBtn: 'Topic',
    domainMenuAriaLabel: 'Select topic',
    domains: {
      calc: 'Arithmetic',
      measure: 'Measurement',
      shape: 'Geometry',
      other: 'Other',
    },
    deckAll: (n) => `All ${n}`,
    deckBasic: (n) => `Basic ${n}`,
    deckSkill: (n) => `Core ${n}`,
    deckSpecial: (n) => `Special ${n}`,
    colGroupAria: 'Column layout',
    colLabel: (mode) =>
      mode === 'auto' ? '1 Col' : mode === 2 ? '2 Col' : mode === 3 ? '3 Col' : '4 Col',
    unitNavGroupAria: 'Previous and next unit',
    prevUnitAria: 'Previous unit',
    nextUnitAria: 'Next unit',
    prevUnitTitle: (label) => `Previous: ${label}`,
    nextUnitTitle: (label) => `Next: ${label}`,
    deleteCustomCard: 'Delete custom card',
    footerTagline: 'Math Photocards — How many have you collected?',
    zoomClose: 'Close zoom',
    zoomModalAria: (title) => `Zoom view: ${title}`,
    prevCardAria: 'Previous card',
    nextCardAria: 'Next card',
    bgmMuteAria: 'Mute background music',
    bgmUnmuteAria: 'Play background music',
    favoritesTitle: 'Favorites',
    favoriteAddAria: 'Add to favorites',
    favoriteRemoveAria: 'Remove from favorites',
    favoritesEmptyTitle: 'No favorite cards yet',
    favoritesEmptyDesc: 'Tap the heart at the top-right of any card to save it here.',
    backToGallery: 'Back to Collection',
    pwModalTitle: 'Teacher Mode',
    pwClose: 'Close',
    pwPrompt: 'Enter password',
    pwPlaceholder: 'Password',
    pwError: 'Incorrect password.',
    pwCancel: 'Cancel',
    pwConfirm: 'Confirm',
    conceptOnePageBtn: '1-Page Sheet',
    conceptOnePageDesc: '6 core concept photocards gathered onto 1 A4 sheet for self-study',
    conceptOnePagePrint: 'Print A4 Sheet',
    haebolMathPromoTitle: 'Want practice drills for this unit too?',
    haebolMathPromoDesc: 'Solve and print free cumulative & drill worksheets for this unit on Haebol Math.',
    haebolMathPromoBtn: 'Practice on Haebol Math',
    unitLabels: {
      '1-2-3': '1-2 Add & Subtract (1)',
      '1-2-4': '1-2 Telling Time',
      '1-2-6': '1-2 Add & Subtract (3)',
      '2-2-1': '2-2 4-Digit Numbers',
      '2-2-2': '2-2 Multiplication Tables',
      '2-2-4': '2-2 Time & Duration',
      '3-1-5L': '3-1 Length',
      '3-1-5': '3-1 Time',
      '3-1-6': '3-1 Fractions & Decimals',
      '3-2-1': '3-2 Multiplication',
      '3-2-2': '3-2 Division',
      '3-2-3': '3-2 Circles',
      '3-2-4': '3-2 Fractions',
      '3-2-5': '3-2 Capacity & Mass',
      '4-2-1': '4-2 Adding & Subtracting Fractions',
      '4-2-3': '4-2 Adding & Subtracting Decimals',
      '5-1-6': '5-1 Perimeter & Area',
      '5-2-1': '5-2 Number Range & Estimation',
      '5-2-2': '5-2 Multiplying Fractions',
      '5-2-4': '5-2 Multiplying Decimals',
      '6-2-1': '6-2 Dividing Fractions',
      '6-2-2': '6-2 Dividing Decimals',
      '6-2-4': '6-2 Proportions & Ratios',
    },
  },
  vi: {
    brandLogoAlt: 'Logo J-man Math',
    navAriaLabel: 'Menu chính',
    navGallery: 'Bộ sưu tập',
    navFavorites: 'Yêu thích',
    navTeacher: 'Giáo viên',
    printBtn: 'In',
    langMenuAriaLabel: 'Chọn ngôn ngữ',
    familyMenuLabel: 'Ứng dụng HAEBOL',
    familyHomeLabel: 'Trang chủ',
    gradeAll: 'Tất cả',
    gradeLabel: (g) => `Lớp ${g}`,
    gradeShortLabel: (g) => `Lớp ${g}`,
    domainMenuBtn: 'Chủ đề',
    domainMenuAriaLabel: 'Chọn chủ đề',
    domains: {
      calc: 'Số học',
      measure: 'Đo lường',
      shape: 'Hình học',
      other: 'Khác',
    },
    deckAll: (n) => `Tất cả ${n}`,
    deckBasic: (n) => `Cơ bản ${n}`,
    deckSkill: (n) => `Tuyệt chiêu ${n}`,
    deckSpecial: (n) => `Đặc biệt ${n}`,
    colGroupAria: 'Chọn số cột',
    colLabel: (mode) =>
      mode === 'auto' ? '1 cột' : mode === 2 ? '2 cột' : mode === 3 ? '3 cột' : '4 cột',
    unitNavGroupAria: 'Chuyển bài trước và sau',
    prevUnitAria: 'Bài trước',
    nextUnitAria: 'Bài tiếp theo',
    prevUnitTitle: (label) => `Bài trước: ${label}`,
    nextUnitTitle: (label) => `Bài tiếp theo: ${label}`,
    deleteCustomCard: 'Xóa thẻ viết tay',
    footerTagline: 'Thẻ học Toán — Bạn đã sưu tầm được bao nhiêu rồi?',
    zoomClose: 'Đóng phóng to',
    zoomModalAria: (title) => `Xem phóng to: ${title}`,
    prevCardAria: 'Thẻ trước',
    nextCardAria: 'Thẻ tiếp theo',
    bgmMuteAria: 'Tắt nhạc nền',
    bgmUnmuteAria: 'Bật nhạc nền',
    favoritesTitle: 'Thẻ yêu thích',
    favoriteAddAria: 'Thêm vào yêu thích',
    favoriteRemoveAria: 'Bỏ yêu thích',
    favoritesEmptyTitle: 'Chưa có thẻ yêu thích nào',
    favoritesEmptyDesc: 'Nhấn vào biểu tượng trái tim ở góc trên bên phải thẻ để lưu lại.',
    backToGallery: 'Quay lại Bộ sưu tập',
    pwModalTitle: 'Chế độ Giáo viên',
    pwClose: 'Đóng',
    pwPrompt: 'Nhập mật khẩu',
    pwPlaceholder: 'Mật khẩu',
    pwError: 'Mật khẩu không đúng.',
    pwCancel: 'Hủy',
    pwConfirm: 'Xác nhận',
    conceptOnePageBtn: 'Tóm tắt 1 trang',
    conceptOnePageDesc: '6 thẻ khái niệm cốt lõi trên 1 trang A4 giúp tự học dễ dàng',
    conceptOnePagePrint: 'In 1 trang A4',
    haebolMathPromoTitle: 'Bạn muốn làm thêm bài tập tính toán cho bài này?',
    haebolMathPromoDesc: 'Luyện tập và in phiếu bài tập miễn phí theo từng bài trên Haebol Math.',
    haebolMathPromoBtn: 'Đi tới Haebol Math',
    unitLabels: {
      '1-2-3': '1-2 Cộng và Trừ (1)',
      '1-2-4': '1-2 Xem đồng hồ',
      '1-2-6': '1-2 Cộng và Trừ (3)',
      '2-2-1': '2-2 Số có bốn chữ số',
      '2-2-2': '2-2 Bảng cửu chương',
      '2-2-4': '2-2 Giờ và Thời gian',
      '3-1-5L': '3-1 Độ dài',
      '3-1-5': '3-1 Thời gian',
      '3-1-6': '3-1 Phân số & Số thập phân',
      '3-2-1': '3-2 Phép nhân',
      '3-2-2': '3-2 Phép chia',
      '3-2-3': '3-2 Hình tròn',
      '3-2-4': '3-2 Phân số',
      '3-2-5': '3-2 Dung tích & Khối lượng',
      '4-2-1': '4-2 Cộng & Trừ phân số',
      '4-2-3': '4-2 Cộng & Trừ số thập phân',
      '5-1-6': '5-1 Chu vi & Diện tích đa giác',
      '5-2-1': '5-2 Khoảng số & Ước lượng',
      '5-2-2': '5-2 Nhân phân số',
      '5-2-4': '5-2 Nhân số thập phân',
      '6-2-1': '6-2 Chia phân số',
      '6-2-2': '6-2 Chia số thập phân',
      '6-2-4': '6-2 Tỉ lệ thức & Chia theo tỉ lệ',
    },
  },
  bn: {
    brandLogoAlt: 'জোলাম্যান ম্যাথ লোগো',
    navAriaLabel: 'প্রধান মেনু',
    navGallery: 'সংগ্রহ',
    navFavorites: 'পছন্দ',
    navTeacher: 'শিক্ষক',
    printBtn: 'প্রিন্ট',
    langMenuAriaLabel: 'ভাষা নির্বাচন',
    familyMenuLabel: 'HAEBOL পরিবার অ্যাপ',
    familyHomeLabel: 'হোম',
    gradeAll: 'সব',
    gradeLabel: (g) => {
      const ordinals: Record<'1' | '2' | '3' | '4' | '5' | '6', string> = {
        '1': '১ম শ্রেণি',
        '2': '২য় শ্রেণি',
        '3': '৩য় শ্রেণি',
        '4': '৪র্থ শ্রেণি',
        '5': '৫ম শ্রেণি',
        '6': '৬ষ্ঠ শ্রেণি',
      };
      return ordinals[g];
    },
    gradeShortLabel: (g) => {
      const ordinals: Record<'1' | '2' | '3' | '4' | '5' | '6', string> = {
        '1': '১ম',
        '2': '২য়',
        '3': '৩য়',
        '4': '৪র্থ',
        '5': '৫ম',
        '6': '৬ষ্ঠ',
      };
      return ordinals[g];
    },
    domainMenuBtn: 'বিষয়',
    domainMenuAriaLabel: 'বিষয় নির্বাচন',
    domains: {
      calc: 'পাটিগণিত',
      measure: 'পরিমাপ',
      shape: 'জ্যামিতি',
      other: 'অন্যান্য',
    },
    deckAll: (n) => `সব ${n}`,
    deckBasic: (n) => `মৌলিক ${n}`,
    deckSkill: (n) => `মূল কৌশল ${n}`,
    deckSpecial: (n) => `বিশেষ ${n}`,
    colGroupAria: 'কলাম বিন্যাস',
    colLabel: (mode) =>
      mode === 'auto'
        ? '১ কলাম'
        : mode === 2
        ? '২ কলাম'
        : mode === 3
        ? '৩ কলাম'
        : '৪ কলাম',
    unitNavGroupAria: 'আগের ও পরের অধ্যায়',
    prevUnitAria: 'আগের অধ্যায়',
    nextUnitAria: 'পরের অধ্যায়',
    prevUnitTitle: (label) => `আগের অধ্যায়: ${label}`,
    nextUnitTitle: (label) => `পরের অধ্যায়: ${label}`,
    deleteCustomCard: 'হাতে লেখা কার্ড মুছুন',
    footerTagline: 'গণিত ফটোকার্ড — আপনি কতগুলো সংগ্রহ করেছেন?',
    zoomClose: 'জুম বন্ধ করুন',
    zoomModalAria: (title) => `বড় করে দেখুন: ${title}`,
    prevCardAria: 'আগের কার্ড',
    nextCardAria: 'পরের কার্ড',
    bgmMuteAria: 'ব্যাকগ্রাউন্ড মিউজিক বন্ধ করুন',
    bgmUnmuteAria: 'ব্যাকগ্রাউন্ড মিউজিক চালু করুন',
    favoritesTitle: 'পছন্দের কার্ড',
    favoriteAddAria: 'পছন্দে যোগ করুন',
    favoriteRemoveAria: 'পছন্দ থেকে সরান',
    favoritesEmptyTitle: 'এখনও কোনো পছন্দের কার্ড নেই',
    favoritesEmptyDesc: 'সংরক্ষণ করতে যেকোনো কার্ডের উপরের ডান কোণার হার্ট আইকনে ট্যাপ করুন।',
    backToGallery: 'সংগ্রহে ফিরে যান',
    pwModalTitle: 'শিক্ষক মোড',
    pwClose: 'বন্ধ করুন',
    pwPrompt: 'পাসওয়ার্ড লিখুন',
    pwPlaceholder: 'পাসওয়ার্ড',
    pwError: 'পাসওয়ার্ড সঠিক নয়।',
    pwCancel: 'বাতিল',
    pwConfirm: 'নিশ্চিত করুন',
    conceptOnePageBtn: '১ পৃষ্ঠার সারসংক্ষেপ',
    conceptOnePageDesc: 'নিজেই পড়ার জন্য ৬টি মূল ধারণার কার্ড ১টি A4 পৃষ্ঠায় সাজানো হয়েছে',
    conceptOnePagePrint: 'A4 ১ পৃষ্ঠা প্রিন্ট',
    haebolMathPromoTitle: 'এই অধ্যায়ের অঙ্ক অনুশীলন করতে চান?',
    haebolMathPromoDesc: 'Haebol Math-এ এই অধ্যায়ের ফ্রি ওয়ার্কশিট সমাধান ও প্রিন্ট করুন।',
    haebolMathPromoBtn: 'Haebol Math-এ যান',
    unitLabels: {
      '1-2-3': '1-2 যোগ ও বিয়োগ (১)',
      '1-2-4': '1-2 ঘড়ি দেখা',
      '1-2-6': '1-2 যোগ ও বিয়োগ (৩)',
      '2-2-1': '2-2 চার অঙ্কের সংখ্যা',
      '2-2-2': '2-2 গুণের নামতা',
      '2-2-4': '2-2 সময় ও কাল',
      '3-1-5L': '3-1 দৈর্ঘ্য',
      '3-1-5': '3-1 সময়',
      '3-1-6': '3-1 ভগ্নাংশ ও দশমিক',
      '3-2-1': '3-2 গুণ',
      '3-2-2': '3-2 ভাগ',
      '3-2-3': '3-2 বৃত্ত',
      '3-2-4': '3-2 ভগ্নাংশ',
      '3-2-5': '3-2 আয়তন ও ভর',
      '4-2-1': '4-2 ভগ্নাংশের যোগ ও বিয়োগ',
      '4-2-3': '4-2 দশমিকের যোগ ও বিয়োগ',
      '5-1-6': '5-1 বহুভুজের পরিসীমা ও ক্ষেত্রফল',
      '5-2-1': '5-2 সংখ্যার সীমা ও অনুমান',
      '5-2-2': '5-2 ভগ্নাংশের গুণ',
      '5-2-4': '5-2 দশমিকের গুণ',
      '6-2-1': '6-2 ভগ্নাংশের ভাগ',
      '6-2-2': '6-2 দশমিকের ভাগ',
      '6-2-4': '6-2 অনুপাত ও সমানুপাত',
    },
  },
};
