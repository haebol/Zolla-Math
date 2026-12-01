import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Printer,
  ImagePlus,
  Trash2,
  Lock,
  BookOpen,
  Youtube,
  X,
  KeyRound,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  LayoutGrid,
  Volume2,
  VolumeX,
  Heart,
  ExternalLink,
  Gamepad2,
  FileText,
} from 'lucide-react';
import {
  BinderSizeId,
  ConceptCard,
  PrintInkMode,
  PrintLayoutMode,
  PrintPageScope,
  UnitId,
  WorksheetDuplexMode,
} from './types/card';
import { BINDER_PRESETS, INITIAL_FRACTION_CARDS } from './data/fractionCards';
import { INITIAL_ADDSUB1_CARDS } from './data/addSub1Cards';
import { INITIAL_CLOCK1_CARDS } from './data/clock1Cards';
import { INITIAL_ADDSUB_CARDS } from './data/addSubCards';
import { INITIAL_DIV3_1_CARDS } from './data/div3_1Cards';
import { INITIAL_MUL3_1_CARDS } from './data/mul3_1Cards';
import { INITIAL_LENGTH3_CARDS } from './data/length3Cards';
import { INITIAL_TIME3_CARDS } from './data/time3Cards';
import { INITIAL_MUL3_CARDS } from './data/mul3Cards';
import { INITIAL_DIVISION_CARDS } from './data/divisionCards';
import { INITIAL_CIRCLE_CARDS } from './data/circleCards';
import { INITIAL_MEASURE_CARDS } from './data/measureCards';
import { INITIAL_BIGNUM4_CARDS } from './data/bigNum4Cards';
import { INITIAL_ANGLE4_CARDS } from './data/angle4Cards';
import { INITIAL_MULDIV4_CARDS } from './data/mulDiv4Cards';
import { INITIAL_FRACADD_CARDS } from './data/fracAddCards';
import { INITIAL_TRI4_CARDS } from './data/tri4Cards';
import { INITIAL_DECADD_CARDS } from './data/decAddCards';
import { INITIAL_QUAD4_CARDS } from './data/quad4Cards';
import { INITIAL_MIXED5_CARDS } from './data/mixed5Cards';
import { INITIAL_DIVMUL5_CARDS } from './data/divMul5Cards';
import { INITIAL_REDFRAC5_CARDS } from './data/redFrac5Cards';
import { INITIAL_FRACADD5_CARDS } from './data/fracAdd5Cards';
import { INITIAL_AREA5_CARDS } from './data/area5Cards';
import { INITIAL_FRACMUL_CARDS } from './data/fracMulCards';
import { INITIAL_SYM5_CARDS } from './data/sym5Cards';
import { INITIAL_DECMUL_CARDS } from './data/decMulCards';
import { INITIAL_CUBOID5_CARDS } from './data/cuboid5Cards';
import { INITIAL_AVG5_CARDS } from './data/avg5Cards';
import { INITIAL_RANGE_CARDS } from './data/rangeCards';
import { INITIAL_FRACDIV6_1_CARDS } from './data/fracDiv6_1Cards';
import { INITIAL_PRISM6_CARDS } from './data/prism6Cards';
import { INITIAL_FRACDIV_CARDS } from './data/fracDivCards';
import { INITIAL_DECDIV_CARDS } from './data/decDivCards';
import { INITIAL_DECDIV6_1_CARDS } from './data/decDiv6_1Cards';
import { INITIAL_RATIORATE6_CARDS } from './data/ratioRate6Cards';
import { INITIAL_VOL6_CARDS } from './data/vol6Cards';
import { INITIAL_SPACE6_CARDS } from './data/space6Cards';
import { INITIAL_RATIO_CARDS } from './data/ratioCards';
import { INITIAL_CIRCLEAREA6_CARDS } from './data/circleArea6Cards';
import { INITIAL_SOLID6_CARDS } from './data/solid6Cards';
import { INITIAL_GUGUDAN_CARDS, UNIT_METADATA } from './data/gugudanCards';
import { INITIAL_FOURDIGIT_CARDS } from './data/fourDigitCards';
import { INITIAL_CLOCK_CARDS } from './data/clockCards';
import { INITIAL_FRACDEC3_CARDS } from './data/fracDec3Cards';
import { ConceptPhotocard } from './components/ConceptPhotocard';
import {
  A4Concept6SheetCanvas,
  selectConcept6Cards,
} from './components/ConceptOnePageSheet';
import { HandwritingCardCreator } from './components/HandwritingCardCreator';
import { BlogStudioView } from './components/BlogStudioView';
import { YouTubeStudioView } from './components/YouTubeStudioView';
import { AdminStudioView } from './components/AdminStudioView';
import { FractionPlayStudio } from './components/FractionPlayStudio';
import { VacationPacket32View } from './components/VacationPacket32View';
import { UnitSummarySheetView } from './components/UnitSummarySheetView';
import { LanguageSelector } from './components/LanguageSelector';
import { HaebolFamilyMenu } from './components/HaebolFamilyMenu';
import { HaebolFamilyFooter } from './components/HaebolFamilyFooter';
import { buildHaebolMathUrl } from './utils/haebolLinks';

const FractionWorksheetView = lazy(() => import('./components/FractionWorksheetView'));
const GugudanWorksheetView = lazy(() => import('./components/GugudanWorksheetView'));
const DivisionWorksheetView = lazy(() => import('./components/DivisionWorksheetView'));
const CircleWorksheetView = lazy(() => import('./components/CircleWorksheetView'));
import {
  detectInitialLang,
  persistLang,
  UI_TRANSLATIONS,
  UiLang,
} from './utils/i18n';
import {
  setRetroBgmPaused,
  startRetroBgm,
  stopRetroBgm,
} from './utils/retroBgm';
import {
  A4LandscapeWorksheetCanvas,
  A4OriginalCardCanvas,
  A4SheetCanvas,
  buildPrintPages,
  buildWorksheetSpreads,
  PrintSheetView,
  selectCardsForSheetMode,
  SheetMode,
} from './components/PrintSheetView';

type ActiveView = 'gallery' | 'print' | 'haebol';
type TeacherSubTab =
  | 'admin_manager'
  | 'full_print'
  | 'lab_worksheet'
  | 'blog'
  | 'youtube'
  | 'handwriting';
type AdminLabTool =
  | 'hub'
  | 'fraction_lab'
  | 'fraction_worksheet'
  | 'gugudan_worksheet'
  | 'division_worksheet'
  | 'circle_worksheet'
  | 'vacation_packet_32'
  | 'summary_sheet';
type DeckFilter = 'ALL' | 'BASIC' | 'SKILL' | 'SPECIAL_BOSS';
type GradeFilter = 'ALL' | '1' | '2' | '3' | '4' | '5' | '6';
type DomainPhase = 'init' | 'measure' | 'shape' | 'all' | 'calc' | 'other';
type DomainFilter = 'ALL' | 'calc' | 'measure' | 'shape' | 'other';
type UnitDomain = 'calc' | 'measure' | 'shape' | 'other';
type GalleryColMode = 'auto' | 2 | 3 | 4;

const UNIT_DOMAIN: Record<UnitId, UnitDomain> = {
  '1-2-3': 'calc',
  '1-2-4': 'measure',
  '1-2-6': 'calc',
  '2-2-1': 'calc',
  '2-2-2': 'calc',
  '2-2-4': 'measure',
  '3-1-3': 'calc',
  '3-1-4': 'calc',
  '3-1-5L': 'measure',
  '3-1-5': 'measure',
  '3-1-6': 'calc',
  '3-2-1': 'calc',
  '3-2-2': 'calc',
  '3-2-3': 'shape',
  '3-2-4': 'calc',
  '3-2-5': 'measure',
  '4-1-1': 'calc',
  '4-1-2': 'shape',
  '4-1-3': 'calc',
  '4-2-1': 'calc',
  '4-2-2': 'shape',
  '4-2-3': 'calc',
  '4-2-4': 'shape',
  '5-1-1': 'calc',
  '5-1-2': 'calc',
  '5-1-4': 'calc',
  '5-1-5': 'calc',
  '5-1-6': 'measure',
  '5-2-1': 'calc',
  '5-2-2': 'calc',
  '5-2-3': 'shape',
  '5-2-4': 'calc',
  '5-2-5': 'shape',
  '5-2-6': 'other',
  '6-1-1': 'calc',
  '6-1-2': 'shape',
  '6-1-3': 'calc',
  '6-1-4': 'other',
  '6-1-6': 'measure',
  '6-2-1': 'calc',
  '6-2-2': 'calc',
  '6-2-3': 'shape',
  '6-2-4': 'other',
  '6-2-5': 'measure',
  '6-2-6': 'shape',
};

const DOMAIN_PHASE_CONFIG: Record<
  DomainPhase,
  { label: string; filter: DomainFilter; isActiveStyle: boolean; next: DomainPhase }
> = {
  init: { label: '연산', filter: 'ALL', isActiveStyle: false, next: 'measure' },
  measure: { label: '측정', filter: 'measure', isActiveStyle: true, next: 'shape' },
  shape: { label: '도형', filter: 'shape', isActiveStyle: true, next: 'all' },
  all: { label: '선택', filter: 'ALL', isActiveStyle: false, next: 'calc' },
  calc: { label: '연산', filter: 'calc', isActiveStyle: true, next: 'measure' },
  other: { label: '기타', filter: 'other', isActiveStyle: true, next: 'all' },
};

const GALLERY_UNIT_ORDER: UnitId[] = [
  '1-2-3',
  '1-2-4',
  '1-2-6',
  '2-2-1',
  '2-2-2',
  '2-2-4',
  '3-1-3',
  '3-1-4',
  '3-1-5L',
  '3-1-5',
  '3-1-6',
  '3-2-1',
  '3-2-2',
  '3-2-3',
  '3-2-4',
  '3-2-5',
  '4-1-1',
  '4-1-2',
  '4-1-3',
  '4-2-1',
  '4-2-2',
  '4-2-3',
  '4-2-4',
  '5-1-1',
  '5-1-2',
  '5-1-4',
  '5-1-5',
  '5-1-6',
  '5-2-1',
  '5-2-2',
  '5-2-3',
  '5-2-4',
  '5-2-5',
  '5-2-6',
  '6-1-1',
  '6-1-2',
  '6-1-3',
  '6-1-4',
  '6-1-6',
  '6-2-1',
  '6-2-2',
  '6-2-3',
  '6-2-4',
  '6-2-5',
  '6-2-6',
];

const CUSTOM_CARDS_STORAGE_KEY = 'jollaman-custom-handwriting-cards-v1';
const TEACHER_SESSION_KEY = 'haebol-teacher-unlocked';
const TEACHER_UNLOCKED_STORAGE_KEY = 'haebol-teacher-unlocked-v1';
const TEACHER_PASSWORD_STORAGE_KEY = 'haebol-teacher-password';
const ADMIN_LAST_UNIT_STORAGE_KEY = 'haebol-admin-last-unit-v1';
const ADMIN_LAST_SUBTAB_STORAGE_KEY = 'haebol-admin-last-subtab-v1';
const DEFAULT_TEACHER_PASSWORD = '1234';

// 코드 기본값 공개 설정 (추후 새 단원 해금 시 이 배열에 UnitId를 추가)
const PUBLIC_UNIT_IDS: readonly UnitId[] = ['3-2-4'];
const PUBLIC_UNIT_SET = new Set<UnitId>(PUBLIC_UNIT_IDS);
const PUBLIC_PRINT_ENABLED = false;

const DEFAULT_DECKS: Record<UnitId, ConceptCard[]> = {
  '1-2-3': INITIAL_ADDSUB1_CARDS,
  '1-2-4': INITIAL_CLOCK1_CARDS,
  '1-2-6': INITIAL_ADDSUB_CARDS,
  '2-2-1': INITIAL_FOURDIGIT_CARDS,
  '2-2-2': INITIAL_GUGUDAN_CARDS,
  '2-2-4': INITIAL_CLOCK_CARDS,
  '3-1-3': INITIAL_DIV3_1_CARDS,
  '3-1-4': INITIAL_MUL3_1_CARDS,
  '3-1-5L': INITIAL_LENGTH3_CARDS,
  '3-1-5': INITIAL_TIME3_CARDS,
  '3-1-6': INITIAL_FRACDEC3_CARDS,
  '3-2-1': INITIAL_MUL3_CARDS,
  '3-2-2': INITIAL_DIVISION_CARDS,
  '3-2-3': INITIAL_CIRCLE_CARDS,
  '3-2-4': INITIAL_FRACTION_CARDS,
  '3-2-5': INITIAL_MEASURE_CARDS,
  '4-1-1': INITIAL_BIGNUM4_CARDS,
  '4-1-2': INITIAL_ANGLE4_CARDS,
  '4-1-3': INITIAL_MULDIV4_CARDS,
  '4-2-1': INITIAL_FRACADD_CARDS,
  '4-2-2': INITIAL_TRI4_CARDS,
  '4-2-3': INITIAL_DECADD_CARDS,
  '4-2-4': INITIAL_QUAD4_CARDS,
  '5-1-1': INITIAL_MIXED5_CARDS,
  '5-1-2': INITIAL_DIVMUL5_CARDS,
  '5-1-4': INITIAL_REDFRAC5_CARDS,
  '5-1-5': INITIAL_FRACADD5_CARDS,
  '5-1-6': INITIAL_AREA5_CARDS,
  '5-2-1': INITIAL_RANGE_CARDS,
  '5-2-2': INITIAL_FRACMUL_CARDS,
  '5-2-3': INITIAL_SYM5_CARDS,
  '5-2-4': INITIAL_DECMUL_CARDS,
  '5-2-5': INITIAL_CUBOID5_CARDS,
  '5-2-6': INITIAL_AVG5_CARDS,
  '6-1-1': INITIAL_FRACDIV6_1_CARDS,
  '6-1-2': INITIAL_PRISM6_CARDS,
  '6-1-3': INITIAL_DECDIV6_1_CARDS,
  '6-1-4': INITIAL_RATIORATE6_CARDS,
  '6-1-6': INITIAL_VOL6_CARDS,
  '6-2-1': INITIAL_FRACDIV_CARDS,
  '6-2-2': INITIAL_DECDIV_CARDS,
  '6-2-3': INITIAL_SPACE6_CARDS,
  '6-2-4': INITIAL_RATIO_CARDS,
  '6-2-5': INITIAL_CIRCLEAREA6_CARDS,
  '6-2-6': INITIAL_SOLID6_CARDS,
};

const buildUnitMap = <T,>(fn: (uid: UnitId) => T): Record<UnitId, T> =>
  Object.fromEntries(GALLERY_UNIT_ORDER.map((uid) => [uid, fn(uid)])) as Record<
    UnitId,
    T
  >;

const EMPTY_CUSTOM_CARDS: Record<UnitId, ConceptCard[]> = buildUnitMap(() => []);

export default function App() {
  const [customCardsByUnit, setCustomCardsByUnit] = useState<Record<UnitId, ConceptCard[]>>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_CARDS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<UnitId, ConceptCard[]>>;
        return buildUnitMap((uid) =>
          Array.isArray(parsed[uid]) ? parsed[uid]! : []
        );
      }
    } catch {
      // Fallback to empty custom cards
    }
    return EMPTY_CUSTOM_CARDS;
  });

  const unitOrder = GALLERY_UNIT_ORDER;

  const decks = useMemo<Record<UnitId, ConceptCard[]>>(
    () =>
      buildUnitMap((uid) => [...DEFAULT_DECKS[uid], ...customCardsByUnit[uid]]),
    [customCardsByUnit]
  );

  const [uiLang, setUiLang] = useState<UiLang>(() => detectInitialLang());
  const t = UI_TRANSLATIONS[uiLang];

  const handleChangeLang = (nextLang: UiLang) => {
    setUiLang(nextLang);
    persistLang(nextLang);
  };

  useEffect(() => {
    document.documentElement.lang = uiLang;
  }, [uiLang]);

  const initialDeepLinkUnit = useMemo<UnitId>(() => {
    const fallback = PUBLIC_UNIT_IDS[0] ?? ('3-2-4' as UnitId);
    if (typeof window === 'undefined') return fallback;
    try {
      const params = new URLSearchParams(window.location.search);
      const rawUnit = params.get('unit')?.trim() ?? '';
      const rawGrade = params.get('grade')?.trim() ?? '';
      if (rawUnit && PUBLIC_UNIT_SET.has(rawUnit as UnitId)) {
        return rawUnit as UnitId;
      }
      if (rawGrade && rawUnit) {
        const combined = `${rawGrade}-${rawUnit}` as UnitId;
        if (PUBLIC_UNIT_SET.has(combined)) {
          return combined;
        }
      }
      return fallback;
    } catch {
      return fallback;
    }
  }, []);

  const [activeView, setActiveView] = useState<ActiveView>('gallery');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>(
    () => UNIT_METADATA[initialDeepLinkUnit].grade
  );
  const [domainPhase, setDomainPhase] = useState<DomainPhase>('init');
  const [showDomainMenu, setShowDomainMenu] = useState<boolean>(false);
  const domainMenuRef = useRef<HTMLDivElement>(null);
  const [activeUnit, setActiveUnit] = useState<UnitId>(initialDeepLinkUnit);
  const [adminUnit, setAdminUnit] = useState<UnitId>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_LAST_UNIT_STORAGE_KEY) as UnitId | null;
      if (saved && GALLERY_UNIT_ORDER.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage error
    }
    return initialDeepLinkUnit;
  });
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('ALL');
  const [galleryColMode, setGalleryColMode] = useState<GalleryColMode>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 4 : 2
  );
  const hasManualColModeRef = useRef<boolean>(false);
  const [zoomedCard, setZoomedCard] = useState<ConceptCard | null>(null);
  const [concept6IdsByUnit, setConcept6IdsByUnit] = useState<
    Partial<Record<UnitId, string[]>>
  >(() => {
    try {
      const saved = localStorage.getItem('haebol-concept6-ids-v1');
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const clean: Partial<Record<UnitId, string[]>> = {};
          for (const [k, v] of Object.entries(parsed)) {
            if (Array.isArray(v)) {
              clean[k as UnitId] = v.filter((id): id is string => typeof id === 'string');
            }
          }
          return clean;
        }
      }
    } catch {
      // Ignore storage error
    }
    return {};
  });
  const [favoriteCardIds, setFavoriteCardIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('haebol-math-favorites-v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return Array.from(
            new Set(parsed.filter((item): item is string => typeof item === 'string'))
          );
        }
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
  const [isBgmMuted, setIsBgmMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('haebol-card-bgm-muted-v1') === '1';
    } catch {
      return false;
    }
  });
  const [zoomTipMode, setZoomTipMode] = useState<'easy' | 'detail'>('easy');
  const zoomTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>(() =>
    typeof window === 'undefined'
      ? { w: 1024, h: 768 }
      : { w: window.innerWidth, h: window.innerHeight }
  );

  // 세션 스토리지(브라우저 탭/창이 켜져 있는 동안만 유지, 브라우저 종료 시 자동 잠김)
  const [isTeacherUnlocked, setIsTeacherUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(TEACHER_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [teacherPassword, setTeacherPassword] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(TEACHER_PASSWORD_STORAGE_KEY);
      return saved && saved.length > 0 ? saved : DEFAULT_TEACHER_PASSWORD;
    } catch {
      return DEFAULT_TEACHER_PASSWORD;
    }
  });
  const [teacherSubTab, setTeacherSubTab] = useState<TeacherSubTab>(() => {
    try {
      const saved = sessionStorage.getItem(ADMIN_LAST_SUBTAB_STORAGE_KEY);
      if (
        saved === 'admin_manager' ||
        saved === 'full_print' ||
        saved === 'lab_worksheet' ||
        saved === 'blog' ||
        saved === 'youtube' ||
        saved === 'handwriting'
      ) {
        return saved;
      }
    } catch {
      // Ignore storage error
    }
    return 'admin_manager';
  });
  const [adminLabTool, setAdminLabTool] = useState<AdminLabTool>('hub');
  const [showPasswordModal, setShowPasswordModal] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [showChangePwModal, setShowChangePwModal] = useState<boolean>(false);
  const [curPwInput, setCurPwInput] = useState<string>('');
  const [newPwInput, setNewPwInput] = useState<string>('');
  const [confirmPwInput, setConfirmPwInput] = useState<string>('');
  const [changePwError, setChangePwError] = useState<string>('');
  const [changePwToast, setChangePwToast] = useState<string>('');
  const lastTitleTapRef = useRef<number>(0);
  const titleClickTimerRef = useRef<number | null>(null);
  const lastBrandTapRef = useRef<number>(0);
  const logoClickTimerRef = useRef<number | null>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  // Print configuration
  const [binderSize, setBinderSize] = useState<BinderSizeId>('daiso_55x85');
  const [sheetMode, setSheetMode] = useState<SheetMode>('all_pages');
  const [repeatCardId, setRepeatCardId] = useState<string>(
    INITIAL_FRACTION_CARDS[1]?.id ?? 'frac-01'
  );
  const [showCropMarks, setShowCropMarks] = useState<boolean>(true);
  const [showCornerGuide, setShowCornerGuide] = useState<boolean>(false);
  const [inkMode, setInkMode] = useState<PrintInkMode>('full');
  const [tightCut, setTightCut] = useState<boolean>(false);
  const [printLayoutMode, setPrintLayoutMode] = useState<PrintLayoutMode>('photocard_3x3');
  const [worksheetDuplexMode, setWorksheetDuplexMode] = useState<WorksheetDuplexMode>('single');
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);
  const [printPageScope, setPrintPageScope] = useState<PrintPageScope>('current');

  useEffect(() => {
    if (showPasswordModal) {
      setTimeout(() => passwordInputRef.current?.focus(), 20);
    }
  }, [showPasswordModal]);

  useEffect(() => {
    return () => {
      stopRetroBgm();
      if (titleClickTimerRef.current !== null) {
        window.clearTimeout(titleClickTimerRef.current);
      }
      if (logoClickTimerRef.current !== null) {
        window.clearTimeout(logoClickTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!zoomedCard) {
      stopRetroBgm();
      return;
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopRetroBgm();
      } else if (!isBgmMuted) {
        setRetroBgmPaused(false);
        startRetroBgm();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [zoomedCard, isBgmMuted]);

  useEffect(() => {
    if (!showDomainMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (domainMenuRef.current && !domainMenuRef.current.contains(e.target as Node)) {
        setShowDomainMenu(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowDomainMenu(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showDomainMenu]);

  useEffect(() => {
    try {
      localStorage.removeItem('jollaman-admin-locked-units-v1');
      localStorage.removeItem('jollaman-admin-locked-cards-v1');
    } catch {
      // Ignore storage error
    }

    let lastW = window.innerWidth;
    let lastH = window.innerHeight;

    const updateViewportSize = (force = false) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (!force && w === lastW && w < 640 && Math.abs(h - lastH) < 90) {
        return;
      }
      lastW = w;
      lastH = h;
      setViewportSize({ w, h });
      if (!hasManualColModeRef.current) {
        setGalleryColMode(w >= 768 ? 4 : 2);
      }
    };

    const handleResize = () => updateViewportSize(false);
    const handleOrientation = () => updateViewportSize(true);
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientation);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, []);

  const galleryCardWidth = useMemo(() => {
    const { w, h } = viewportSize;
    if (galleryColMode === 4) {
      if (w >= 1024) {
        const pad = 48;
        const gap = 60;
        const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 4);
        return Math.min(268, maxW);
      }
      if (w >= 768) {
        const pad = 48;
        const gap = 36;
        const maxW = Math.floor((w - pad - gap) / 4);
        return Math.max(148, Math.min(268, maxW));
      }
      const pad = w < 640 ? 24 : 48;
      const gap = w < 640 ? 8 : 20;
      const maxW = Math.floor((w - pad - gap) / 2);
      return Math.max(130, maxW);
    }
    if (galleryColMode === 2) {
      const pad = w < 640 ? 24 : 48;
      const gap = w < 640 ? 8 : 20;
      const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 2);
      return w < 640 ? Math.max(130, maxW) : Math.min(268, maxW);
    }
    if (galleryColMode === 3) {
      const pad = w < 640 ? 24 : 48;
      const gap = w < 640 ? 12 : 40;
      const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 3);
      return w < 640 ? Math.max(96, maxW) : Math.min(268, maxW);
    }
    if (w >= 640) return 290;
    const availH = Math.max(360, h - 104);
    const maxWByHeight = (availH * 275) / 425;
    return Math.round(Math.max(220, Math.min(340, w - 28, maxWByHeight)));
  }, [viewportSize, galleryColMode]);

  const zoomedCardWidth = useMemo(() => {
    const { w, h } = viewportSize;
    const availH = Math.max(330, h - 136);
    const maxWByHeight = (availH * 275) / 425;
    return Math.round(Math.max(240, Math.min(340, w - 40, maxWByHeight)));
  }, [viewportSize]);

  const openTeacherAccess = () => {
    let unlocked = isTeacherUnlocked;
    if (!unlocked) {
      try {
        unlocked = sessionStorage.getItem(TEACHER_SESSION_KEY) === '1';
      } catch {
        unlocked = false;
      }
    }
    if (unlocked) {
      if (!isTeacherUnlocked) setIsTeacherUnlocked(true);
      setActiveView('haebol');
      return;
    }
    setShowPasswordModal((prev) => {
      if (!prev) {
        setPasswordInput('');
        setPasswordError('');
      }
      return true;
    });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === teacherPassword) {
      setIsTeacherUnlocked(true);
      try {
        sessionStorage.setItem(TEACHER_SESSION_KEY, '1');
      } catch {
        // Ignore storage error
      }
      setShowPasswordModal(false);
      setPasswordInput('');
      setPasswordError('');
      setActiveView('haebol');
    } else {
      setPasswordError(t.pwError);
      passwordInputRef.current?.select();
    }
  };

  const handleOpenChangePwModal = () => {
    setCurPwInput('');
    setNewPwInput('');
    setConfirmPwInput('');
    setChangePwError('');
    setShowChangePwModal(true);
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (curPwInput.trim() !== teacherPassword) {
      setChangePwError('현재 비밀번호가 일치하지 않습니다.');
      return;
    }
    const next = newPwInput.trim();
    if (next.length < 1) {
      setChangePwError('새 비밀번호를 입력해 주세요.');
      return;
    }
    if (next !== confirmPwInput.trim()) {
      setChangePwError('새 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    setTeacherPassword(next);
    try {
      localStorage.setItem(TEACHER_PASSWORD_STORAGE_KEY, next);
    } catch {
      // Ignore storage failure
    }
    setShowChangePwModal(false);
    setChangePwToast('비밀번호가 변경되었습니다.');
    setTimeout(() => setChangePwToast(''), 2500);
  };

  const handleLockTeacherMode = () => {
    setIsTeacherUnlocked(false);
    try {
      sessionStorage.removeItem(TEACHER_SESSION_KEY);
    } catch {
      // Ignore
    }
    setActiveView('gallery');
  };

  const cards = decks[activeUnit];
  const effectiveUnit = activeView === 'haebol' ? adminUnit : activeUnit;
  const effectiveCards = decks[effectiveUnit];

  const switchUnit = (nextUnit: UnitId) => {
    setActiveUnit(nextUnit);
    setDeckFilter('ALL');
    setCurrentPageIdx(0);
    const nextCards = decks[nextUnit];
    setRepeatCardId(nextCards[1]?.id ?? nextCards[0]?.id ?? '');
  };

  const selectTeacherSubTab = (nextSubTab: TeacherSubTab) => {
    setTeacherSubTab(nextSubTab);
    if (nextSubTab !== 'lab_worksheet') {
      setAdminLabTool('hub');
    }
    try {
      sessionStorage.setItem(ADMIN_LAST_SUBTAB_STORAGE_KEY, nextSubTab);
    } catch {
      // Ignore storage error
    }
  };

  const switchAdminUnit = (nextUnit: UnitId) => {
    setAdminUnit(nextUnit);
    setCurrentPageIdx(0);
    const nextCards = decks[nextUnit];
    setRepeatCardId(nextCards[1]?.id ?? nextCards[0]?.id ?? '');
    try {
      localStorage.setItem(ADMIN_LAST_UNIT_STORAGE_KEY, nextUnit);
    } catch {
      // Ignore storage error
    }
  };

  const persistCustomCards = (next: Record<UnitId, ConceptCard[]>): boolean => {
    try {
      localStorage.setItem(CUSTOM_CARDS_STORAGE_KEY, JSON.stringify(next));
      setCustomCardsByUnit(next);
      return true;
    } catch {
      return false;
    }
  };

  const handleAddCustomCard = (unitId: UnitId, card: ConceptCard): boolean => {
    const next: Record<UnitId, ConceptCard[]> = {
      ...customCardsByUnit,
      [unitId]: [...customCardsByUnit[unitId], card],
    };
    return persistCustomCards(next);
  };

  const handleDeleteCustomCard = (unitId: UnitId, cardId: string) => {
    const next: Record<UnitId, ConceptCard[]> = {
      ...customCardsByUnit,
      [unitId]: customCardsByUnit[unitId].filter((c) => c.id !== cardId),
    };
    persistCustomCards(next);
  };

  const handlePrint = (scope: PrintPageScope = 'all') => {
    flushSync(() => {
      setPrintPageScope(scope);
    });
    window.print();
  };

  const activeConcept6CardIds = useMemo(() => {
    const saved = concept6IdsByUnit[effectiveUnit];
    if (saved !== undefined) {
      const validIds = new Set(effectiveCards.map((c) => c.id));
      return saved.filter((id) => validIds.has(id)).slice(0, 6);
    }
    return selectConcept6Cards(effectiveCards).map((c) => c.id);
  }, [concept6IdsByUnit, effectiveUnit, effectiveCards]);

  const handleChangeConcept6CardIds = (nextIds: string[]) => {
    const cleanIds = Array.from(new Set(nextIds)).slice(0, 6);
    setConcept6IdsByUnit((prev) => {
      const next = { ...prev, [effectiveUnit]: cleanIds };
      try {
        localStorage.setItem('haebol-concept6-ids-v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const activePreset =
    BINDER_PRESETS.find((p) => p.id === binderSize) ?? BINDER_PRESETS[0];

  const isSingleOriginal = printLayoutMode === 'single_original';
  const isWorksheetMode = printLayoutMode === 'worksheet_2up';
  const isConcept6Up = printLayoutMode === 'concept_6up';

  const originalCards = selectCardsForSheetMode(
    effectiveCards,
    sheetMode === 'single_repeat' ? 'all_pages' : sheetMode,
    repeatCardId
  );
  const printPages = buildPrintPages(effectiveCards, sheetMode, repeatCardId);
  const worksheetSpreads = buildWorksheetSpreads(
    effectiveCards,
    sheetMode,
    repeatCardId,
    worksheetDuplexMode
  );

  const favoriteIdSet = useMemo(() => new Set(favoriteCardIds), [favoriteCardIds]);

  const toggleFavoriteCard = (cardId: string) => {
    setFavoriteCardIds((prev) => {
      const exists = prev.includes(cardId);
      const next = exists ? prev.filter((id) => id !== cardId) : [...prev, cardId];
      try {
        localStorage.setItem('haebol-math-favorites-v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const favoriteCardsPool = useMemo(() => {
    const result: ConceptCard[] = [];
    const seen = new Set<string>();
    for (const uid of unitOrder) {
      if (!PUBLIC_UNIT_SET.has(uid)) continue;
      for (const card of decks[uid]) {
        if (favoriteIdSet.has(card.id) && !seen.has(card.id)) {
          seen.add(card.id);
          result.push(card);
        }
      }
    }
    return result;
  }, [unitOrder, decks, favoriteIdSet]);

  const baseGalleryCards = showFavoritesOnly ? favoriteCardsPool : cards;

  const basicCount = baseGalleryCards.filter((c) => c.badgeLabel === '기본').length;
  const skillCount = baseGalleryCards.filter((c) => c.badgeLabel === '필살').length;
  const specialCount = baseGalleryCards.filter((c) =>
    ['도감', '핵심', '함정', '도전', '스페셜', '보스', '칭찬', '손필기'].includes(c.badgeLabel)
  ).length;

  const visibleCards = baseGalleryCards.filter((c) => {
    if (deckFilter === 'BASIC') return c.badgeLabel === '기본';
    if (deckFilter === 'SKILL') return c.badgeLabel === '필살';
    if (deckFilter === 'SPECIAL_BOSS') {
      return ['도감', '핵심', '함정', '도전', '스페셜', '보스', '칭찬', '손필기'].includes(
        c.badgeLabel
      );
    }
    return true;
  });

  const zoomedCardIndex = zoomedCard
    ? visibleCards.findIndex((c) => c.id === zoomedCard.id)
    : -1;
  const prevZoomCard = zoomedCardIndex > 0 ? visibleCards[zoomedCardIndex - 1] : null;
  const nextZoomCard =
    zoomedCardIndex >= 0 && zoomedCardIndex < visibleCards.length - 1
      ? visibleCards[zoomedCardIndex + 1]
      : null;

  const openZoomCard = (card: ConceptCard) => {
    setZoomedCard(card);
    setRetroBgmPaused(isBgmMuted);
    if (!isBgmMuted) {
      startRetroBgm();
    }
  };

  const closeZoomCard = () => {
    setZoomedCard(null);
    stopRetroBgm();
  };

  const toggleBgmMute = () => {
    const nextMuted = !isBgmMuted;
    setIsBgmMuted(nextMuted);
    try {
      localStorage.setItem('haebol-card-bgm-muted-v1', nextMuted ? '1' : '0');
    } catch {
      // Ignore storage error
    }
    setRetroBgmPaused(nextMuted);
    if (nextMuted) {
      stopRetroBgm();
    } else if (zoomedCard) {
      startRetroBgm();
    }
  };

  useEffect(() => {
    if (!zoomedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeZoomCard();
      } else if (e.key === 'ArrowLeft' && prevZoomCard) {
        setZoomedCard(prevZoomCard);
      } else if (e.key === 'ArrowRight' && nextZoomCard) {
        setZoomedCard(nextZoomCard);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedCard, prevZoomCard, nextZoomCard]);

  const publicGrades = useMemo(
    () => new Set(PUBLIC_UNIT_IDS.map((uid) => UNIT_METADATA[uid].grade)),
    []
  );
  const publicDomains = useMemo(
    () => new Set<UnitDomain>(PUBLIC_UNIT_IDS.map((uid) => UNIT_DOMAIN[uid])),
    []
  );

  const currentDomainConfig = DOMAIN_PHASE_CONFIG[domainPhase];
  const activeDomainFilter = currentDomainConfig.filter;

  const handleReturnToLearnerView = () => {
    if (!PUBLIC_UNIT_SET.has(activeUnit)) {
      const firstOpen =
        unitOrder.find((uid) => PUBLIC_UNIT_SET.has(uid)) ?? PUBLIC_UNIT_IDS[0];
      if (firstOpen) {
        switchUnit(firstOpen);
        if (gradeFilter !== 'ALL' && UNIT_METADATA[firstOpen].grade !== gradeFilter) {
          setGradeFilter(UNIT_METADATA[firstOpen].grade);
        }
        if (activeDomainFilter !== 'ALL' && UNIT_DOMAIN[firstOpen] !== activeDomainFilter) {
          setDomainPhase('init');
        }
      }
    }
    setShowChangePwModal(false);
    setActiveView('gallery');
  };

  useEffect(() => {
    if (activeView === 'haebol') return;
    if (!PUBLIC_PRINT_ENABLED && activeView === 'print') {
      setActiveView('gallery');
    }
    if (PUBLIC_UNIT_SET.has(activeUnit)) return;
    const sameGradeOpen =
      gradeFilter !== 'ALL'
        ? unitOrder.find(
            (uid) =>
              PUBLIC_UNIT_SET.has(uid) && UNIT_METADATA[uid].grade === gradeFilter
          )
        : undefined;
    const firstOpen =
      sameGradeOpen ?? unitOrder.find((uid) => PUBLIC_UNIT_SET.has(uid));
    if (firstOpen) {
      setActiveUnit(firstOpen);
      setDeckFilter('ALL');
      setCurrentPageIdx(0);
      if (gradeFilter !== 'ALL' && UNIT_METADATA[firstOpen].grade !== gradeFilter) {
        setGradeFilter(UNIT_METADATA[firstOpen].grade);
      }
    }
  }, [activeView, activeUnit, unitOrder, gradeFilter]);

  const getFilteredUnits = (grade: GradeFilter, domain: DomainFilter) =>
    unitOrder.filter(
      (uid) =>
        PUBLIC_UNIT_SET.has(uid) &&
        (grade === 'ALL' || UNIT_METADATA[uid].grade === grade) &&
        (domain === 'ALL' || UNIT_DOMAIN[uid] === domain)
    );

  const filteredGalleryUnits = getFilteredUnits(gradeFilter, activeDomainFilter);

  const publishedUnitOrder = unitOrder.filter((uid) => PUBLIC_UNIT_SET.has(uid));
  const activePublishedIndex = publishedUnitOrder.indexOf(activeUnit);
  const prevUnitId =
    activePublishedIndex > 0 ? publishedUnitOrder[activePublishedIndex - 1] : null;
  const nextUnitId =
    activePublishedIndex >= 0 && activePublishedIndex < publishedUnitOrder.length - 1
      ? publishedUnitOrder[activePublishedIndex + 1]
      : null;

  const applyDomainPhase = (nextPhase: DomainPhase) => {
    const nextFilter = DOMAIN_PHASE_CONFIG[nextPhase].filter;
    if (nextFilter !== 'ALL' && !publicDomains.has(nextFilter)) return;
    setDomainPhase(nextPhase);
    let nextGrade = gradeFilter;
    let matching = getFilteredUnits(nextGrade, nextFilter);
    if (matching.length === 0 && nextGrade !== 'ALL') {
      nextGrade = 'ALL';
      setGradeFilter('ALL');
      matching = getFilteredUnits('ALL', nextFilter);
    }
    const firstUnlocked = matching.find((uid) => PUBLIC_UNIT_SET.has(uid));
    if (
      (!PUBLIC_UNIT_SET.has(activeUnit) || !matching.includes(activeUnit)) &&
      firstUnlocked
    ) {
      switchUnit(firstUnlocked);
    }
  };

  const navigateGalleryUnit = (targetUnit: UnitId) => {
    if (!PUBLIC_UNIT_SET.has(targetUnit)) return;
    if (gradeFilter !== 'ALL' && UNIT_METADATA[targetUnit].grade !== gradeFilter) {
      setGradeFilter(UNIT_METADATA[targetUnit].grade);
    }
    if (activeDomainFilter !== 'ALL' && UNIT_DOMAIN[targetUnit] !== activeDomainFilter) {
      setDomainPhase('all');
    }
    switchUnit(targetUnit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalAdminUnits = unitOrder.length;

  const safeOriginalIdx = Math.min(currentPageIdx, Math.max(0, originalCards.length - 1));
  const safePhotocardIdx = Math.min(currentPageIdx, Math.max(0, printPages.length - 1));
  const safeWorksheetIdx = Math.min(currentPageIdx, Math.max(0, worksheetSpreads.length - 1));

  const originalPrintList = (
    printPageScope === 'current' ? [originalCards[safeOriginalIdx]] : originalCards
  ).filter(Boolean);
  const photocardPrintList = (
    printPageScope === 'current' ? [printPages[safePhotocardIdx]] : printPages
  ).filter(Boolean);
  const worksheetPrintList = (
    printPageScope === 'current' ? [worksheetSpreads[safeWorksheetIdx]] : worksheetSpreads
  ).filter(Boolean);

  const topPrintActionEnabled = PUBLIC_PRINT_ENABLED;
  const isFullScreenWorksheet =
    activeView === 'haebol' &&
    isTeacherUnlocked &&
    teacherSubTab === 'lab_worksheet' &&
    (adminLabTool === 'fraction_worksheet' ||
      adminLabTool === 'gugudan_worksheet' ||
      adminLabTool === 'division_worksheet' ||
      adminLabTool === 'circle_worksheet' ||
      adminLabTool === 'vacation_packet_32' ||
      adminLabTool === 'summary_sheet');

  return (
    <div className="app-print-root min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Top Single-Row Brand + Menu Header (Learner & Print View) */}
      {!(activeView === 'haebol' && isTeacherUnlocked) && !isFullScreenWorksheet && (
        <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 h-16 flex items-center justify-between gap-1 sm:gap-4">
            <div className="inline-flex items-center gap-1 sm:gap-2 shrink-0 select-none">
              <HaebolFamilyMenu
                currentSiteId="jm"
                lang={uiLang}
                menuLabel={t.familyMenuLabel}
                homeLabel={t.familyHomeLabel}
                onItemClick={() => setShowDomainMenu(false)}
              />
              <button
                type="button"
                onClick={() => {
                  const now = Date.now();
                  if (now - lastTitleTapRef.current < 360) {
                    lastTitleTapRef.current = 0;
                    if (titleClickTimerRef.current !== null) {
                      window.clearTimeout(titleClickTimerRef.current);
                      titleClickTimerRef.current = null;
                    }
                    openTeacherAccess();
                    return;
                  }
                  lastTitleTapRef.current = now;
                  if (titleClickTimerRef.current !== null) {
                    window.clearTimeout(titleClickTimerRef.current);
                  }
                  titleClickTimerRef.current = window.setTimeout(() => {
                    titleClickTimerRef.current = null;
                    window.location.reload();
                  }, 320);
                }}
                onDoubleClick={() => {
                  lastTitleTapRef.current = 0;
                  if (titleClickTimerRef.current !== null) {
                    window.clearTimeout(titleClickTimerRef.current);
                    titleClickTimerRef.current = null;
                  }
                  openTeacherAccess();
                }}
                className="font-game text-[17px] sm:text-2xl tracking-tight text-slate-900 whitespace-nowrap cursor-pointer touch-manipulation"
              >
                J-man수학
              </button>
              <button
                type="button"
                aria-label="haebol.com"
                onClick={() => {
                  const now = Date.now();
                  if (now - lastBrandTapRef.current < 340) {
                    lastBrandTapRef.current = 0;
                    if (logoClickTimerRef.current !== null) {
                      window.clearTimeout(logoClickTimerRef.current);
                      logoClickTimerRef.current = null;
                    }
                    openTeacherAccess();
                    return;
                  }
                  lastBrandTapRef.current = now;
                  if (logoClickTimerRef.current !== null) {
                    window.clearTimeout(logoClickTimerRef.current);
                  }
                  logoClickTimerRef.current = window.setTimeout(() => {
                    logoClickTimerRef.current = null;
                    window.location.href = `https://haebol.com?lang=${encodeURIComponent(uiLang)}`;
                  }, 320);
                }}
                onDoubleClick={() => {
                  lastBrandTapRef.current = 0;
                  if (logoClickTimerRef.current !== null) {
                    window.clearTimeout(logoClickTimerRef.current);
                    logoClickTimerRef.current = null;
                  }
                  openTeacherAccess();
                }}
                className="inline-flex items-center cursor-pointer shrink-0 touch-manipulation"
              >
                <img
                  src="/assets/jollaman-logo.png"
                  alt={t.brandLogoAlt}
                  className="h-7 sm:h-9 w-auto object-contain shrink-0"
                />
              </button>
            </div>

            <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
              <nav aria-label={t.navAriaLabel} className="flex items-stretch gap-0.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowFavoritesOnly(false);
                    setDeckFilter('ALL');
                    setActiveView('gallery');
                  }}
                  className={`px-1 sm:px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    activeView === 'gallery' && !showFavoritesOnly
                      ? 'text-violet-700 border-violet-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {t.navGallery}
                </button>

                <button
                  type="button"
                  aria-label={t.navFavorites}
                  title={t.navFavorites}
                  onClick={() => {
                    setShowFavoritesOnly(true);
                    setDeckFilter('ALL');
                    setActiveView('gallery');
                  }}
                  className={`px-1 sm:px-2.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 border-b-2 inline-flex items-center justify-center cursor-pointer ${
                    activeView === 'gallery' && showFavoritesOnly
                      ? 'text-violet-700 border-violet-600'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {uiLang === 'ko' ? (
                    <span>{t.navFavorites}</span>
                  ) : (
                    <Heart
                      className={`w-4 h-4 ${
                        activeView === 'gallery' && showFavoritesOnly
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-slate-600'
                      }`}
                    />
                  )}
                </button>

              </nav>

              <span className="h-4 w-px bg-slate-200 mx-0 sm:mx-0.5 shrink-0" aria-hidden="true" />

              <button
                type="button"
                disabled={!topPrintActionEnabled}
                aria-disabled={!topPrintActionEnabled}
                onClick={
                  topPrintActionEnabled
                    ? () => {
                        if (activeView === 'print') {
                          handlePrint('current');
                        } else {
                          setPrintPageScope('current');
                          setActiveView('print');
                        }
                      }
                    : undefined
                }
                className={`px-2 sm:px-3.5 py-1.5 text-xs font-bold border-2 inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0 ${
                  !topPrintActionEnabled
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : activeView === 'print'
                    ? 'bg-violet-600 hover:bg-violet-700 text-white border-slate-900 cursor-pointer'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900 cursor-pointer'
                }`}
              >
                <span>{t.printBtn}</span>
              </button>

              <LanguageSelector
                lang={uiLang}
                onChangeLang={handleChangeLang}
                ariaLabel={t.langMenuAriaLabel}
              />
            </div>
          </div>
        </header>
      )}

      {/* Main Workspace */}
      <main
        className={`${
          isFullScreenWorksheet ? 'bg-slate-200 print:bg-white' : 'no-print pb-12 bg-white'
        } flex-1`}
      >
        {activeView === 'gallery' && (
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 pt-4">
            {/* Grade Bar + Unit Selector (hidden in Favorites view) */}
            {!showFavoritesOnly && (
              <div className="pb-4 border-b border-slate-200 space-y-3">
                <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-x-1.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-7 text-xs sm:text-sm font-bold tracking-tight md:overflow-visible">
                  {/* Mobile domain toggle (same style & leftmost position as old 전체 button) */}
                  <button
                    type="button"
                    onClick={() => {
                      const openCycle: DomainPhase[] = ['init'];
                      if (publicDomains.has('calc')) openCycle.push('calc');
                      if (publicDomains.has('measure')) openCycle.push('measure');
                      if (publicDomains.has('shape')) openCycle.push('shape');
                      if (publicDomains.has('other')) openCycle.push('other');
                      const curIdx = openCycle.indexOf(domainPhase);
                      const nextPhase = openCycle[(curIdx + 1) % openCycle.length];
                      applyDomainPhase(nextPhase);
                    }}
                    className={`md:hidden pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                      activeDomainFilter !== 'ALL'
                        ? 'text-violet-700 border-violet-600'
                        : 'text-slate-800 border-transparent hover:text-violet-700'
                    }`}
                  >
                    {activeDomainFilter === 'ALL'
                      ? t.domainMenuBtn
                      : t.domains[activeDomainFilter]}
                  </button>

                  {/* Tablet & PC (768px+) 계통 dropdown trigger (same style & leftmost position as old 전체 button) */}
                  <div ref={domainMenuRef} className="hidden md:block relative shrink-0">
                    <button
                      type="button"
                      aria-expanded={showDomainMenu}
                      aria-haspopup="menu"
                      onClick={() => setShowDomainMenu((prev) => !prev)}
                      className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                        activeDomainFilter !== 'ALL'
                          ? 'text-violet-700 border-violet-600'
                          : 'text-slate-800 border-transparent hover:text-violet-700'
                      }`}
                    >
                      {activeDomainFilter === 'ALL'
                        ? t.domainMenuBtn
                        : t.domains[activeDomainFilter]}
                    </button>
                    {showDomainMenu && (
                      <div
                        role="menu"
                        aria-label={t.domainMenuAriaLabel}
                        className="absolute left-0 top-full mt-1.5 z-40 min-w-[104px] bg-slate-100 border border-slate-300 shadow-md p-1 flex flex-col gap-0.5"
                      >
                        {(['calc', 'measure', 'shape', 'other'] as const).map((phase) => {
                          const isDomainOpen = publicDomains.has(phase);
                          const isSelected = activeDomainFilter === phase;
                          return (
                            <button
                              key={phase}
                              type="button"
                              role="menuitem"
                              disabled={!isDomainOpen}
                              aria-disabled={!isDomainOpen}
                              onClick={
                                isDomainOpen
                                  ? () => {
                                      applyDomainPhase(isSelected ? 'init' : phase);
                                      setShowDomainMenu(false);
                                    }
                                  : undefined
                              }
                              className={`w-full text-left px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                                !isDomainOpen
                                  ? 'text-slate-400 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-violet-100 text-violet-700 cursor-pointer'
                                  : 'text-slate-700 hover:bg-slate-200/80 cursor-pointer'
                              }`}
                            >
                              {t.domains[phase]}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <span className="text-slate-300 select-none shrink-0" aria-hidden="true">/</span>

                  {(['1', '2', '3', '4', '5', '6'] as const).map((g) => {
                    const isGradeOpen = publicGrades.has(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        disabled={!isGradeOpen}
                        aria-disabled={!isGradeOpen}
                        onClick={
                          isGradeOpen
                            ? () => {
                                const nextDomain = activeDomainFilter;
                                const matching = getFilteredUnits(g, nextDomain);
                                const firstOpenInGrade = matching.find((uid) =>
                                  PUBLIC_UNIT_SET.has(uid)
                                );
                                setGradeFilter(g);
                                setShowDomainMenu(false);
                                if (
                                  (!PUBLIC_UNIT_SET.has(activeUnit) ||
                                    !matching.includes(activeUnit)) &&
                                  firstOpenInGrade
                                ) {
                                  switchUnit(firstOpenInGrade);
                                }
                              }
                            : undefined
                        }
                        className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                          !isGradeOpen
                            ? 'text-slate-300 border-transparent cursor-not-allowed'
                            : gradeFilter === g
                            ? 'text-violet-700 border-violet-600 cursor-pointer'
                            : 'text-slate-800 border-transparent hover:text-violet-700 cursor-pointer'
                        }`}
                      >
                        <span className="sm:hidden">{t.gradeShortLabel(g)}</span>
                        <span className="hidden sm:inline">{t.gradeLabel(g)}</span>
                      </button>
                    );
                  })}
                </div>

                {filteredGalleryUnits.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {filteredGalleryUnits.map((uid) => {
                      const selected = activeUnit === uid;
                      return (
                        <button
                          key={uid}
                          type="button"
                          onClick={() => switchUnit(uid)}
                          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1 cursor-pointer ${
                            selected
                              ? 'bg-violet-600 text-white border-2 border-slate-900'
                              : 'bg-white text-slate-800 border-2 border-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <span>{t.unitLabels[uid]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Unit Heading + 모아보기 + Filter Strip */}
            {(showFavoritesOnly ||
              (filteredGalleryUnits.length > 0 && PUBLIC_UNIT_SET.has(activeUnit))) && (
              <>
                <div
                  className={`${
                    showFavoritesOnly ? 'pt-0' : 'pt-4'
                  } pb-3 border-b-2 border-slate-900 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5`}
                >
                  <div className="flex flex-wrap items-center justify-between md:justify-start gap-x-4 gap-y-2">
                    <div className="flex items-baseline gap-1.5 shrink-0">
                      <h1 className="font-game text-xl sm:text-2xl text-slate-900 tracking-tight">
                        {showFavoritesOnly ? t.favoritesTitle : t.unitLabels[activeUnit]}
                      </h1>
                      <span className="font-game text-base sm:text-lg text-violet-700 tabular-nums">
                        ({baseGalleryCards.length})
                      </span>
                    </div>

                    <div className="flex flex-nowrap items-center justify-between md:justify-start gap-2 sm:gap-4 text-[11px] sm:text-sm font-bold">
                      {(
                        [
                          { id: 'ALL', label: t.deckAll(baseGalleryCards.length) },
                          { id: 'BASIC', label: t.deckBasic(basicCount) },
                          { id: 'SKILL', label: t.deckSkill(skillCount) },
                          { id: 'SPECIAL_BOSS', label: t.deckSpecial(specialCount) },
                        ] as { id: DeckFilter; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setDeckFilter(tab.id)}
                          className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                            deckFilter === tab.id
                              ? 'text-violet-700 border-violet-600'
                              : 'text-slate-500 border-transparent hover:text-slate-900'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5 shrink-0">
                    <div
                      role="group"
                      aria-label={t.colGroupAria}
                      className="inline-flex items-center border border-slate-900 bg-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0"
                    >
                      {(
                        [
                          { mode: 'auto', label: t.colLabel('auto'), pcOnly: false },
                          { mode: 2, label: t.colLabel(2), pcOnly: false },
                          { mode: 3, label: t.colLabel(3), pcOnly: false },
                          { mode: 4, label: t.colLabel(4), pcOnly: true },
                        ] as const
                      ).map((opt) => {
                        const active = galleryColMode === opt.mode;
                        const borderRightClass =
                          opt.mode === 'auto' || opt.mode === 2
                            ? 'border-r border-slate-900'
                            : opt.mode === 3
                            ? 'md:border-r md:border-slate-900'
                            : '';
                        return (
                          <button
                            key={String(opt.mode)}
                            type="button"
                            onClick={() => {
                              hasManualColModeRef.current = true;
                              setGalleryColMode(opt.mode);
                              if (opt.mode === 'auto') setZoomedCard(null);
                            }}
                            className={`${opt.pcOnly ? 'hidden md:inline-block ' : ''}px-1.5 sm:px-2 py-1 leading-4 cursor-pointer transition-colors ${borderRightClass} ${
                              active
                                ? 'bg-violet-100 text-violet-700'
                                : 'bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {!showFavoritesOnly && (
                      <div
                        role="group"
                        aria-label={t.unitNavGroupAria}
                        className="inline-flex items-center border border-slate-900 bg-white text-xs font-bold whitespace-nowrap shrink-0"
                      >
                        <button
                          type="button"
                          disabled={!prevUnitId}
                          onClick={() => prevUnitId && navigateGalleryUnit(prevUnitId)}
                          title={
                            prevUnitId
                              ? t.prevUnitTitle(t.unitLabels[prevUnitId])
                              : t.prevUnitAria
                          }
                          aria-label={t.prevUnitAria}
                          className="px-1.5 py-1 border-r border-slate-900 text-slate-800 hover:bg-slate-50 disabled:opacity-30 cursor-pointer disabled:cursor-default inline-flex items-center justify-center transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={!nextUnitId}
                          onClick={() => nextUnitId && navigateGalleryUnit(nextUnitId)}
                          title={
                            nextUnitId
                              ? t.nextUnitTitle(t.unitLabels[nextUnitId])
                              : t.nextUnitAria
                          }
                          aria-label={t.nextUnitAria}
                          className="px-1.5 py-1 text-slate-800 hover:bg-slate-50 disabled:opacity-30 cursor-pointer disabled:cursor-default inline-flex items-center justify-center transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Clean Collectible Grid or Empty Favorites State */}
                {showFavoritesOnly && visibleCards.length === 0 ? (
                  <div className="mt-8 border-2 border-slate-900 bg-slate-50 px-6 py-10 text-center space-y-3">
                    <div className="inline-flex w-11 h-11 border-2 border-slate-900 bg-white items-center justify-center text-rose-500">
                      <Heart className="w-5 h-5" />
                    </div>
                    <p className="font-game text-lg text-slate-900">
                      {t.favoritesEmptyTitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {t.favoritesEmptyDesc}
                    </p>
                    {baseGalleryCards.length === 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowFavoritesOnly(false);
                          setDeckFilter('ALL');
                        }}
                        className="mt-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold border-2 border-slate-900 cursor-pointer transition-colors"
                      >
                        {t.backToGallery}
                      </button>
                    )}
                  </div>
                ) : (
                  <div
                    className={`mt-6 grid justify-items-center ${
                      galleryColMode === 4
                        ? 'grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5'
                        : galleryColMode === 2
                        ? 'grid-cols-2 gap-2 sm:gap-5'
                        : galleryColMode === 3
                        ? 'grid-cols-3 gap-1.5 sm:gap-5'
                        : 'grid-cols-1 gap-4 sm:gap-5'
                    }`}
                  >
                    {visibleCards.map((card) => {
                      const canZoom =
                        galleryColMode === 2 ||
                        galleryColMode === 3 ||
                        galleryColMode === 4;
                      const isFav = favoriteIdSet.has(card.id);
                      return (
                        <div
                          key={card.id}
                          onClick={canZoom ? () => openZoomCard(card) : undefined}
                          className={`relative group ${canZoom ? 'cursor-pointer' : ''}`}
                        >
                          <ConceptPhotocard
                            card={card}
                            widthPx={galleryCardWidth}
                          />
                          <button
                            type="button"
                            aria-label={isFav ? t.favoriteRemoveAria : t.favoriteAddAria}
                            aria-pressed={isFav}
                            title={isFav ? t.favoriteRemoveAria : t.favoriteAddAria}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavoriteCard(card.id);
                            }}
                            className={`absolute bottom-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 border border-slate-300 bg-white/60 hover:bg-white/80 items-center justify-center cursor-pointer transition-colors z-10 ${
                              galleryColMode === 3 ? 'hidden md:inline-flex' : 'inline-flex'
                            } ${
                              isFav
                                ? 'text-rose-500'
                                : 'text-slate-400 hover:text-rose-500'
                            }`}
                          >
                            <Heart
                              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                                isFav ? 'fill-current' : ''
                              }`}
                            />
                          </button>
                          {isTeacherUnlocked && card.customHandwriting && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteCustomCard(activeUnit, card.id);
                              }}
                              title={t.deleteCustomCard}
                              aria-label={t.deleteCustomCard}
                              className="absolute top-2 right-2 p-1.5 bg-rose-600 hover:bg-rose-700 text-white border border-slate-900 opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Decoupled Bottom Promo Banner to math.haebol.com + Blog Bundle Button */}
                {!showFavoritesOnly && (
                  <div className="mt-8 border-2 border-slate-900 bg-slate-50 px-4 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="font-game text-base sm:text-lg text-slate-900">
                        {t.haebolMathPromoTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 font-body">
                        {t.haebolMathPromoDesc}
                      </p>
                    </div>
                    <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 shrink-0">
                      <a
                        href="https://blog.naver.com/do_mandu/224487919199"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial min-w-0 px-2 sm:px-4 py-2 sm:py-2.5 bg-white hover:bg-slate-100 text-slate-900 border-2 border-slate-900 text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>개념카드 PDF (블로그)</span>
                        <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      </a>
                      <a
                        href={buildHaebolMathUrl(activeUnit, uiLang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial min-w-0 px-2 sm:px-4 py-2 sm:py-2.5 bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-900 text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>{t.haebolMathPromoBtn}</span>
                        <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeView === 'print' && PUBLIC_PRINT_ENABLED && (
          <PrintSheetView
            cards={cards}
            activeUnit={activeUnit}
            onChangeActiveUnit={switchUnit}
            unitCounts={{
              '1-2-6': decks['1-2-6'].length,
              '2-2-2': decks['2-2-2'].length,
              '3-1-3': decks['3-1-3'].length,
              '3-1-4': decks['3-1-4'].length,
              '3-1-6': decks['3-1-6'].length,
              '3-2-2': decks['3-2-2'].length,
              '3-2-3': decks['3-2-3'].length,
              '3-2-4': decks['3-2-4'].length,
              '3-2-5': decks['3-2-5'].length,
              '4-1-1': decks['4-1-1'].length,
              '4-1-2': decks['4-1-2'].length,
              '4-1-3': decks['4-1-3'].length,
              '4-2-1': decks['4-2-1'].length,
              '4-2-2': decks['4-2-2'].length,
              '4-2-4': decks['4-2-4'].length,
              '5-1-1': decks['5-1-1'].length,
              '5-1-2': decks['5-1-2'].length,
              '5-1-4': decks['5-1-4'].length,
              '5-1-5': decks['5-1-5'].length,
              '5-1-6': decks['5-1-6'].length,
              '5-2-2': decks['5-2-2'].length,
              '5-2-3': decks['5-2-3'].length,
              '5-2-5': decks['5-2-5'].length,
              '5-2-6': decks['5-2-6'].length,
              '6-1-1': decks['6-1-1'].length,
              '6-1-2': decks['6-1-2'].length,
              '6-1-3': decks['6-1-3'].length,
              '6-1-4': decks['6-1-4'].length,
              '6-1-6': decks['6-1-6'].length,
              '6-2-1': decks['6-2-1'].length,
              '6-2-3': decks['6-2-3'].length,
              '6-2-4': decks['6-2-4'].length,
              '6-2-5': decks['6-2-5'].length,
              '6-2-6': decks['6-2-6'].length,
            }}
            binderSize={binderSize}
            onChangeBinderSize={setBinderSize}
            sheetMode={sheetMode}
            onChangeSheetMode={setSheetMode}
            repeatCardId={repeatCardId}
            onChangeRepeatCardId={setRepeatCardId}
            showCropMarks={showCropMarks}
            onToggleCropMarks={() => setShowCropMarks((v) => !v)}
            showCornerGuide={showCornerGuide}
            onToggleCornerGuide={() => setShowCornerGuide((v) => !v)}
            inkMode={inkMode}
            onChangeInkMode={setInkMode}
            tightCut={tightCut}
            onToggleTightCut={() => setTightCut((v) => !v)}
            printLayoutMode={printLayoutMode}
            onChangePrintLayoutMode={setPrintLayoutMode}
            worksheetDuplexMode={worksheetDuplexMode}
            onChangeWorksheetDuplexMode={setWorksheetDuplexMode}
            currentPageIdx={currentPageIdx}
            onChangeCurrentPageIdx={setCurrentPageIdx}
            onTriggerPrint={handlePrint}
            concept6CardIds={activeConcept6CardIds}
            onChangeConcept6CardIds={handleChangeConcept6CardIds}
            accessMode="public"
            lockedUnitIds={
              new Set(unitOrder.filter((uid) => !PUBLIC_UNIT_SET.has(uid)))
            }
          />
        )}

        {activeView === 'haebol' && isTeacherUnlocked && (
          <div className="w-full min-h-screen bg-slate-50 overflow-x-hidden">
            {/* Compact Admin Header Bar (Hidden when previewing full-screen KSL workbook) */}
            {!isFullScreenWorksheet && (
              <header className="print:hidden md:sticky md:top-0 z-30 bg-white border-b border-slate-200">
                <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-3">
                  {/* Top Strip: Back + Brand + Utility Icons (mobile/tablet) */}
                  <div className="h-10 lg:h-11 flex items-center justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={handleReturnToLearnerView}
                        className="h-7 px-2 sm:px-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                        <span className="sm:hidden">학습자</span>
                        <span className="hidden sm:inline">학습자 화면으로</span>
                      </button>

                      <span className="font-game text-sm sm:text-base text-slate-900 whitespace-nowrap truncate">
                        해볼쌤 관리자
                      </span>

                      <span className="hidden sm:inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 text-[10.5px] font-bold font-mono-num whitespace-nowrap shrink-0">
                        {totalAdminUnits}단원
                      </span>
                    </div>

                    {/* Mobile/Tablet Utility Icons right on Row 1 */}
                    <div className="flex lg:hidden items-center gap-0.5 shrink-0">
                      {changePwToast && (
                        <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 whitespace-nowrap">
                          {changePwToast}
                        </span>
                      )}
                      <a
                        href="https://ais-pre-7wcsulllmgtfhtrjdjdatx-1007155345996.asia-east1.run.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="독립웹 새 창으로 열기 (인쇄 가능)"
                        aria-label="독립웹 새 창으로 열기"
                        className="w-7 h-7 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span aria-hidden="true">🌐</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          if (showChangePwModal) {
                            setShowChangePwModal(false);
                          } else {
                            handleOpenChangePwModal();
                          }
                        }}
                        title="비밀번호 변경"
                        aria-label="비밀번호 변경"
                        className={`w-7 h-7 inline-flex items-center justify-center transition-colors cursor-pointer ${
                          showChangePwModal
                            ? 'bg-violet-100 text-violet-700'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleLockTeacherMode}
                        title="해볼쌤 전용 잠그기"
                        aria-label="잠그기"
                        className="w-7 h-7 text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Sub-tabs + Desktop Utility Icons */}
                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 lg:border-t-0">
                    <nav
                      aria-label="관리자 메뉴"
                      className="grid grid-cols-3 sm:grid-cols-6 lg:flex lg:items-center lg:gap-1 w-full lg:w-auto"
                    >
                      {(
                        [
                          { id: 'admin_manager', label: '단원 무대', shortLabel: '단원', Icon: LayoutGrid },
                          { id: 'full_print', label: '인쇄·학습지', shortLabel: '인쇄', Icon: Printer },
                          { id: 'lab_worksheet', label: '실험·KSL학습', shortLabel: '실험·KSL', Icon: Gamepad2 },
                          { id: 'blog', label: '블로그', shortLabel: '블로그', Icon: BookOpen },
                          { id: 'youtube', label: '유튜브', shortLabel: '유튜브', Icon: Youtube },
                          { id: 'handwriting', label: '손글씨', shortLabel: '손글씨', Icon: ImagePlus },
                        ] as const
                      ).map(({ id, label, shortLabel, Icon }) => {
                        const active = teacherSubTab === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => selectTeacherSubTab(id)}
                            className={`h-8 sm:h-9 px-1 sm:px-2.5 text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                              active
                                ? 'text-violet-700 border-violet-600 bg-violet-50/70'
                                : 'text-slate-600 border-transparent hover:text-slate-900'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="sm:hidden">{shortLabel}</span>
                            <span className="hidden sm:inline">{label}</span>
                          </button>
                        );
                      })}
                    </nav>

                  {/* PC Utility Icons */}
                  <div className="hidden lg:flex items-center gap-1 shrink-0 pl-2 border-l border-slate-200">
                    {changePwToast && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 whitespace-nowrap">
                        {changePwToast}
                      </span>
                    )}
                    <a
                      href="https://ais-pre-7wcsulllmgtfhtrjdjdatx-1007155345996.asia-east1.run.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="독립웹 새 창으로 열기 (인쇄 가능)"
                      aria-label="독립웹 새 창으로 열기"
                      className="w-7 h-7 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <span aria-hidden="true">🌐</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (showChangePwModal) {
                          setShowChangePwModal(false);
                        } else {
                          handleOpenChangePwModal();
                        }
                      }}
                      title="비밀번호 변경"
                      aria-label="비밀번호 변경"
                      className={`w-7 h-7 inline-flex items-center justify-center transition-colors cursor-pointer ${
                        showChangePwModal
                          ? 'bg-violet-100 text-violet-700'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleLockTeacherMode}
                      title="해볼쌤 전용 잠그기"
                      aria-label="잠그기"
                      className="w-7 h-7 text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </header>
            )}

            {/* Inline Password Change Strip (No Modal Popup) */}
            {!isFullScreenWorksheet && showChangePwModal && (
              <form
                onSubmit={handleChangePasswordSubmit}
                className="bg-violet-50/60 border-b border-violet-200 px-3 sm:px-5 py-2 flex flex-wrap items-center gap-2 text-xs"
              >
                <span className="font-bold text-violet-900">비밀번호 변경:</span>
                <input
                  type="password"
                  autoComplete="off"
                  value={curPwInput}
                  onChange={(e) => {
                    setCurPwInput(e.target.value);
                    if (changePwError) setChangePwError('');
                  }}
                  placeholder="현재 비밀번호"
                  className="h-7 px-2 border border-slate-300 bg-white text-xs w-28 sm:w-32"
                />
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newPwInput}
                  onChange={(e) => {
                    setNewPwInput(e.target.value);
                    if (changePwError) setChangePwError('');
                  }}
                  placeholder="새 비밀번호"
                  className="h-7 px-2 border border-slate-300 bg-white text-xs w-28 sm:w-32"
                />
                <input
                  type="password"
                  autoComplete="new-password"
                  value={confirmPwInput}
                  onChange={(e) => {
                    setConfirmPwInput(e.target.value);
                    if (changePwError) setChangePwError('');
                  }}
                  placeholder="새 비밀번호 확인"
                  className="h-7 px-2 border border-slate-300 bg-white text-xs w-28 sm:w-32"
                />
                <button
                  type="submit"
                  className="h-7 px-2.5 bg-slate-900 text-white font-bold cursor-pointer"
                >
                  저장
                </button>
                <button
                  type="button"
                  onClick={() => setShowChangePwModal(false)}
                  className="h-7 px-2 border border-slate-300 bg-white text-slate-700 font-bold cursor-pointer"
                >
                  닫기
                </button>
                {changePwError && (
                  <span className="text-rose-600 font-bold">{changePwError}</span>
                )}
              </form>
            )}

            {teacherSubTab === 'admin_manager' && (
              <AdminStudioView
                unitOrder={unitOrder}
                unitDomainMap={UNIT_DOMAIN}
                publicUnitSet={PUBLIC_UNIT_SET}
                decks={decks}
                activeUnit={adminUnit}
                onSelectUnit={switchAdminUnit}
              />
            )}

            {teacherSubTab === 'lab_worksheet' && (
              <div>
                {adminLabTool === 'hub' && (
                  <div className="max-w-[1200px] mx-auto px-3 sm:px-6 py-5 space-y-4">
                    <div className="border-2 border-slate-900 bg-white p-4 sm:p-5 space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-amber-100 border border-slate-900 text-[11px] font-bold text-amber-900">
                        검수 중 · 관리자 전용 (비공개)
                      </div>
                      <h2 className="font-game text-xl sm:text-2xl text-slate-900 pt-1">
                        실험실 &amp; 한국어 강사·중도입국 가정용 학습지 스튜디오
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 font-body break-keep">
                        공개 검수 전 단계로 관리자 탭에서만 열립니다. A4 단독 인쇄 및 A4 절반(1장 2매) 중철 양면인쇄를 지원합니다.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div className="border-2 border-slate-900 bg-sky-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-sky-800">
                            3-2 분수 · 인터랙티브 실험실
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            3-2 분수 실험실 (피자·수직선·묶기)
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            피자·레고 블록 만들기, 수직선 점프, 전체의 분수만큼(÷×)을 직접 조작해 보는 교구 실험실입니다.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('fraction_lab')}
                          className="h-10 px-4 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Gamepad2 className="w-4 h-4" />
                          <span>분수 실험실 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-violet-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-violet-800">
                            3-2 분수 · KSL 브릿지 워크북 (7~8쪽)
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            3-2 분수 한국어·수학 학습지
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            분모+분의+분자 역순 규칙, 한자어 숫자표, 18개 개념 만화, 실전 4대 미션, 오려 쓰는 미니 포카 6장 및 지도 가이드 포함.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('fraction_worksheet')}
                          className="h-10 px-4 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>3-2 분수 학습지 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-amber-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-amber-900">
                            2-2 곱셈구구 · KSL 브릿지 워크북 (7~8쪽)
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            2-2 곱셈구구 한국어·수학 학습지
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            한국어 구구단 리듬(은/는 vs 두 자리), 2~9단 전체표, ×5 깃발·치트키 만화, 실전 4대 미션, 미니 포카 6장 및 지도 가이드 포함.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('gugudan_worksheet')}
                          className="h-10 px-4 border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>2-2 구구단 학습지 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-emerald-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-emerald-900">
                            3-2 나눗셈 · KSL 브릿지 워크북 (6~7쪽)
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            3-2 나눗셈 한국어·수학 학습지
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            나누기·몫[목]·나머지·검산 용어, 왼쪽부터 세로셈·0 함정·3대 철칙, 실전 4대 미션, 미니 포카 6장 및 지도 가이드 포함.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('division_worksheet')}
                          className="h-10 px-4 border-2 border-slate-900 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>3-2 나눗셈 학습지 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-indigo-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2 py-0.5 bg-white border border-slate-900 text-[11px] font-bold text-indigo-900">
                            3-2 원 · KSL 브릿지 워크북 (6~7쪽)
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            3-2 원 한국어·수학 학습지
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            원(₩ vs ○) 동음이의어, 중심 ㅇ·반지름·지름 어원 연결, 컴퍼스 3단계·함정, 정사각형 상자 속 원 미션, 미니 포카 6장 포함.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('circle_worksheet')}
                          className="h-10 px-4 border-2 border-slate-900 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>3-2 원 학습지 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-amber-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2.5 py-0.5 bg-slate-900 text-white text-[11px] font-bold">
                            3학년 2학기 총복습 · 방학용 개념카드 묶음
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            3-2 방학용 개념카드 묶음 (1/2 A4 중철 소책자 · 세로 3×3)
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            도감·도전·퀴즈·보스·완주트로피를 제외한 3-2 핵심 개념카드 64장 기본 구성 + 전 학년 개별 카드 추가·제외 커스텀 및 J-man 도감 스타일 흰색 바탕 표지 수록. 1/2 A4 중철 소책자 및 단원별 세로 A4 3×3 인쇄(잉크절약 기본).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('vacation_packet_32')}
                          className="h-10 px-4 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>3-2 방학용 개념카드 묶음 열기 →</span>
                        </button>
                      </div>

                      <div className="border-2 border-slate-900 bg-slate-50 p-4 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5 break-keep">
                          <span className="inline-block px-2.5 py-0.5 bg-slate-900 text-white text-[11px] font-bold">
                            총정리실 · 개념카드 규격 핵심 총정리 (8장)
                          </span>
                          <h3 className="font-game text-lg text-slate-900">
                            단원별 총정리 포카 (2-2 구구단 · 3-2 전 단원)
                          </h3>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            기존 수학 개념카드 규격·만화 레이아웃 그대로 2-2 곱셈구구(2장)·3-2 곱셈·나눗셈·원·분수(2장)·들이와 무게의 핵심 개념만 눌러 담은 총정리 포카 8장 세트입니다. 3×3 포카·1/2 A4 큰 포카·개별 PNG로 바로 저장·인쇄할 수 있습니다.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAdminLabTool('summary_sheet')}
                          className="h-10 px-4 border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>총정리실 열기 →</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {adminLabTool === 'fraction_lab' && (
                  <FractionPlayStudio
                    cards={decks['3-2-4']}
                    backLabel="목록"
                    onBackToGallery={() => setAdminLabTool('hub')}
                    onOpenWorksheet={() => setAdminLabTool('fraction_worksheet')}
                  />
                )}

                {adminLabTool === 'fraction_worksheet' && (
                  <Suspense
                    fallback={
                      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-bold text-slate-700">
                        3-2 분수 학습지 불러오는 중...
                      </div>
                    }
                  >
                    <FractionWorksheetView
                      cards={decks['3-2-4']}
                      onBack={() => setAdminLabTool('hub')}
                    />
                  </Suspense>
                )}

                {adminLabTool === 'gugudan_worksheet' && (
                  <Suspense
                    fallback={
                      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-bold text-slate-700">
                        2-2 곱셈구구 학습지 불러오는 중...
                      </div>
                    }
                  >
                    <GugudanWorksheetView
                      cards={decks['2-2-2']}
                      onBack={() => setAdminLabTool('hub')}
                    />
                  </Suspense>
                )}

                {adminLabTool === 'division_worksheet' && (
                  <Suspense
                    fallback={
                      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-bold text-slate-700">
                        3-2 나눗셈 학습지 불러오는 중...
                      </div>
                    }
                  >
                    <DivisionWorksheetView
                      cards={decks['3-2-2']}
                      onBack={() => setAdminLabTool('hub')}
                    />
                  </Suspense>
                )}

                {adminLabTool === 'circle_worksheet' && (
                  <Suspense
                    fallback={
                      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-bold text-slate-700">
                        3-2 원 학습지 불러오는 중...
                      </div>
                    }
                  >
                    <CircleWorksheetView
                      cards={decks['3-2-3']}
                      onBack={() => setAdminLabTool('hub')}
                    />
                  </Suspense>
                )}

                {adminLabTool === 'vacation_packet_32' && (
                  <VacationPacket32View
                    decks={decks}
                    onBack={() => setAdminLabTool('hub')}
                  />
                )}

                {adminLabTool === 'summary_sheet' && (
                  <UnitSummarySheetView onBack={() => setAdminLabTool('hub')} />
                )}
              </div>
            )}

            {teacherSubTab === 'full_print' && (
              <div className="bg-white">
                <PrintSheetView
                  cards={decks[adminUnit]}
                  activeUnit={adminUnit}
                  onChangeActiveUnit={switchAdminUnit}
                  unitCounts={buildUnitMap((uid) => decks[uid].length)}
                  binderSize={binderSize}
                  onChangeBinderSize={setBinderSize}
                  sheetMode={sheetMode}
                  onChangeSheetMode={setSheetMode}
                  repeatCardId={repeatCardId}
                  onChangeRepeatCardId={setRepeatCardId}
                  showCropMarks={showCropMarks}
                  onToggleCropMarks={() => setShowCropMarks((v) => !v)}
                  showCornerGuide={showCornerGuide}
                  onToggleCornerGuide={() => setShowCornerGuide((v) => !v)}
                  inkMode={inkMode}
                  onChangeInkMode={setInkMode}
                  tightCut={tightCut}
                  onToggleTightCut={() => setTightCut((v) => !v)}
                  printLayoutMode={printLayoutMode}
                  onChangePrintLayoutMode={setPrintLayoutMode}
                  worksheetDuplexMode={worksheetDuplexMode}
                  onChangeWorksheetDuplexMode={setWorksheetDuplexMode}
                  currentPageIdx={currentPageIdx}
                  onChangeCurrentPageIdx={setCurrentPageIdx}
                  onTriggerPrint={handlePrint}
                  concept6CardIds={activeConcept6CardIds}
                  onChangeConcept6CardIds={handleChangeConcept6CardIds}
                  accessMode="teacher"
                />
              </div>
            )}

            {teacherSubTab === 'blog' && (
              <div className="max-w-[1200px] mx-auto px-2 sm:px-6 py-3">
                <BlogStudioView
                  decks={decks}
                  activeUnit={adminUnit}
                  onSelectUnit={switchAdminUnit}
                  onOpenFullPrint={(unit) => {
                    switchAdminUnit(unit);
                    setPrintLayoutMode('worksheet_2up');
                    setInkMode('ink_saver');
                    setWorksheetDuplexMode('booklet');
                    selectTeacherSubTab('full_print');
                  }}
                />
              </div>
            )}

            {teacherSubTab === 'youtube' && (
              <div className="max-w-[1200px] mx-auto px-2 sm:px-6 py-3">
                <YouTubeStudioView fractionCards={decks['3-2-4']} />
              </div>
            )}

            {teacherSubTab === 'handwriting' && (
              <div className="max-w-[1200px] mx-auto px-2 sm:px-6 py-3">
                <HandwritingCardCreator
                  activeUnit={adminUnit}
                  decks={decks}
                  customCardsByUnit={customCardsByUnit}
                  onAddCustomCard={handleAddCustomCard}
                  onDeleteCustomCard={handleDeleteCustomCard}
                  onSelectUnit={switchAdminUnit}
                  onOpenGalleryForUnit={(uid) => {
                    switchUnit(uid);
                    setGradeFilter('ALL');
                    setActiveView('gallery');
                  }}
                  onOpenPrintForUnit={(uid) => {
                    switchAdminUnit(uid);
                    selectTeacherSubTab('full_print');
                  }}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Footer (Learner & Print View, hidden in Admin & Full-screen Worksheet) */}
      {!(activeView === 'haebol' && isTeacherUnlocked) && !isFullScreenWorksheet && (
        <HaebolFamilyFooter
          currentSiteId="jm"
          lang={uiLang}
          tagline="© J-man수학 (haebol.com) | 수학포카, 어디까지 모아봤니?"
          mobileContent={`© J-man수학 (haebol.com) | ${t.footerTagline}`}
        />
      )}

      {/* Tap-to-Zoom Single Card Modal (2열 / 3열 / 4열 + < > / Swipe + 8-bit BGM) */}
      {zoomedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.zoomModalAria(zoomedCard.title)}
          className="no-print fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-3 sm:p-4"
          onClick={closeZoomCard}
        >
          <div
            className="relative flex flex-col items-center gap-2 max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Counter + BGM Toggle + Close */}
            <div
              className="w-full flex items-center justify-between gap-2"
              style={{ width: zoomedCardWidth }}
            >
              <span className="px-2 py-1 border-2 border-slate-900 bg-white text-slate-900 text-xs font-bold font-mono-num shadow-md">
                {zoomedCardIndex >= 0
                  ? `${zoomedCardIndex + 1} / ${visibleCards.length}`
                  : ''}
              </span>

              <div className="flex items-center gap-1.5">
                {zoomedCard.easyTipText && zoomedCard.tipText && (
                  <button
                    type="button"
                    aria-pressed={zoomTipMode === 'detail'}
                    title={zoomTipMode === 'easy' ? '상세설명 보기' : '쉬운말 보기'}
                    onClick={() =>
                      setZoomTipMode((m) => (m === 'easy' ? 'detail' : 'easy'))
                    }
                    className={`h-8 px-2.5 border-2 border-slate-900 text-xs font-bold inline-flex items-center justify-center shadow-md cursor-pointer transition-colors whitespace-nowrap ${
                      zoomTipMode === 'detail'
                        ? 'bg-amber-300 text-slate-900'
                        : 'bg-white hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    {zoomTipMode === 'detail' ? '상세설명' : '쉬운말'}
                  </button>
                )}
                <button
                  type="button"
                  aria-label={
                    favoriteIdSet.has(zoomedCard.id)
                      ? t.favoriteRemoveAria
                      : t.favoriteAddAria
                  }
                  aria-pressed={favoriteIdSet.has(zoomedCard.id)}
                  title={
                    favoriteIdSet.has(zoomedCard.id)
                      ? t.favoriteRemoveAria
                      : t.favoriteAddAria
                  }
                  onClick={() => toggleFavoriteCard(zoomedCard.id)}
                  className={`w-8 h-8 border-2 border-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer transition-colors ${
                    favoriteIdSet.has(zoomedCard.id)
                      ? 'bg-rose-50 hover:bg-rose-100 text-rose-500'
                      : 'bg-white hover:bg-slate-100 text-slate-400 hover:text-rose-500'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favoriteIdSet.has(zoomedCard.id) ? 'fill-current' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  aria-label={isBgmMuted ? t.bgmUnmuteAria : t.bgmMuteAria}
                  title={isBgmMuted ? t.bgmUnmuteAria : t.bgmMuteAria}
                  onClick={toggleBgmMute}
                  className={`w-8 h-8 border-2 border-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer transition-colors ${
                    isBgmMuted
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-500'
                      : 'bg-violet-600 hover:bg-violet-700 text-white'
                  }`}
                >
                  {isBgmMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label={t.zoomClose}
                  onClick={closeZoomCard}
                  className="w-8 h-8 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card + Desktop Flanking Prev/Next Buttons + Touch Swipe Area */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={!prevZoomCard}
                aria-label={t.prevCardAria}
                onClick={() => prevZoomCard && setZoomedCard(prevZoomCard)}
                className="hidden sm:inline-flex w-10 h-10 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div
                className="relative overflow-hidden shadow-2xl touch-pan-y select-none"
                onTouchStart={(e) => {
                  const touch = e.touches[0];
                  if (!touch) return;
                  zoomTouchStartRef.current = { x: touch.clientX, y: touch.clientY };
                }}
                onTouchEnd={(e) => {
                  const start = zoomTouchStartRef.current;
                  zoomTouchStartRef.current = null;
                  const touch = e.changedTouches[0];
                  if (!start || !touch) return;
                  const dx = touch.clientX - start.x;
                  const dy = touch.clientY - start.y;
                  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                    if (dx < 0 && nextZoomCard) {
                      setZoomedCard(nextZoomCard);
                    } else if (dx > 0 && prevZoomCard) {
                      setZoomedCard(prevZoomCard);
                    }
                  }
                }}
              >
                <ConceptPhotocard
                  card={zoomedCard}
                  widthPx={zoomedCardWidth}
                  tipMode={zoomTipMode}
                />
              </div>

              <button
                type="button"
                disabled={!nextZoomCard}
                aria-label={t.nextCardAria}
                onClick={() => nextZoomCard && setZoomedCard(nextZoomCard)}
                className="hidden sm:inline-flex w-10 h-10 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Bottom Prev/Next Controls */}
            <div
              className="sm:hidden flex items-center justify-between gap-2"
              style={{ width: zoomedCardWidth }}
            >
              <button
                type="button"
                disabled={!prevZoomCard}
                aria-label={t.prevCardAria}
                onClick={() => prevZoomCard && setZoomedCard(prevZoomCard)}
                className="flex-1 h-9 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                disabled={!nextZoomCard}
                aria-label={t.nextCardAria}
                onClick={() => nextZoomCard && setZoomedCard(nextZoomCard)}
                className="flex-1 h-9 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Modal for Hidden 해볼쌤전용 Tab */}
      {showPasswordModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-pw-title"
          className="no-print fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          onClick={() => setShowPasswordModal(false)}
        >
          <div
            className="w-full max-w-[340px] bg-white border-2 border-slate-900 p-5 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-violet-700" />
                <h2
                  id="teacher-pw-title"
                  className="font-game text-lg text-slate-900"
                >
                  {t.pwModalTitle}
                </h2>
              </div>
              <button
                type="button"
                aria-label={t.pwClose}
                onClick={() => setShowPasswordModal(false)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="teacher-pw-input"
                  className="block text-xs font-bold text-slate-700"
                >
                  {t.pwPrompt}
                </label>
                <input
                  id="teacher-pw-input"
                  ref={passwordInputRef}
                  type="password"
                  autoComplete="off"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  placeholder={t.pwPlaceholder}
                  className="w-full px-3 py-2 border-2 border-slate-900 bg-white text-sm font-mono-num focus:outline-none focus:border-violet-600"
                />
                {passwordError && (
                  <p className="text-xs font-bold text-rose-600">{passwordError}</p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-3.5 py-2 border border-slate-900 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  {t.pwCancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  {t.pwConfirm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}



      {/* Dynamic @page orientation for Photocard Print View (disabled in Full-screen Color Worksheet so index.css 6mm A4 portrait applies) */}
      {!isFullScreenWorksheet && (
        <>
          <style>{`@media print { @page { size: A4 ${
            isWorksheetMode ? 'landscape' : 'portrait'
          }; margin: 0; } }`}</style>

          {/* Hidden millimeter-exact A4 sheet(s) rendered only during @media print */}
          <div className="hidden print-only-sheet">
            {isConcept6Up ? (
              <A4Concept6SheetCanvas
                cards={effectiveCards}
                selectedCardIds={activeConcept6CardIds}
                inkMode={inkMode}
              />
            ) : isSingleOriginal ? (
              originalPrintList.map((card, idx) => (
                <A4OriginalCardCanvas
                  key={card.id}
                  card={card}
                  activeUnit={effectiveUnit}
                  inkMode={inkMode}
                  pageLabel={
                    originalPrintList.length > 1
                      ? `${idx + 1}/${originalPrintList.length}`
                      : undefined
                  }
                />
              ))
            ) : isWorksheetMode ? (
              worksheetPrintList.map((spread, idx) => (
                <A4LandscapeWorksheetCanvas
                  key={idx}
                  spread={spread}
                  activeUnit={effectiveUnit}
                  duplexMode={worksheetDuplexMode}
                  inkMode={inkMode}
                />
              ))
            ) : (
              photocardPrintList.map((pageCards, idx) => (
                <A4SheetCanvas
                  key={idx}
                  cardsToPrint={pageCards}
                  activeUnit={effectiveUnit}
                  widthMm={activePreset.widthMm}
                  heightMm={activePreset.heightMm}
                  showCropMarks={showCropMarks}
                  showCornerGuide={showCornerGuide}
                  inkMode={inkMode}
                  tightCut={tightCut}
                  pageLabel={
                    photocardPrintList.length > 1
                      ? `${idx + 1}/${photocardPrintList.length}페이지`
                      : undefined
                  }
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
