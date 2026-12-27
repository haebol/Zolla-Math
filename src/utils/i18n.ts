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
  navVideos: string;
  navVacation: string;
  navPlay: string;
  navPlayShort: string;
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
  pwModalTitle: string;
  pwClose: string;
  pwPrompt: string;
  pwPlaceholder: string;
  pwError: string;
  pwCancel: string;
  pwConfirm: string;
  haebolMathPromoTitle: string;
  haebolMathPromoDesc: string;
  haebolMathPromoBtn: string;
  blogPdfBtn: string;
  fractionPlayTitle: string;
  fractionPlayDesc: string;
  fractionPlayBtn: string;
  fractionWorksheetBtn: string;
  unitLabels: Record<UnitId, string>;
}

export const UI_TRANSLATIONS: Record<UiLang, UiTranslations> = {
  ko: {
    brandLogoAlt: 'J-man수학 로고',
    navAriaLabel: '주 메뉴',
    navGallery: '도감',
    navVideos: '영상',
    navVacation: '방학',
    navPlay: '분수실험실',
    navPlayShort: '실험실',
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
    pwModalTitle: '해볼쌤 전용 입장',
    pwClose: '닫기',
    pwPrompt: '비밀번호를 입력하세요',
    pwPlaceholder: '비밀번호',
    pwError: '비밀번호가 일치하지 않습니다.',
    pwCancel: '취소',
    pwConfirm: '확인',
    haebolMathPromoTitle: '이 단원 연산 문제도 풀고 싶다면?',
    haebolMathPromoDesc: '선수학습부터 누적복습·오늘목표까지 해볼수학에서 무료 학습지를 바로 풀고 인쇄해 보세요.',
    haebolMathPromoBtn: '해볼수학 연산 인쇄용',
    blogPdfBtn: '개념카드 PDF (블로그)',
    fractionPlayTitle: '3-2 분수 실험실 · 한국어 브릿지 학습지',
    fractionPlayDesc: '피자·레고·수직선 실험실로 직접 조작하고, 한국어 강사·중도입국 학생 가정용 인쇄 학습지도 활용해 보세요.',
    fractionPlayBtn: '분수 실험실',
    fractionWorksheetBtn: '한국어·수학 학습지',
    unitLabels: {
      '1-1-1': '1-1 9까지의 수',
      '1-1-2': '1-1 여러 가지 모양',
      '1-1-3': '1-1 덧셈과 뺄셈',
      '1-1-4': '1-1 비교하기',
      '1-1-5': '1-1 50까지의 수',
      '1-2-1': '1-2 100까지의 수',
      '1-2-2': '1-2 덧셈과 뺄셈(1)',
      '1-2-3': '1-2 여러 가지 모양',
      '1-2-4': '1-2 덧셈과 뺄셈(2)',
      '1-2-5': '1-2 시계 보기와 규칙 찾기',
      '1-2-6': '1-2 덧셈과 뺄셈(3)',
      '2-1-1': '2-1 세 자리 수',
      '2-1-2': '2-1 여러 가지 도형',
      '2-1-3': '2-1 덧셈과 뺄셈',
      '2-1-4': '2-1 길이 재기',
      '2-1-5': '2-1 분류하기',
      '2-1-6': '2-1 곱셈',
      '2-2-1': '2-2 네 자리 수',
      '2-2-2': '2-2 곱셈구구',
      '2-2-3': '2-2 길이 재기',
      '2-2-4': '2-2 시각과 시간',
      '2-2-5': '2-2 표와 그래프',
      '2-2-6': '2-2 규칙 찾기',
      '3-1-1': '3-1 덧셈과 뺄셈',
      '3-1-2': '3-1 평면도형',
      '3-1-3': '3-1 나눗셈',
      '3-1-4': '3-1 곱셈',
      '3-1-5L': '3-1 길이',
      '3-1-5': '3-1 시간',
      '3-1-6': '3-1 분수와 소수',
      '3-2-1': '3-2 곱셈',
      '3-2-2': '3-2 나눗셈',
      '3-2-3': '3-2 원',
      '3-2-4': '3-2 분수',
      '3-2-5': '3-2 무게와 들이',
      '3-2-6': '3-2 자료와 그림그래프',
      '4-1-1': '4-1 큰 수',
      '4-1-2': '4-1 각도',
      '4-1-3': '4-1 곱셈과 나눗셈',
      '4-1-4': '4-1 평면도형의 이동',
      '4-1-5': '4-1 자료와 막대그래프',
      '4-1-6': '4-1 규칙 찾기',
      '4-2-1': '4-2 분수의 덧셈과 뺄셈',
      '4-2-2': '4-2 삼각형',
      '4-2-3': '4-2 소수의 덧셈과 뺄셈',
      '4-2-4': '4-2 사각형',
      '4-2-5': '4-2 자료와 꺾은선그래프',
      '4-2-6': '4-2 다각형',
      '5-1-1': '5-1 자연수의 혼합 계산',
      '5-1-2': '5-1 약수와 배수',
      '5-1-3': '5-1 대응 관계',
      '5-1-4': '5-1 약분과 통분',
      '5-1-5': '5-1 분수의 덧셈과 뺄셈',
      '5-1-6': '5-1 다각형의 둘레와 넓이',
      '5-2-1': '5-2 수의 범위와 어림하기',
      '5-2-2': '5-2 분수의 곱셈',
      '5-2-3': '5-2 합동과 대칭',
      '5-2-4': '5-2 소수의 곱셈',
      '5-2-5': '5-2 직육면체',
      '5-2-6': '5-2 평균과 가능성',
      '6-1-1': '6-1 분수의 나눗셈',
      '6-1-2': '6-1 각기둥과 각뿔',
      '6-1-3': '6-1 소수의 나눗셈',
      '6-1-4': '6-1 비와 비율',
      '6-1-5': '6-1 자료와 여러 가지 그래프',
      '6-1-6': '6-1 직육면체의 부피와 겉넓이',
      '6-2-1': '6-2 분수의 나눗셈',
      '6-2-2': '6-2 소수의 나눗셈',
      '6-2-3': '6-2 공간과 입체',
      '6-2-4': '6-2 비례식과 비례배분',
      '6-2-5': '6-2 원의 넓이',
      '6-2-6': '6-2 원기둥, 원뿔, 구',
    },
  },
  en: {
    brandLogoAlt: 'J-man Math Logo',
    navAriaLabel: 'Main navigation',
    navGallery: 'Collection',
    navVideos: 'Videos',
    navVacation: 'Break',
    navPlay: 'Fraction Lab',
    navPlayShort: 'Lab',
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
    pwModalTitle: 'Teacher Mode',
    pwClose: 'Close',
    pwPrompt: 'Enter password',
    pwPlaceholder: 'Password',
    pwError: 'Incorrect password.',
    pwCancel: 'Cancel',
    pwConfirm: 'Confirm',
    haebolMathPromoTitle: 'Want practice drills for this unit too?',
    haebolMathPromoDesc: 'Solve and print free cumulative & drill worksheets for this unit on Haebol Math.',
    haebolMathPromoBtn: 'Printable Haebol Math Drills',
    blogPdfBtn: 'Concept Card PDF (Blog)',
    fractionPlayTitle: '3-2 Fractions Lab & KSL Bridge Workbook',
    fractionPlayDesc: 'Manipulate pie, lego & number-line models or print the Korean-math bridge workbook for teachers & families.',
    fractionPlayBtn: 'Open Lab',
    fractionWorksheetBtn: 'KSL Bridge Workbook',
    unitLabels: {
      '1-1-1': '1-1 Numbers to 9',
      '1-1-2': '1-1 Various Shapes',
      '1-1-3': '1-1 Addition & Subtraction',
      '1-1-4': '1-1 Comparing',
      '1-1-5': '1-1 Numbers to 50',
      '1-2-1': '1-2 Numbers to 100',
      '1-2-2': '1-2 Add & Subtract (1)',
      '1-2-3': '1-2 Flat Shapes',
      '1-2-4': '1-2 Add & Subtract (2)',
      '1-2-5': '1-2 Telling Time & Patterns',
      '1-2-6': '1-2 Add & Subtract (3)',
      '2-1-1': '2-1 3-Digit Numbers',
      '2-1-2': '2-1 Various Shapes',
      '2-1-3': '2-1 Addition & Subtraction',
      '2-1-4': '2-1 Measuring Length (cm)',
      '2-1-5': '2-1 Sorting & Classifying',
      '2-1-6': '2-1 Multiplication Intro',
      '2-2-1': '2-2 4-Digit Numbers',
      '2-2-2': '2-2 Multiplication Tables',
      '2-2-3': '2-2 Measuring Length (m)',
      '2-2-4': '2-2 Time & Duration',
      '2-2-5': '2-2 Tables & Graphs',
      '2-2-6': '2-2 Finding Patterns',
      '3-1-1': '3-1 Addition & Subtraction',
      '3-1-2': '3-1 Plane Figures',
      '3-1-3': '3-1 Division',
      '3-1-4': '3-1 Multiplication',
      '3-1-5L': '3-1 Length',
      '3-1-5': '3-1 Time',
      '3-1-6': '3-1 Fractions & Decimals',
      '3-2-1': '3-2 Multiplication',
      '3-2-2': '3-2 Division',
      '3-2-3': '3-2 Circles',
      '3-2-4': '3-2 Fractions',
      '3-2-5': '3-2 Mass & Capacity',
      '3-2-6': '3-2 Data & Pictographs',
      '4-1-1': '4-1 Large Numbers',
      '4-1-2': '4-1 Angles',
      '4-1-3': '4-1 Multiplication & Division',
      '4-1-4': '4-1 Movement of Plane Figures',
      '4-1-5': '4-1 Data & Bar Graphs',
      '4-1-6': '4-1 Finding Patterns',
      '4-2-1': '4-2 Adding & Subtracting Fractions',
      '4-2-2': '4-2 Triangles',
      '4-2-3': '4-2 Adding & Subtracting Decimals',
      '4-2-4': '4-2 Quadrilaterals',
      '4-2-5': '4-2 Data & Line Graphs',
      '4-2-6': '4-2 Polygons',
      '5-1-1': '5-1 Mixed Operations',
      '5-1-2': '5-1 Divisors & Multiples',
      '5-1-3': '5-1 Correspondence',
      '5-1-4': '5-1 Reducing & Common Denominators',
      '5-1-5': '5-1 Adding & Subtracting Fractions',
      '5-1-6': '5-1 Perimeter & Area',
      '5-2-1': '5-2 Number Range & Estimation',
      '5-2-2': '5-2 Multiplying Fractions',
      '5-2-3': '5-2 Congruence & Symmetry',
      '5-2-4': '5-2 Multiplying Decimals',
      '5-2-5': '5-2 Cuboids & Cubes',
      '5-2-6': '5-2 Averages & Probability',
      '6-1-1': '6-1 Dividing Fractions (1)',
      '6-1-2': '6-1 Prisms & Pyramids',
      '6-1-3': '6-1 Dividing Decimals (1)',
      '6-1-4': '6-1 Ratios & Rates',
      '6-1-5': '6-1 Data & Various Graphs',
      '6-1-6': '6-1 Volume & Surface Area',
      '6-2-1': '6-2 Dividing Fractions',
      '6-2-2': '6-2 Dividing Decimals',
      '6-2-3': '6-2 Space & Solids',
      '6-2-4': '6-2 Proportions & Ratios',
      '6-2-5': '6-2 Area of Circles',
      '6-2-6': '6-2 Cylinders, Cones & Spheres',
    },
  },
  vi: {
    brandLogoAlt: 'Logo J-man Math',
    navAriaLabel: 'Menu chính',
    navGallery: 'Bộ sưu tập',
    navVideos: 'Video',
    navVacation: 'Ôn tập',
    navPlay: 'Thí nghiệm Phân số',
    navPlayShort: 'Lab',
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
    pwModalTitle: 'Chế độ Giáo viên',
    pwClose: 'Đóng',
    pwPrompt: 'Nhập mật khẩu',
    pwPlaceholder: 'Mật khẩu',
    pwError: 'Mật khẩu không đúng.',
    pwCancel: 'Hủy',
    pwConfirm: 'Xác nhận',
    haebolMathPromoTitle: 'Bạn muốn làm thêm bài tập tính toán cho bài này?',
    haebolMathPromoDesc: 'Luyện tập và in phiếu bài tập miễn phí theo từng bài trên Haebol Math.',
    haebolMathPromoBtn: 'In bài tập Haebol Math',
    blogPdfBtn: 'PDF Thẻ khái niệm (Blog)',
    fractionPlayTitle: 'Phòng thí nghiệm & Phiếu Phân số 3-2',
    fractionPlayDesc: 'Thực hành với bánh pizza, trục số và in phiếu học tập song ngữ cho giáo viên và gia đình.',
    fractionPlayBtn: 'Mở Thí nghiệm',
    fractionWorksheetBtn: 'Phiếu học tập',
    unitLabels: {
      '1-1-1': '1-1 Các số đến 9',
      '1-1-2': '1-1 Các hình khối',
      '1-1-3': '1-1 Phép cộng & Phép trừ',
      '1-1-4': '1-1 So sánh',
      '1-1-5': '1-1 Các số đến 50',
      '1-2-1': '1-2 Các số đến 100',
      '1-2-2': '1-2 Cộng và Trừ (1)',
      '1-2-3': '1-2 Các hình phẳng',
      '1-2-4': '1-2 Cộng và Trừ (2)',
      '1-2-5': '1-2 Xem đồng hồ & Quy luật',
      '1-2-6': '1-2 Cộng và Trừ (3)',
      '2-1-1': '2-1 Số có ba chữ số',
      '2-1-2': '2-1 Các hình học',
      '2-1-3': '2-1 Phép cộng & Phép trừ',
      '2-1-4': '2-1 Đo độ dài (cm)',
      '2-1-5': '2-1 Phân loại',
      '2-1-6': '2-1 Phép nhân',
      '2-2-1': '2-2 Số có bốn chữ số',
      '2-2-2': '2-2 Bảng cửu chương',
      '2-2-3': '2-2 Đo độ dài (m)',
      '2-2-4': '2-2 Giờ và Thời gian',
      '2-2-5': '2-2 Bảng và Biểu đồ',
      '2-2-6': '2-2 Tìm quy luật',
      '3-1-1': '3-1 Phép cộng và Phép trừ',
      '3-1-2': '3-1 Hình phẳng',
      '3-1-3': '3-1 Phép chia',
      '3-1-4': '3-1 Phép nhân',
      '3-1-5L': '3-1 Độ dài',
      '3-1-5': '3-1 Thời gian',
      '3-1-6': '3-1 Phân số & Số thập phân',
      '3-2-1': '3-2 Phép nhân',
      '3-2-2': '3-2 Phép chia',
      '3-2-3': '3-2 Hình tròn',
      '3-2-4': '3-2 Phân số',
      '3-2-5': '3-2 Khối lượng & Dung tích',
      '3-2-6': '3-2 Dữ liệu & Biểu đồ tranh',
      '4-1-1': '4-1 Số lớn',
      '4-1-2': '4-1 Góc',
      '4-1-3': '4-1 Phép nhân & Phép chia',
      '4-1-4': '4-1 Dịch chuyển hình phẳng',
      '4-1-5': '4-1 Dữ liệu & Biểu đồ cột',
      '4-1-6': '4-1 Tìm quy luật',
      '4-2-1': '4-2 Cộng & Trừ phân số',
      '4-2-2': '4-2 Hình tam giác',
      '4-2-3': '4-2 Cộng & Trừ số thập phân',
      '4-2-4': '4-2 Hình tứ giác',
      '4-2-5': '4-2 Dữ liệu & Biểu đồ đường',
      '4-2-6': '4-2 Đa giác',
      '5-1-1': '5-1 Phép tính hỗn hợp',
      '5-1-2': '5-1 Ước & Bội',
      '5-1-3': '5-1 Quan hệ tương ứng',
      '5-1-4': '5-1 Rút gọn & Quy đồng',
      '5-1-5': '5-1 Cộng & Trừ phân số (khác mẫu)',
      '5-1-6': '5-1 Chu vi & Diện tích đa giác',
      '5-2-1': '5-2 Khoảng số & Ước lượng',
      '5-2-2': '5-2 Nhân phân số',
      '5-2-3': '5-2 Bằng nhau & Đối xứng',
      '5-2-4': '5-2 Nhân số thập phân',
      '5-2-5': '5-2 Hình hộp chữ nhật',
      '5-2-6': '5-2 Trung bình cộng & Khả năng',
      '6-1-1': '6-1 Chia phân số (1)',
      '6-1-2': '6-1 Hình lăng trụ & Hình chóp',
      '6-1-3': '6-1 Chia số thập phân (1)',
      '6-1-4': '6-1 Tỉ số & Phần trăm',
      '6-1-5': '6-1 Dữ liệu & Các loại biểu đồ',
      '6-1-6': '6-1 Thể tích & Diện tích toàn phần',
      '6-2-1': '6-2 Chia phân số',
      '6-2-2': '6-2 Chia số thập phân',
      '6-2-3': '6-2 Không gian & Hình khối',
      '6-2-4': '6-2 Tỉ lệ thức & Chia theo tỉ lệ',
      '6-2-5': '6-2 Diện tích hình tròn',
      '6-2-6': '6-2 Hình trụ, Hình nón & Hình cầu',
    },
  },
  bn: {
    brandLogoAlt: 'জোলাম্যান ম্যাথ লোগো',
    navAriaLabel: 'প্রধান মেনু',
    navGallery: 'সংগ্রহ',
    navVideos: 'ভিডিও',
    navVacation: 'ছুটি',
    navPlay: 'ভগ্নাংশ ল্যাব',
    navPlayShort: 'ল্যাব',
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
    pwModalTitle: 'শিক্ষক মোড',
    pwClose: 'বন্ধ করুন',
    pwPrompt: 'পাসওয়ার্ড লিখুন',
    pwPlaceholder: 'পাসওয়ার্ড',
    pwError: 'পাসওয়ার্ড সঠিক নয়।',
    pwCancel: 'বাতিল',
    pwConfirm: 'নিশ্চিত করুন',
    haebolMathPromoTitle: 'এই অধ্যায়ের অঙ্ক অনুশীলন করতে চান?',
    haebolMathPromoDesc: 'Haebol Math-এ এই অধ্যায়ের ফ্রি ওয়ার্কশিট সমাধান ও প্রিন্ট করুন।',
    haebolMathPromoBtn: 'Haebol Math অনুশীলনী প্রিন্ট',
    blogPdfBtn: 'কনসেপ্ট কার্ড PDF (ব্লগ)',
    fractionPlayTitle: '৩-২ ভগ্নাংশ ল্যাব ও কোরিয়ান-গণিত ওয়ার্কবুক',
    fractionPlayDesc: 'পিজ্জা ও সংখ্যারেখা ল্যাব ব্যবহার করুন অথবা শিক্ষক ও পরিবারের জন্য প্রিন্টযোগ্য ওয়ার্কবুক খুলুন।',
    fractionPlayBtn: 'ল্যাব খুলুন',
    fractionWorksheetBtn: 'প্রিন্ট ওয়ার্কবুক',
    unitLabels: {
      '1-1-1': '1-1 ৯ পর্যন্ত সংখ্যা',
      '1-1-2': '1-1 বিভিন্ন আকৃতি',
      '1-1-3': '1-1 যোগ ও বিয়োগ',
      '1-1-4': '1-1 তুলনা করা',
      '1-1-5': '1-1 ৫০ পর্যন্ত সংখ্যা',
      '1-2-1': '1-2 ১০০ পর্যন্ত সংখ্যা',
      '1-2-2': '1-2 যোগ ও বিয়োগ (১)',
      '1-2-3': '1-2 বিভিন্ন আকৃতি (সমতল)',
      '1-2-4': '1-2 যোগ ও বিয়োগ (২)',
      '1-2-5': '1-2 ঘড়ি দেখা ও নিয়ম খোঁজা',
      '1-2-6': '1-2 যোগ ও বিয়োগ (৩)',
      '2-1-1': '2-1 তিন অঙ্কের সংখ্যা',
      '2-1-2': '2-1 বিভিন্ন জ্যামিতিক আকৃতি',
      '2-1-3': '2-1 যোগ ও বিয়োগ',
      '2-1-4': '2-1 দৈর্ঘ্য পরিমাপ (cm)',
      '2-1-5': '2-1 শ্রেণিবিন্যাস',
      '2-1-6': '2-1 গুণ (পরিচিতি)',
      '2-2-1': '2-2 চার অঙ্কের সংখ্যা',
      '2-2-2': '2-2 গুণের নামতা',
      '2-2-3': '2-2 দৈর্ঘ্য পরিমাপ (মি)',
      '2-2-4': '2-2 সময় ও কাল',
      '2-2-5': '2-2 সারণি ও লেখচিত্র',
      '2-2-6': '2-2 প্যাটার্ন খোঁজা',
      '3-1-1': '3-1 যোগ ও বিয়োগ',
      '3-1-2': '3-1 সমতলীয় আকৃতি',
      '3-1-3': '3-1 ভাগ',
      '3-1-4': '3-1 গুণ',
      '3-1-5L': '3-1 দৈর্ঘ্য',
      '3-1-5': '3-1 সময়',
      '3-1-6': '3-1 ভগ্নাংশ ও দশমিক',
      '3-2-1': '3-2 গুণ',
      '3-2-2': '3-2 ভাগ',
      '3-2-3': '3-2 বৃত্ত',
      '3-2-4': '3-2 ভগ্নাংশ',
      '3-2-5': '3-2 ভর ও আয়তন',
      '3-2-6': '3-2 তথ্য ও চিত্রলেখ',
      '4-1-1': '4-1 বড় সংখ্যা',
      '4-1-2': '4-1 কোণ',
      '4-1-3': '4-1 গুণ ও ভাগ',
      '4-1-4': '4-1 সমতলীয় আকৃতির স্থানান্তর',
      '4-1-5': '4-1 উপাত্ত ও স্তম্ভ লেখচিত্র',
      '4-1-6': '4-1 প্যাটার্ন খোঁজা',
      '4-2-1': '4-2 ভগ্নাংশের যোগ ও বিয়োগ',
      '4-2-2': '4-2 ত্রিভুজ',
      '4-2-3': '4-2 দশমিকের যোগ ও বিয়োগ',
      '4-2-4': '4-2 চতুর্ভুজ',
      '4-2-5': '4-2 উপাত্ত ও রেখা লেখচিত্র',
      '4-2-6': '4-2 বহুভুজ',
      '5-1-1': '5-1 মিশ্র হিসাব',
      '5-1-2': '5-1 গুণনীয়ক ও গুণিতক',
      '5-1-3': '5-1 পারস্পরিক সম্পর্ক',
      '5-1-4': '5-1 লঘিষ্ঠকরণ ও সমহর',
      '5-1-5': '5-1 ভগ্নাংশের যোগ ও বিয়োগ',
      '5-1-6': '5-1 বহুভুজের পরিসীমা ও ক্ষেত্রফল',
      '5-2-1': '5-2 সংখ্যার সীমা ও অনুমান',
      '5-2-2': '5-2 ভগ্নাংশের গুণ',
      '5-2-3': '5-2 সর্বসমতা ও প্রতিসাম্য',
      '5-2-4': '5-2 দশমিকের গুণ',
      '5-2-5': '5-2 আয়তঘন ও ঘনক',
      '5-2-6': '5-2 গড় ও সম্ভাবনা',
      '6-1-1': '6-1 ভগ্নাংশের ভাগ (১)',
      '6-1-2': '6-1 প্রিজম ও পিরামিড',
      '6-1-3': '6-1 দশমিকের ভাগ (১)',
      '6-1-4': '6-1 অনুপাত ও শতকরা',
      '6-1-5': '6-1 তথ্য ও বিভিন্ন লেখচিত্র',
      '6-1-6': '6-1 আয়তন ও পৃষ্ঠতলের ক্ষেত্রফল',
      '6-2-1': '6-2 ভগ্নাংশের ভাগ',
      '6-2-2': '6-2 দশমিকের ভাগ',
      '6-2-3': '6-2 স্থান ও ঘনবস্তু',
      '6-2-4': '6-2 অনুপাত ও সমানুপাত',
      '6-2-5': '6-2 বৃত্তের ক্ষেত্রফল',
      '6-2-6': '6-2 সিলিন্ডার, শঙ্কু ও গোলক',
    },
  },
};
