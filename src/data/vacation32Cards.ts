import { ConceptCard } from '../types/card';

export interface VacationUnitGroup {
  unitId: string;
  orderNo: number;
  label: string;
  accentColor: string;
}

export type Vacation32UnitGroup = VacationUnitGroup;

export const VACATION_32_UNITS: VacationUnitGroup[] = [
  { unitId: '3-2-1', orderNo: 1, label: '곱셈', accentColor: '#133158' },
  { unitId: '3-2-2', orderNo: 2, label: '나눗셈', accentColor: '#133158' },
  { unitId: '3-2-3', orderNo: 3, label: '원', accentColor: '#133158' },
  { unitId: '3-2-4', orderNo: 4, label: '분수', accentColor: '#133158' },
  { unitId: '3-2-5', orderNo: 5, label: '무게와 들이', accentColor: '#133158' },
  { unitId: '3-2-6', orderNo: 6, label: '자료와 그림그래프', accentColor: '#133158' },
];

export interface VacationCardEntry {
  unitId: string;
  card: ConceptCard;
}

export type Vacation32CardEntry = VacationCardEntry;

export const VACATION_32_CARD_ENTRIES: VacationCardEntry[] = [
  // 1단원: 곱셈 (2장)
  {
    unitId: '3-2-1',
    card: {
      id: 'vac32-mul-1',
      cardCode: '3-2-방학-1-1',
      rarityLabel: '★★★ SR',
      badgeLabel: '곱셈',
      memeStat: '도미노 올림',
      title: '세 자리 × 한 자리 끝판왕',
      themeColor: 'vacation',
      sceneType: 'vac32_mul_1',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-1',
    card: {
      id: 'vac32-mul-2',
      cardCode: '3-2-방학-1-2',
      rarityLabel: '★★★★ SSR',
      badgeLabel: '곱셈',
      memeStat: '2층 0 지키기',
      title: '두 자리 × 두 자리 끝판왕',
      themeColor: 'vacation',
      sceneType: 'vac32_mul_2',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },

  // 2단원: 나눗셈 (2장)
  {
    unitId: '3-2-2',
    card: {
      id: 'vac32-div-1',
      cardCode: '3-2-방학-2-1',
      rarityLabel: '★★★ SR',
      badgeLabel: '나눗셈',
      memeStat: '내림 + 검산',
      title: '나눗셈 세로셈 한 번에 끝!',
      themeColor: 'vacation',
      sceneType: 'vac32_div_1',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-2',
    card: {
      id: 'vac32-div-2',
      cardCode: '3-2-방학-2-2',
      rarityLabel: '★★★★ SSR',
      badgeLabel: '나눗셈',
      memeStat: '3자리 vs 2자리',
      title: '세 자리÷한 자리 (몫 3자리·2자리)',
      themeColor: 'vacation',
      sceneType: 'vac32_div_2',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },

  // 3단원: 원 (2장)
  {
    unitId: '3-2-3',
    card: {
      id: 'vac32-circle-1',
      cardCode: '3-2-방학-3-1',
      rarityLabel: '★★ R',
      badgeLabel: '원',
      memeStat: '중심·반지름·지름',
      title: '원 한 장으로 끝내는 용어',
      themeColor: 'vacation',
      sceneType: 'vac32_circle_1',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-3',
    card: {
      id: 'vac32-circle-2',
      cardCode: '3-2-방학-3-2',
      rarityLabel: '★★★ SR',
      badgeLabel: '원',
      memeStat: '교과서 성질',
      title: '원의 성질 총정리',
      themeColor: 'vacation',
      sceneType: 'vac32_circle_2',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },

  // 4단원: 분수 (2장)
  {
    unitId: '3-2-4',
    card: {
      id: 'vac32-frac-1',
      cardCode: '3-2-방학-4-1',
      rarityLabel: '★★ R',
      badgeLabel: '분수',
      memeStat: '÷하고 ×하기',
      title: '전체의 분수 & 단위분수',
      themeColor: 'vacation',
      sceneType: 'vac32_frac_1',
      denominator: 5,
      numerator: 3,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-4',
    card: {
      id: 'vac32-frac-2',
      cardCode: '3-2-방학-4-2',
      rarityLabel: '★★★★ SSR',
      badgeLabel: '분수',
      memeStat: '변신·크기비교',
      title: '진·가·대분수 & 변신·비교',
      themeColor: 'vacation',
      sceneType: 'vac32_frac_2',
      denominator: 4,
      numerator: 5,
      whole: 1,
      tipText: '',
      hideTipBox: true,
    },
  },

  // 5단원: 무게와 들이 (2장)
  {
    unitId: '3-2-5',
    card: {
      id: 'vac32-meas-1',
      cardCode: '3-2-방학-5-1',
      rarityLabel: '★★ R',
      badgeLabel: '무게와들이',
      memeStat: '공 3개 변신',
      title: '무게와 들이 단위 총정리',
      themeColor: 'vacation',
      sceneType: 'vac32_meas_1',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-5',
    card: {
      id: 'vac32-meas-2',
      cardCode: '3-2-방학-5-2',
      rarityLabel: '★★★ SR',
      badgeLabel: '무게와들이',
      memeStat: '1000 올림·내림',
      title: '무게·들이 받아올림 · 받아내림',
      themeColor: 'vacation',
      sceneType: 'vac32_meas_2',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },

  // 6단원: 자료와 그림그래프 (2장)
  {
    unitId: '3-2-6',
    card: {
      id: 'vac32-graph-1',
      cardCode: '3-2-방학-6-1',
      rarityLabel: '★★ R',
      badgeLabel: '그림그래프',
      memeStat: '표 → 그림그래프',
      title: '표와 그림그래프 (제목 · 범례)',
      themeColor: 'vacation',
      sceneType: 'vac32_graph_1',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
  {
    unitId: '3-2-6',
    card: {
      id: 'vac32-graph-2',
      cardCode: '3-2-방학-6-2',
      rarityLabel: '★★★ SR',
      badgeLabel: '그림그래프',
      memeStat: '교과서 정의·장점',
      title: '그림그래프의 뜻과 좋은 점',
      themeColor: 'vacation',
      sceneType: 'vac32_graph_2',
      denominator: 1,
      numerator: 1,
      whole: 0,
      tipText: '',
      hideTipBox: true,
    },
  },
];

export const VACATION_32_CARDS: ConceptCard[] = VACATION_32_CARD_ENTRIES.map(
  (entry) => entry.card
);
