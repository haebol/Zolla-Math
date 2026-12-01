import { ConceptCard } from '../types/card';

export type SummaryUnitId =
  | '2-2-2'
  | '3-2-1'
  | '3-2-2'
  | '3-2-3'
  | '3-2-4'
  | '3-2-5';

export interface SummaryUnitGroup {
  unitId: SummaryUnitId;
  tabLabel: string;
  unitLabel: string;
  gradeTag: string;
  cardCount: number;
  accentColor: string;
}

export interface SummaryCardEntry {
  unitId: SummaryUnitId;
  unitLabel: string;
  gradeTag: string;
  partLabel: string;
  card: ConceptCard;
}

export const SUMMARY_UNIT_GROUPS: readonly SummaryUnitGroup[] = [
  {
    unitId: '2-2-2',
    tabLabel: '2-2 곱셈구구 (2장)',
    unitLabel: '2-2 곱셈구구',
    gradeTag: '2학년 2학기 2단원',
    cardCount: 2,
    accentColor: '#D97706',
  },
  {
    unitId: '3-2-1',
    tabLabel: '3-2 곱셈 (1장)',
    unitLabel: '3-2 곱셈',
    gradeTag: '3학년 2학기 1단원',
    cardCount: 1,
    accentColor: '#2563EB',
  },
  {
    unitId: '3-2-2',
    tabLabel: '3-2 나눗셈 (1장)',
    unitLabel: '3-2 나눗셈',
    gradeTag: '3학년 2학기 2단원',
    cardCount: 1,
    accentColor: '#059669',
  },
  {
    unitId: '3-2-3',
    tabLabel: '3-2 원 (1장)',
    unitLabel: '3-2 원',
    gradeTag: '3학년 2학기 3단원',
    cardCount: 1,
    accentColor: '#7C3AED',
  },
  {
    unitId: '3-2-4',
    tabLabel: '3-2 분수 (2장)',
    unitLabel: '3-2 분수',
    gradeTag: '3학년 2학기 4단원',
    cardCount: 2,
    accentColor: '#D97706',
  },
  {
    unitId: '3-2-5',
    tabLabel: '3-2 들이·무게 (1장)',
    unitLabel: '3-2 들이·무게',
    gradeTag: '3학년 2학기 5단원',
    cardCount: 1,
    accentColor: '#EA580C',
  },
];

export const SUMMARY_CARD_ENTRIES: readonly SummaryCardEntry[] = [
  {
    unitId: '2-2-2',
    unitLabel: '2-2 곱셈구구',
    gradeTag: '2학년 2학기 2단원',
    partLabel: '1/2장 · 2~5단',
    card: {
      id: 'sum-gugu-1',
      cardCode: '2-2-2-SUM1',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '2~5단 · 곱셈뜻',
      title: '곱셈구구 총정리 ① (2~5단)',
      themeColor: 'gold',
      sceneType: 'summary_gugudan_1',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '곱셈=같은 수 뛰어세기! 기준 ×5(노란 줄)만 기억하면 위(-단) 아래(+단) 바로 계산! 3×4=4×3 순서 바꿔도 답은 같아!',
    },
  },
  {
    unitId: '2-2-2',
    unitLabel: '2-2 곱셈구구',
    gradeTag: '2학년 2학기 2단원',
    partLabel: '2/2장 · 6~9단',
    card: {
      id: 'sum-gugu-2',
      cardCode: '2-2-2-SUM2',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '6~9단 · 0·1·짝꿍',
      title: '곱셈구구 총정리 ② (6~9단)',
      themeColor: 'blue',
      sceneType: 'summary_gugudan_2',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '어떤 수에 0 곱하면 무조건 0, 1 곱하면 그대로! 12·18·24·36 같은 답 짝꿍까지 2장으로 구구단 완전 정복!',
    },
  },
  {
    unitId: '3-2-1',
    unitLabel: '3-2 곱셈',
    gradeTag: '3학년 2학기 1단원',
    partLabel: '1장 압축',
    card: {
      id: 'sum-mul3',
      cardCode: '3-2-1-SUM',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '세로셈 · 0함정',
      title: '3-2 곱셈 핵심 총정리',
      themeColor: 'blue',
      sceneType: 'summary_mul3',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '올림은 곱한 뒤 더하기! 두 자리×두 자리 2층은 한 칸 밀고, 304×5=1520 가운데 0에 올림수 2 꼭 더하자!',
    },
  },
  {
    unitId: '3-2-2',
    unitLabel: '3-2 나눗셈',
    gradeTag: '3학년 2학기 2단원',
    partLabel: '1장 압축',
    card: {
      id: 'sum-div3',
      cardCode: '3-2-2-SUM',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '몫·나머지·검산',
      title: '3-2 나눗셈 핵심 총정리',
      themeColor: 'emerald',
      sceneType: 'summary_div3',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '큰 자리부터 차례로! 못 나누면 몫에 0 쓰기(416÷4=104). 나머지<나누는 수 철칙 & 검산=(나누는수×몫)+나머지!',
    },
  },
  {
    unitId: '3-2-3',
    unitLabel: '3-2 원',
    gradeTag: '3학년 2학기 3단원',
    partLabel: '1장 압축',
    card: {
      id: 'sum-circle3',
      cardCode: '3-2-3-SUM',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '중심·지름·성질',
      title: '3-2 원 핵심 총정리',
      themeColor: 'violet',
      sceneType: 'summary_circle3',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '지름=반지름×2! 지름은 중심을 지나며 원 안 가장 긴 선분이야. 컴퍼스는 꼭 지름의 절반(반지름)만 벌려 그리기!',
    },
  },
  {
    unitId: '3-2-4',
    unitLabel: '3-2 분수',
    gradeTag: '3학년 2학기 4단원',
    partLabel: '1/2장 · 뜻·묶음',
    card: {
      id: 'sum-frac3-1',
      cardCode: '3-2-4-SUM1',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '단위분수 · ÷×',
      title: '3-2 분수 총정리 ① (단위분수·묶음)',
      themeColor: 'gold',
      sceneType: 'summary_frac3_1',
      denominator: 5,
      numerator: 3,
      whole: 0,
      tipText:
        '[[3/5]]는 [[1/5]]이 3개! 전체의 분수만큼은 ①분모로 똑같이 나누고(÷분모) ②분자만큼 곱하면(×분자) 1초 만에 해결!',
    },
  },
  {
    unitId: '3-2-4',
    unitLabel: '3-2 분수',
    gradeTag: '3학년 2학기 4단원',
    partLabel: '2/2장 · 분류·변환',
    card: {
      id: 'sum-frac3-2',
      cardCode: '3-2-4-SUM2',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '진·가·대 · 비교',
      title: '3-2 분수 총정리 ② (진·가·대분수)',
      themeColor: 'emerald',
      sceneType: 'summary_frac3_2',
      denominator: 5,
      numerator: 7,
      whole: 1,
      tipText:
        '진(<1) · 가(≥1, [[5/5]]=1) · 대([[1|2/5]])! 대↔가 변환은 분모 고정, 수직선은 0~1 사이 칸 수(분모)부터 꼭 세자!',
    },
  },
  {
    unitId: '3-2-5',
    unitLabel: '3-2 들이·무게',
    gradeTag: '3학년 2학기 5단원',
    partLabel: '1장 압축',
    card: {
      id: 'sum-measure3',
      cardCode: '3-2-5-SUM',
      rarityLabel: '★★★ SSR',
      badgeLabel: '총정리',
      memeStat: '1000 단위 함정',
      title: '3-2 들이·무게 핵심 총정리',
      themeColor: 'hazard',
      sceneType: 'summary_measure3',
      denominator: 4,
      numerator: 1,
      whole: 0,
      tipText:
        '1 L=1000 mL, 1 kg=1000 g, 1 t=1000 kg! 빌려올 땐 1000씩! 3050 mL=3 L 50 mL 가운데 0 자릿수 함정 조심!',
    },
  },
];
