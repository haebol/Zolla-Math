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
  // 3-2-2 나눗셈 단원 (교과서 차시 ①~⑧ + 끝판왕 바이블 857÷3)
  // =========================================================================
  {
    cardId: 'div-01',
    unitId: '3-2-2',
    badgeText: '차시 ① 영상',
    title: '60 ÷ 3 (끝자리 0까지 완성!)',
    bridgeNote: '차시 ① 쇼츠: 6÷3=2 뒤 일의 자리 0까지 빠뜨리지 않고 몫 20을 완성해요.',
    target: { kind: 'div_lesson', lessonId: 'div_tens_exact' },
  },
  {
    cardId: 'div-02',
    unitId: '3-2-2',
    badgeText: '차시 ② 영상',
    title: '50 ÷ 2 (남은 10원 쪼개기)',
    bridgeNote: '차시 ② 쇼츠: 십의 자리 남은 1이 내려온 0과 만나 10으로 합체하는 장면을 봐요.',
    target: { kind: 'div_lesson', lessonId: 'div_tens_split' },
  },
  {
    cardId: 'div-03',
    unitId: '3-2-2',
    badgeText: '차시 ③ 영상',
    title: '48 ÷ 2 (큰 자리부터 세로셈)',
    bridgeNote: '차시 ③ 쇼츠: 곱셈과 반대로 왼쪽 큰 자리(4÷2)부터 출발해 24를 완성해요.',
    target: { kind: 'div_lesson', lessonId: 'div_2by1_exact' },
  },
  {
    cardId: 'div-04',
    unitId: '3-2-2',
    badgeText: '차시 ④ 영상',
    title: '52 ÷ 2 (내림 엘리베이터 합체!)',
    bridgeNote: '차시 ④ 쇼츠: 남은 1과 내려온 2가 엘리베이터에서 12로 합체해 26이 돼요.',
    target: { kind: 'div_lesson', lessonId: 'div_2by1_regroup' },
  },
  {
    cardId: 'div-05',
    unitId: '3-2-2',
    badgeText: '경광등 영상',
    title: '60 ÷ 3 (줄맞춤 & 끝 0 함정!)',
    bridgeNote: '차시 ① 쇼츠: 끝자리 0을 안 적고 2라고 쓰면 왜 경광등이 울리는지 직접 봐요.',
    target: { kind: 'div_lesson', lessonId: 'div_tens_exact' },
  },
  {
    cardId: 'div-06',
    unitId: '3-2-2',
    badgeText: '차시 ⑤ 영상',
    title: '47 ÷ 3 (나머지 있는 나눗셈)',
    bridgeNote: '차시 ⑤ 쇼츠: 나머지 2가 나누는 수 3보다 작을 때까지 나누고 금빛 검산까지 끝내요.',
    target: { kind: 'div_lesson', lessonId: 'div_2by1_remainder' },
  },
  {
    cardId: 'div-07',
    unitId: '3-2-2',
    badgeText: '경광등 영상',
    title: '23 ÷ 4 (나머지 < 나누는 수 철칙!)',
    bridgeNote: '몫을 4로 적어 나머지 7이 남았을 때 경광등이 켜지고 5…3으로 고치는 장면을 봐요.',
    target: { kind: 'div_bible', dividend: 23, divisor: 4, lockedTitle: '23 ÷ 4 (나머지 < 나누는 수)' },
  },
  {
    cardId: 'div-08',
    unitId: '3-2-2',
    badgeText: '핵심 영상',
    title: '24 ÷ 4 (나누어떨어짐 · 나머지 0)',
    bridgeNote: '4×6=24를 빼서 마지막 나머지가 0이 되는 깔끔 클리어 장면을 봐요.',
    target: {
      kind: 'div_bible',
      dividend: 24,
      divisor: 4,
      lockedTitle: '24 ÷ 4 (나머지 0 클리어)',
      suppressUnderQTrap: true,
    },
  },
  {
    cardId: 'div-09',
    unitId: '3-2-2',
    badgeText: '차시 ⑥ 영상',
    title: '486 ÷ 2 (세 자리 ÷ 한 자리)',
    bridgeNote: '차시 ⑥ 쇼츠: 백→십→일 3층 계단을 한 칸씩 내려와 세 자리 몫 243을 구해요.',
    target: { kind: 'div_lesson', lessonId: 'div_3by1_exact' },
  },
  {
    cardId: 'div-10',
    unitId: '3-2-2',
    badgeText: '차시 ⑧ 영상',
    title: '619 ÷ 3 (몫 중간 0 벽돌 함정!)',
    bridgeNote: '차시 ⑧ 쇼츠: 십의 자리를 못 나눌 때 빈칸이 아니라 0 벽돌을 꼭 적어야 해요.',
    target: { kind: 'div_lesson', lessonId: 'div_3by1_mid_zero' },
  },
  {
    cardId: 'div-11',
    unitId: '3-2-2',
    badgeText: '검산 영상',
    title: '19 ÷ 4 (금빛 검산 치트키!)',
    bridgeNote: '나누는 수(4)×몫(4)+나머지(3)=19가 금빛으로 빛나며 확인되는 검산 장면을 봐요.',
    target: {
      kind: 'div_bible',
      dividend: 19,
      divisor: 4,
      lockedTitle: '19 ÷ 4 (금빛 검산 치트키)',
      suppressUnderQTrap: true,
    },
  },
  {
    cardId: 'div-13',
    unitId: '3-2-2',
    badgeText: '끝판왕 바이블',
    title: '857 ÷ 3 (나눗셈 전 내림·검산 마스터)',
    bridgeNote: '큰 자리 시작, 내림 엘리베이터, 나머지 함정과 금빛 검산까지 끝판왕 1편으로 정리해요.',
    target: { kind: 'div_bible', dividend: 857, divisor: 3 },
  },

  // =========================================================================
  // 3-1-4 (두 자리×한 자리 기초 연결)
  // =========================================================================
  {
    cardId: 'mul3_1-02',
    unitId: '3-1-4',
    badgeText: '기초 영상',
    title: '20 × 4 (몇십 × 몇)',
    bridgeNote: '20×4의 일의 자리 0과 십의 자리 2×4=8 계산 흐름을 세로셈으로 확인해요.',
    target: { kind: 'mul_bible', numA: 20, numB: 4, lockedTitle: '20 × 4 (몇십×몇 기초)' },
  },
  {
    cardId: 'mul3_1-03',
    unitId: '3-1-4',
    badgeText: '함정 영상',
    title: '50 × 4 (0이 2개 → 200!)',
    bridgeNote: '5×4=20에 50의 0이 더해져 200이 되는 자릿수를 세로셈으로 확인해요.',
    target: { kind: 'mul_bible', numA: 50, numB: 4, lockedTitle: '50 × 4 (끝자리 0 주의)' },
  },
  {
    cardId: 'mul3_1-04',
    unitId: '3-1-4',
    badgeText: '기초 영상',
    title: '12 × 3 (올림 없는 세로셈)',
    bridgeNote: '일의 자리 2×3=6, 십의 자리 1×3=3 순서로 점프해 36을 만들어요.',
    target: { kind: 'mul_bible', numA: 12, numB: 3, lockedTitle: '12 × 3 (올림 없음)' },
  },
  {
    cardId: 'mul3_1-05',
    unitId: '3-1-4',
    badgeText: '기초 영상',
    title: '21 × 4 (세로셈 기본)',
    bridgeNote: '오른쪽 일의 자리(1×4=4)부터 왼쪽(2×4=8)으로 차례대로 적어요.',
    target: { kind: 'mul_bible', numA: 21, numB: 4, lockedTitle: '21 × 4 (세로셈 기본)' },
  },
  {
    cardId: 'mul3_1-06',
    unitId: '3-1-4',
    badgeText: '함정 영상',
    title: '16 × 3 (오른쪽부터 시작!)',
    bridgeNote: '6×3=18의 올림 1 때문에 반드시 일의 자리부터 곱해야 하는 이유를 봐요.',
    target: { kind: 'mul_bible', numA: 16, numB: 3, lockedTitle: '16 × 3 (오른쪽부터!)' },
  },
  {
    cardId: 'mul3_1-07',
    unitId: '3-1-4',
    badgeText: '영상 연결',
    title: '41 × 3 (십의 자리 올림)',
    bridgeNote: '십의 자리 4×3=12가 백의 자리까지 넘어가는 모습을 바로 확인해요.',
    target: { kind: 'mul_bible', numA: 41, numB: 3, lockedTitle: '41 × 3 (백의 자리 돌파)' },
  },
  {
    cardId: 'mul3_1-08',
    unitId: '3-1-4',
    badgeText: '핵심 영상',
    title: '16 × 3 (일의 자리 올림)',
    bridgeNote: '6×3=18에서 올라간 1이 십의 자리 계산 뒤 합쳐지는 장면을 봐요.',
    target: { kind: 'mul_bible', numA: 16, numB: 3, lockedTitle: '16 × 3 (일의 자리 올림)' },
  },
  {
    cardId: 'mul3_1-09',
    unitId: '3-1-4',
    badgeText: '경광등 영상',
    title: '16 × 3 (곱하기 전 더하기 금지!)',
    bridgeNote: '올린 1을 먼저 더하면 왜 틀리는지 경광등 폭탄 체험으로 바로 확인해요.',
    target: { kind: 'mul_bible', numA: 16, numB: 3, lockedTitle: '16 × 3 (경광등 순서 함정)' },
  },
  {
    cardId: 'mul3_1-10',
    unitId: '3-1-4',
    badgeText: '핵심 영상',
    title: '58 × 4 (연속 올림 콤보)',
    bridgeNote: '8×4=32의 3과 5×4+3=23까지 연속 올림 과정을 움직임으로 봐요.',
    target: { kind: 'mul_bible', numA: 58, numB: 4, lockedTitle: '58 × 4 (연속 올림)' },
  },
  {
    cardId: 'mul3_1-11',
    unitId: '3-1-4',
    badgeText: '함정 영상',
    title: '35 × 6 (일의 자리 0 사수!)',
    bridgeNote: '5×6=30에서 일의 자리 0을 꼭 쓰고 3을 올려 210을 만드는 과정이에요.',
    target: { kind: 'mul_bible', numA: 35, numB: 6, lockedTitle: '35 × 6 (일의 자리 0)' },
  },
  {
    cardId: 'mul3_1-12',
    unitId: '3-1-4',
    badgeText: '검산 영상',
    title: '19 × 4 (세로셈 확인)',
    bridgeNote: '암산(80−4=76)과 세로셈(19×4=76) 결과가 똑같은지 비교해 봐요.',
    target: { kind: 'mul_bible', numA: 19, numB: 4, lockedTitle: '19 × 4 (세로셈 비교)' },
  },
  {
    cardId: 'mul3_1-16',
    unitId: '3-1-4',
    badgeText: '보스 영상',
    title: '48 × 7 (연속 올림 보스)',
    bridgeNote: '보스전 1단계 식 48×7=336을 세로셈 올림과 빗금으로 확인해요.',
    target: { kind: 'mul_bible', numA: 48, numB: 7, lockedTitle: '48 × 7 (보스전 1단계)' },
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
    badge: '3-1 기초',
    equation: '20 × 4',
    answerHint: '= 80',
    title: '20 × 4 몇십 × 몇',
    summary: '일의 자리 0과 십의 자리 2×4=8의 자리 맞춤을 확인해요.',
    target: { kind: 'mul_bible', numA: 20, numB: 4, lockedTitle: '20 × 4 (몇십×몇)' },
  },
  {
    id: 'cat_card31_50x4',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 함정',
    equation: '50 × 4',
    answerHint: '= 200',
    title: '50 × 4 끝자리 0 두 개',
    summary: '5×4=20에 50의 0이 더해져 200이 되는 자릿수를 확인해요.',
    target: { kind: 'mul_bible', numA: 50, numB: 4, lockedTitle: '50 × 4 (끝자리 0 주의)' },
  },
  {
    id: 'cat_card31_16x3',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 핵심',
    equation: '16 × 3',
    answerHint: '= 48',
    title: '16 × 3 일의 자리 올림',
    summary: '6×3=18에서 올라간 1을 1×3 뒤에 더하는 순서를 익혀요.',
    target: { kind: 'mul_bible', numA: 16, numB: 3, lockedTitle: '16 × 3 (일의 자리 올림)' },
  },
  {
    id: 'cat_card31_58x4',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 올림',
    equation: '58 × 4',
    answerHint: '= 232',
    title: '58 × 4 연속 올림 콤보',
    summary: '8×4=32의 3과 5×4+3=23까지 연속 올림 과정을 봐요.',
    target: { kind: 'mul_bible', numA: 58, numB: 4, lockedTitle: '58 × 4 (연속 올림)' },
  },
  {
    id: 'cat_card31_48x7',
    unitTag: '3-1',
    category: 'card',
    opType: 'mul',
    badge: '3-1 보스',
    equation: '48 × 7',
    answerHint: '= 336',
    title: '48 × 7 연속 올림 보스',
    summary: '3-1 곱셈 보스 식 48×7=336을 세로셈과 빗금으로 정리해요.',
    target: { kind: 'mul_bible', numA: 48, numB: 7, lockedTitle: '48 × 7 (연속 올림 보스)' },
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

