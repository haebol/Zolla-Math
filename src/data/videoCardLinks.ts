import { UnitId } from '../types/card';
import { MUL_CURRICULUM_LESSONS, MulLessonId } from './mulLessonConfigs';
import { DIV_CURRICULUM_LESSONS, DivLessonId } from './divLessonConfigs';
import { resolveCardIdFromVideoQuery } from '../utils/videoQr';

export type CardVideoTarget =
  | { kind: 'mul_lesson'; lessonId: MulLessonId }
  | { kind: 'mul_bible'; numA: number; numB: number; lockedTitle?: string }
  | { kind: 'div_lesson'; lessonId: DivLessonId }
  | {
      kind: 'div_bible';
      dividend: number;
      divisor: number;
      lockedTitle?: string;
      suppressUnderQTrap?: boolean;
      conceptMode?: 'remainder_intro' | 'mid_zero_trap' | 'end_zero_trap';
      trapMode?: 'auto' | 'none' | 'order_right_first' | 'leading_skip';
    };

export interface CardVideoLink {
  cardId: string;
  unitId: UnitId;
  badgeText: string;
  title: string;
  bridgeNote: string;
  target: CardVideoTarget;
}

export interface UnitLessonShortItem {
  id: string;
  shortLabel: string;
  problemLabel: string;
  title: string;
  target: CardVideoTarget;
  isBoss?: boolean;
}

const LINKS_LIST: readonly CardVideoLink[] = [
  // =========================================================================
  // 3-2-1 곱셈 단원 (1~10차시 1:1 엄격 영상 연동 — 개념/함정/보충/퍼즐/보스 미연결)
  // =========================================================================
  {
    cardId: 'mul3-03',
    unitId: '3-2-1',
    badgeText: '1차시 영상',
    title: '123 × 3 (세×한 · 올림 없음)',
    bridgeNote: '1차시 쇼츠: 일→십→백 순서로 369가 완성되는 세로셈을 확인해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by1_no_carry' },
  },
  {
    cardId: 'mul3-04',
    unitId: '3-2-1',
    badgeText: '2차시 영상',
    title: '216 × 3 (일의 자리 올림)',
    bridgeNote: '2차시 쇼츠: 6×3=18의 올림 1이 십의 자리 계산 뒤 합쳐지는 장면을 봐요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by1_carry1' },
  },
  {
    cardId: 'mul3-05',
    unitId: '3-2-1',
    badgeText: '3차시 영상',
    title: '368 × 4 (십/백의 자리 올림)',
    bridgeNote: '3차시 쇼츠: 도미노 연속 올림으로 천의 자리까지 점프해 1472를 완성해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by1_carry2' },
  },
  {
    cardId: 'mul3-07',
    unitId: '3-2-1',
    badgeText: '4차시 영상',
    title: '30 × 70 (몇십 × 몇십)',
    bridgeNote: '4차시 쇼츠: 0 두 개를 먼저 일·십 자리에 깔고 3×7=21을 앞에 붙이는 비법을 봐요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_tens_x_tens' },
  },
  {
    cardId: 'mul3-10',
    unitId: '3-2-1',
    badgeText: '5차시 영상',
    title: '24 × 30 (몇십몇 × 몇십)',
    bridgeNote: '5차시 쇼츠: 30의 0 하나를 먼저 깔고 24×3을 한 칸 왼쪽에 쓰는 원리예요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by2_x_tens' },
  },
  {
    cardId: 'mul3-08',
    unitId: '3-2-1',
    badgeText: '6차시 영상',
    title: '4 × 13 (몇 × 몇십몇)',
    bridgeNote: '6차시 쇼츠: 3×4=12(올림 1) 후 1×4=4에 올림 1을 더해 한 줄로 52를 완성하는 과정을 봐요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_1by2_split' },
  },
  {
    cardId: 'mul3-11',
    unitId: '3-2-1',
    badgeText: '7차시 영상',
    title: '21 × 13 (두×두 · 올림 없음)',
    bridgeNote: '7차시 영상: 올림 없이 1층 63 + 2층 210이 합쳐져 273이 되는 세로셈을 확인해요.',
    target: { kind: 'mul_bible', numA: 21, numB: 13, lockedTitle: '21 × 13 (두×두 · 올림 없음)' },
  },
  {
    cardId: 'mul3-12',
    unitId: '3-2-1',
    badgeText: '8차시 영상',
    title: '16 × 12 (두×두 · 올림 한 번)',
    bridgeNote: '8차시 쇼츠: 16×12 예시로 1층 올림 1회 + 2층 0 벽돌 + 덧셈 합체를 익혀요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by2_ones_carry' },
  },
  {
    cardId: 'mul3-13',
    unitId: '3-2-1',
    badgeText: '9차시 영상',
    title: '48 × 96 (두×두 · 올림 여러 번)',
    bridgeNote: '9차시 영상: 1·2층 여러 번 받아올림과 덧셈 올림까지 48×96 세로셈으로 확인해요.',
    target: { kind: 'mul_bible', numA: 48, numB: 96, lockedTitle: '48 × 96 (두×두 · 올림 여러 번)' },
  },
  {
    cardId: 'mul3-06',
    unitId: '3-2-1',
    badgeText: '10차시 영상',
    title: '304 × 5 (0이 있는 곱셈)',
    bridgeNote: '10차시 쇼츠: 가운데 0×5=0일 때도 올라온 2를 끌어내려 1520을 지키는 장면을 봐요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by1_mid_zero' },
  },

  // =========================================================================
  // 3-2-2 나눗셈 단원 (01, 04~10만 영상 연동 — 개념카드 숫자 일치 및 개념 내장)
  // =========================================================================
  {
    cardId: 'div-06',
    unitId: '3-2-2',
    badgeText: '개념 영상',
    title: '13 ÷ 4 (몫과 나머지 · 세로로 쓰기)',
    bridgeNote: '13÷4=3…1! 가로셈의 몫 3과 나머지 1이 세로셈 어느 자리에 오는지 영상으로 확인해요.',
    target: {
      kind: 'div_bible',
      dividend: 13,
      divisor: 4,
      lockedTitle: '13 ÷ 4 (몫과 나머지 세로식)',
      suppressUnderQTrap: true,
      conceptMode: 'remainder_intro',
    },
  },
  {
    cardId: 'div-03',
    unitId: '3-2-2',
    badgeText: '핵심 영상',
    title: '48 ÷ 2 (두÷한 · 내림× · 나머지×)',
    bridgeNote: '곱셈처럼 일의 자리부터 나누면 경보+꿀밤! 큰 자리(4÷2=2)부터 출발해 24를 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 48,
      divisor: 2,
      lockedTitle: '48 ÷ 2 (내림 없는 세로셈)',
      suppressUnderQTrap: true,
      trapMode: 'order_right_first',
    },
  },
  {
    cardId: 'div-04',
    unitId: '3-2-2',
    badgeText: '끝판왕 영상',
    title: '74 ÷ 3 (두÷한 · 내림○ · 나머지○)',
    bridgeNote: '14÷3에서 몫을 작게 적으면 나머지 경보+꿀밤! 14÷3=4…나머지 2까지 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 74,
      divisor: 3,
      lockedTitle: '74 ÷ 3 (두÷한 내림·나머지 끝판왕)',
    },
  },
  {
    cardId: 'div-09',
    unitId: '3-2-2',
    badgeText: '핵심 영상',
    title: '486 ÷ 2 (세 자리 몫 · 내림×)',
    bridgeNote: '일의 자리부터 거꾸로 풀면 경보+꿀밤! 백(4÷2=2)→십(8÷2=4)→일(6÷2=3)로 243을 구해요.',
    target: {
      kind: 'div_bible',
      dividend: 486,
      divisor: 2,
      lockedTitle: '486 ÷ 2 (세 자리 ÷ 한 자리)',
      suppressUnderQTrap: true,
      trapMode: 'order_right_first',
    },
  },
  {
    cardId: 'div-3by1-full',
    unitId: '3-2-2',
    badgeText: '끝판왕 영상',
    title: '746 ÷ 3 (세 자리 몫 · 내림○·나머지○)',
    bridgeNote: '26÷3에서 몫을 작게 적으면 경보+꿀밤! 연속 내림 뒤 248…2를 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 746,
      divisor: 3,
      lockedTitle: '746 ÷ 3 (세÷한 내림·나머지 끝판왕)',
    },
  },
  {
    cardId: 'div-two-digit-q',
    unitId: '3-2-2',
    badgeText: '함정 영상',
    title: '246 ÷ 3 (세÷한 · 두 자리 몫!)',
    bridgeNote: '백의 자리 2 위에 8을 쓰면 경보+꿀밤! 한 칸 옆 십의 자리(24÷3=8)부터 시작해 82를 만들어요.',
    target: {
      kind: 'div_bible',
      dividend: 246,
      divisor: 3,
      lockedTitle: '246 ÷ 3 (두 자리 몫 함정)',
      suppressUnderQTrap: true,
      trapMode: 'leading_skip',
    },
  },
  {
    cardId: 'div-10',
    unitId: '3-2-2',
    badgeText: '경광등 영상',
    title: '612 ÷ 3 (몫의 중간에 0!)',
    bridgeNote: '1<3이라 못 나눌 때 0을 빼먹으면 24?! 경광등 뒤 0 벽돌을 쿵 채워 204를 지켜요.',
    target: {
      kind: 'div_bible',
      dividend: 612,
      divisor: 3,
      lockedTitle: '612 ÷ 3 (몫 중간 0 함정)',
      conceptMode: 'mid_zero_trap',
    },
  },
  {
    cardId: 'div-05',
    unitId: '3-2-2',
    badgeText: '경광등 영상',
    title: '641 ÷ 2 (몫의 끝에 0!)',
    bridgeNote: '끝의 1을 2로 못 나눈다고 32…1로 끝내면 대참사! 끝자리 몫 ‘0’을 꼭 써서 320…1!',
    target: {
      kind: 'div_bible',
      dividend: 641,
      divisor: 2,
      lockedTitle: '641 ÷ 2 (몫 끝 0 함정)',
      conceptMode: 'end_zero_trap',
    },
  },

  // =========================================================================
  // 3-1-4 (1~5차시 영상 연결 — 06·07·09 및 미사용 카드 제외)
  // =========================================================================
  {
    cardId: 'mul3_1-02',
    unitId: '3-1-4',
    badgeText: '1차시 영상',
    title: '20 × 4 (몇십 × 몇)',
    bridgeNote: '20×4의 일의 자리 0과 십의 자리 2×4=8 계산 흐름을 세로셈으로 확인해요.',
    target: { kind: 'mul_bible', numA: 20, numB: 4, lockedTitle: '20 × 4 (몇십×몇 기초)' },
  },
  {
    cardId: 'mul3_1-05',
    unitId: '3-1-4',
    badgeText: '2차시 영상',
    title: '21 × 4 (두×한 · 올림 없음)',
    bridgeNote: '오른쪽 일의 자리(1×4=4)부터 왼쪽(2×4=8)으로 차례대로 적어요.',
    target: { kind: 'mul_bible', numA: 21, numB: 4, lockedTitle: '21 × 4 (세로셈 기본)' },
  },
  {
    cardId: 'mul3_1-07',
    unitId: '3-1-4',
    badgeText: '3차시 영상',
    title: '41 × 3 (십의 자리 올림)',
    bridgeNote: '십의 자리 4×3=12가 백의 자리까지 넘어가는 모습을 바로 확인해요.',
    target: { kind: 'mul_bible', numA: 41, numB: 3, lockedTitle: '41 × 3 (백의 자리 돌파)' },
  },
  {
    cardId: 'mul3_1-08',
    unitId: '3-1-4',
    badgeText: '4차시 영상',
    title: '16 × 3 (일의 자리 올림)',
    bridgeNote: '3×6=18의 1을 아래에 쓰면 안 돼요! 제이맨이 직접 십의 자리 위로 올린 뒤 꿀밤으로 합체해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by1_carry_ones' },
  },
  {
    cardId: 'mul3_1-10',
    unitId: '3-1-4',
    badgeText: '5차시 영상',
    title: '58 × 4 (올림 여러 번)',
    bridgeNote: '4×8=32의 3을 아래에 쓰지 않고 제이맨이 직접 위로 올린 뒤 20+3=23을 완성해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by1_double_carry' },
  },

  // =========================================================================
  // 3-1-3 (나눗셈 기초 ↔ 세로셈 연결)
  // =========================================================================
  {
    cardId: 'div3_1-01',
    unitId: '3-1-3',
    badgeText: '기초 영상',
    title: '12 ÷ 4 (뺄셈→나눗셈)',
    bridgeNote: '12에서 4를 3번 빼서 0이 되는 나눗셈의 탄생을 세로셈으로 확인해요.',
    target: { kind: 'div_bible', dividend: 12, divisor: 4, lockedTitle: '12 ÷ 4 (나눗셈 탄생)', suppressUnderQTrap: true },
  },
  {
    cardId: 'div3_1-02',
    unitId: '3-1-3',
    badgeText: '기초 영상',
    title: '12 ÷ 3 (똑같이 나누기)',
    bridgeNote: '12÷3=4의 세로셈과 3×4=12 검산 관계를 움직임으로 확인해요.',
    target: { kind: 'div_bible', dividend: 12, divisor: 3, lockedTitle: '12 ÷ 3 (똑같이 나누기)', suppressUnderQTrap: true },
  },
  {
    cardId: 'div3_1-05',
    unitId: '3-1-3',
    badgeText: '기초 영상',
    title: '15 ÷ 3 (나눗셈 이름표)',
    bridgeNote: '안쪽 15, 바깥 3, 위쪽 몫 5의 자리를 세로셈 무대에서 바로 확인해요.',
    target: { kind: 'div_bible', dividend: 15, divisor: 3, lockedTitle: '15 ÷ 3 (세로셈 자리)', suppressUnderQTrap: true },
  },
  {
    cardId: 'div3_1-07',
    unitId: '3-1-3',
    badgeText: '영상 연결',
    title: '24 ÷ 6 (빼기로 몫 찾기)',
    bridgeNote: '6을 몇 번 빼서 0이 되는지 세로셈과 금빛 검산으로 한눈에 확인해요.',
    target: { kind: 'div_bible', dividend: 24, divisor: 6, lockedTitle: '24 ÷ 6 (나누기 검산)', suppressUnderQTrap: true },
  },
  {
    cardId: 'div3_1-09',
    unitId: '3-1-3',
    badgeText: '구구단 영상',
    title: '42 ÷ 6 (구구단 거꾸로 몫)',
    bridgeNote: '6×7=42를 찾아 몫 7을 쓰고 나머지 0까지 확인하는 장면을 봐요.',
    target: { kind: 'div_bible', dividend: 42, divisor: 6, lockedTitle: '42 ÷ 6 (구구단 치트키)', suppressUnderQTrap: true },
  },
  {
    cardId: 'div3_1-11',
    unitId: '3-1-3',
    badgeText: '경광등 영상',
    title: '36 ÷ 4 (틀린 몫 경광등!)',
    bridgeNote: '36÷4에 몫 8을 적으면 왜 나머지 경광등이 울리는지 직접 체험해요.',
    target: { kind: 'div_bible', dividend: 36, divisor: 4, lockedTitle: '36 ÷ 4 (틀린 몫 경광등)' },
  },
  {
    cardId: 'div3_1-16',
    unitId: '3-1-3',
    badgeText: '보스 영상',
    title: '56 ÷ 8 (보스전 1단계)',
    bridgeNote: '보스 문제 56÷8=7의 세로셈 몫 찾기와 금빛 검산을 바로 확인해요.',
    target: { kind: 'div_bible', dividend: 56, divisor: 8, lockedTitle: '56 ÷ 8 (보스 1단계)', suppressUnderQTrap: true },
  },
];

const CARD_VIDEO_LINK_MAP = new Map<string, CardVideoLink>(
  LINKS_LIST.map((item) => [item.cardId, item])
);

export function getVideoLinkForCard(cardId: string): CardVideoLink | null {
  return CARD_VIDEO_LINK_MAP.get(cardId) ?? null;
}

export function getVideoLinkForQueryParam(rawCode: string | null): CardVideoLink | null {
  if (!rawCode) return null;
  const resolvedCardId = resolveCardIdFromVideoQuery(rawCode);
  return CARD_VIDEO_LINK_MAP.get(resolvedCardId) ?? null;
}

export function getUnitLessonShorts(unitId: UnitId): UnitLessonShortItem[] {
  if (unitId === '3-2-1') {
    const items: UnitLessonShortItem[] = MUL_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'mul_lesson', lessonId: l.id },
    }));
    items.push({
      id: 'mul_bible_98x67',
      shortLabel: '끝판왕',
      problemLabel: '98 × 67',
      title: '98 × 67 (곱셈 바이블 완전판)',
      target: { kind: 'mul_bible', numA: 98, numB: 67 },
      isBoss: true,
    });
    return items;
  }

  if (unitId === '3-2-2') {
    const items: UnitLessonShortItem[] = DIV_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'div_lesson', lessonId: l.id },
    }));
    items.push({
      id: 'div_bible_857d3',
      shortLabel: '끝판왕',
      problemLabel: '857 ÷ 3',
      title: '857 ÷ 3 (나눗셈 바이블 끝판왕)',
      target: { kind: 'div_bible', dividend: 857, divisor: 3 },
      isBoss: true,
    });
    return items;
  }

  return [];
}

export interface VideoCatalogItem {
  id: string;
  unitTag: '3-2-1' | '3-2-2' | '3-1';
  category: 'bible' | 'lesson' | 'card';
  opType: 'mul' | 'div';
  badge: string;
  equation: string;
  answerHint: string;
  title: string;
  summary: string;
  target: CardVideoTarget;
}

export const VIDEO_CATALOG: readonly VideoCatalogItem[] = [
  // =========================================================================
  // 1. 끝판왕 바이블 (곱셈 98×67 · 나눗셈 857÷3)
  // =========================================================================
  {
    id: 'cat_mul_bible_98x67',
    unitTag: '3-2-1',
    category: 'bible',
    opType: 'mul',
    badge: '끝판왕 바이블',
    equation: '98 × 67',
    answerHint: '= 6566',
    title: '98 × 67 곱셈 끝판왕',
    summary: '1·2층 모든 받아올림, 백·천 자리 넘침, 금빛 덧셈 올림까지 1편 총정리!',
    target: { kind: 'mul_bible', numA: 98, numB: 67, lockedTitle: '98 × 67 (곱셈 바이블 끝판왕)' },
  },
  {
    id: 'cat_div_bible_857d3',
    unitTag: '3-2-2',
    category: 'bible',
    opType: 'div',
    badge: '끝판왕 바이블',
    equation: '857 ÷ 3',
    answerHint: '= 285 … 2',
    title: '857 ÷ 3 나눗셈 끝판왕',
    summary: '큰 자리 시작, 내림 엘리베이터, 나머지 함정과 금빛 검산까지 완전 정복!',
    target: { kind: 'div_bible', dividend: 857, divisor: 3, lockedTitle: '857 ÷ 3 (나눗셈 바이블 끝판왕)' },
  },

  // =========================================================================
  // 2. 3-2 곱셈 교과서 차시
  // =========================================================================
  ...MUL_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '3-2-1',
      category: 'lesson',
      opType: 'mul',
      badge: `차시 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'mul_lesson', lessonId: l.id },
    };
  }),

  // =========================================================================
  // 3. 3-2 나눗셈 교과서 차시 ①~⑧
  // =========================================================================
  ...DIV_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '3-2-2',
      category: 'lesson',
      opType: 'div',
      badge: `차시 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'div_lesson', lessonId: l.id },
    };
  }),

  // =========================================================================
  // 4. 개념카드 연동 대표 문제 쇼츠 (중복 문제 제거, 27×34 미포함)
  // =========================================================================
  {
    id: 'cat_card_23x3',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '선수학습',
    equation: '23 × 3',
    answerHint: '= 69',
    title: '23 × 3 올림 없는 세로셈',
    summary: '일의 자리 3×3 → 십의 자리 2×3 순서로 점프하며 곱해요.',
    target: { kind: 'mul_bible', numA: 23, numB: 3, lockedTitle: '23 × 3 (올림 없음)' },
  },
  {
    id: 'cat_card_24x3',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '함정 탈출',
    equation: '24 × 3',
    answerHint: '= 72',
    title: '24 × 3 곱하고 올림수 더하기',
    summary: '십의 자리 2×3을 먼저 곱한 뒤 올림 1을 꿀밤으로 합쳐요.',
    target: { kind: 'mul_bible', numA: 24, numB: 3, lockedTitle: '24 × 3 (올림수 합체)' },
  },
  {
    id: 'cat_card_13x4',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '원리 연결',
    equation: '13 × 4',
    answerHint: '= 52',
    title: '13 × 4 쪼개기 세로셈',
    summary: '4×3과 4×10이 세로셈에서 한 층으로 합쳐지는 과정을 봐요.',
    target: { kind: 'mul_bible', numA: 13, numB: 4, lockedTitle: '13 × 4 (세로셈 확인)' },
  },
  {
    id: 'cat_card_23x14',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '0 벽돌 함정',
    equation: '23 × 14',
    answerHint: '= 322',
    title: '23 × 14 2층 자리 밀기',
    summary: '둘째 줄에 왜 일의 자리 0 벽돌을 깔아야 하는지 경광등으로 배워요.',
    target: { kind: 'mul_bible', numA: 23, numB: 14, lockedTitle: '23 × 14 (2층 0 벽돌)' },
  },
  {
    id: 'cat_card_48x26',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '빗금 구분',
    equation: '48 × 26',
    answerHint: '= 1248',
    title: '48 × 26 1·2층 올림 지우기',
    summary: '1층 올림을 쓰고 빗금(/)으로 지운 뒤 2층 올림과 구분해요.',
    target: { kind: 'mul_bible', numA: 48, numB: 26, lockedTitle: '48 × 26 (1·2층 올림 구분)' },
  },
  {
    id: 'cat_card_49x21',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '어림 검산',
    equation: '49 × 21',
    answerHint: '= 1029',
    title: '49 × 21 어림과 세로셈',
    summary: '50×20=1000 어림과 실제 세로셈 결과를 비교해요.',
    target: { kind: 'mul_bible', numA: 49, numB: 21, lockedTitle: '49 × 21 (세로셈 확인)' },
  },
  {
    id: 'cat_card_92x75',
    unitTag: '3-2-1',
    category: 'card',
    opType: 'mul',
    badge: '최대 곱 도전',
    equation: '92 × 75',
    answerHint: '= 6900',
    title: '92 × 75 가장 큰 곱',
    summary: '수 카드 퍼즐 우승 식 92×75=6900을 2층 세로셈으로 풀어요.',
    target: { kind: 'mul_bible', numA: 92, numB: 75, lockedTitle: '92 × 75 (최대 곱)' },
  },
  {
    id: 'cat_card_23d4',
    unitTag: '3-2-2',
    category: 'card',
    opType: 'div',
    badge: '경광등 함정',
    equation: '23 ÷ 4',
    answerHint: '= 5 … 3',
    title: '23 ÷ 4 나머지 < 나누는 수',
    summary: '몫을 4로 쓰면 나머지 7이 남아 경광등! 5…3으로 고쳐요.',
    target: { kind: 'div_bible', dividend: 23, divisor: 4, lockedTitle: '23 ÷ 4 (나머지 철칙)' },
  },
  {
    id: 'cat_card_24d4',
    unitTag: '3-2-2',
    category: 'card',
    opType: 'div',
    badge: '나머지 0',
    equation: '24 ÷ 4',
    answerHint: '= 6',
    title: '24 ÷ 4 나누어떨어짐',
    summary: '4×6=24를 빼서 마지막 나머지가 0이 되는 깔끔 클리어 장면이에요.',
    target: { kind: 'div_bible', dividend: 24, divisor: 4, lockedTitle: '24 ÷ 4 (나머지 0)', suppressUnderQTrap: true },
  },
  {
    id: 'cat_card_19d4',
    unitTag: '3-2-2',
    category: 'card',
    opType: 'div',
    badge: '금빛 검산',
    equation: '19 ÷ 4',
    answerHint: '= 4 … 3',
    title: '19 ÷ 4 금빛 검산 치트키',
    summary: '4×4+3=19가 금빛으로 반짝이며 확인되는 검산 장면을 봐요.',
    target: { kind: 'div_bible', dividend: 19, divisor: 4, lockedTitle: '19 ÷ 4 (금빛 검산)', suppressUnderQTrap: true },
  },
  {
    id: 'cat_card31_20x4',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 1차시',
    equation: '20 × 4',
    answerHint: '= 80',
    title: '20 × 4 몇십 × 몇',
    summary: '일의 자리 0과 십의 자리 2×4=8의 자리 맞춤을 확인해요.',
    target: { kind: 'mul_bible', numA: 20, numB: 4, lockedTitle: '20 × 4 (몇십×몇)' },
  },
  {
    id: 'cat_card31_21x4',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 2차시',
    equation: '21 × 4',
    answerHint: '= 84',
    title: '21 × 4 올림 없는 두×한',
    summary: '오른쪽 일의 자리(1×4=4)부터 왼쪽(2×4=8)으로 차례대로 적어요.',
    target: { kind: 'mul_bible', numA: 21, numB: 4, lockedTitle: '21 × 4 (세로셈 기본)' },
  },
  {
    id: 'cat_card31_41x3',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 3차시',
    equation: '41 × 3',
    answerHint: '= 123',
    title: '41 × 3 십의 자리 올림',
    summary: '십의 자리 4×3=12가 백의 자리까지 넘어가는 모습을 바로 확인해요.',
    target: { kind: 'mul_bible', numA: 41, numB: 3, lockedTitle: '41 × 3 (백의 자리 돌파)' },
  },
  {
    id: 'cat_card31_16x3',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 4차시',
    equation: '16 × 3',
    answerHint: '= 48',
    title: '16 × 3 일의 자리 올림',
    summary: '3×6=18의 1을 아래에 쓰지 않고 제이맨이 직접 십의 자리 위로 올려 꿀밤 합체해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by1_carry_ones' },
  },
  {
    id: 'cat_card31_58x4',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 5차시',
    equation: '58 × 4',
    answerHint: '= 232',
    title: '58 × 4 올림 여러 번',
    summary: '4×8=32의 3을 아래에 쓰지 않고 직접 위로 올려 20+3=23으로 완성해요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_2by1_double_carry' },
  },
  {
    id: 'cat_card31_12d4',
    unitTag: '3-1',
    category: 'card',
    opType: 'div',
    badge: '3-1 기초',
    equation: '12 ÷ 4',
    answerHint: '= 3',
    title: '12 ÷ 4 나눗셈의 탄생',
    summary: '12에서 4를 3번 빼서 0이 되는 나눗셈 기본을 봐요.',
    target: { kind: 'div_bible', dividend: 12, divisor: 4, lockedTitle: '12 ÷ 4 (나눗셈 기초)', suppressUnderQTrap: true },
  },
  {
    id: 'cat_card31_42d6',
    unitTag: '3-1',
    category: 'card',
    opType: 'div',
    badge: '3-1 구구단',
    equation: '42 ÷ 6',
    answerHint: '= 7',
    title: '42 ÷ 6 구구단 거꾸로 몫',
    summary: '6×7=42를 찾아 몫 7을 쓰고 나머지 0까지 확인해요.',
    target: { kind: 'div_bible', dividend: 42, divisor: 6, lockedTitle: '42 ÷ 6 (구구단 치트키)', suppressUnderQTrap: true },
  },
  {
    id: 'cat_card31_36d4',
    unitTag: '3-1',
    category: 'card',
    opType: 'div',
    badge: '3-1 경광등',
    equation: '36 ÷ 4',
    answerHint: '= 9',
    title: '36 ÷ 4 틀린 몫 경광등',
    summary: '몫 8을 적으면 왜 나머지 4 경광등이 울리는지 체험해요.',
    target: { kind: 'div_bible', dividend: 36, divisor: 4, lockedTitle: '36 ÷ 4 (틀린 몫 경광등)' },
  },
  {
    id: 'cat_card31_56d8',
    unitTag: '3-1',
    category: 'card',
    opType: 'div',
    badge: '3-1 보스',
    equation: '56 ÷ 8',
    answerHint: '= 7',
    title: '56 ÷ 8 보스전 1단계',
    summary: '보스 문제 56÷8=7의 세로셈과 금빛 검산을 바로 확인해요.',
    target: { kind: 'div_bible', dividend: 56, divisor: 8, lockedTitle: '56 ÷ 8 (보스 1단계)', suppressUnderQTrap: true },
  },
];

