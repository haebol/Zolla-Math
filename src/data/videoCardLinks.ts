import { UnitId } from '../types/card';
import { MUL_CURRICULUM_LESSONS, MulLessonId } from './mulLessonConfigs';
import { DIV_CURRICULUM_LESSONS, DivLessonId } from './divLessonConfigs';
import { DEC_MUL_CURRICULUM_LESSONS, DecMulLessonId } from './decMulLessonConfigs';
import { DEC_DIV_CURRICULUM_LESSONS, DecDivLessonId } from './decDivLessonConfigs';
import { DEC_DIV6_2_CURRICULUM_LESSONS, DecDiv6_2LessonId } from './decDiv6_2LessonConfigs';
import { DEC_ADD_CURRICULUM_LESSONS, DecAddLessonId } from './decAddLessonConfigs';
import { FRAC_MUL_CURRICULUM_LESSONS, FracMulLessonId } from './fracMulLessonConfigs';
import { FRAC_DIV6_1_CURRICULUM_LESSONS, FracDiv6_1LessonId } from './fracDiv6_1LessonConfigs';
import { AddSubLessonId } from '../components/AddSubShortsPlayer';
import { AddSubExtraLessonId } from '../components/AddSubExtraShortsPlayer';
import { AddSubEarlyLessonId } from '../components/AddSubEarlyShortsPlayer';
import { resolveCardIdFromVideoQuery } from '../utils/videoQr';

export type CardVideoTarget =
  | { kind: 'mul_lesson'; lessonId: MulLessonId }
  | {
      kind: 'mul_bible';
      numA: number;
      numB: number;
      lockedTitle?: string;
      playbackSpeed?: number;
      normalSpeedOnCarryBonk?: boolean;
      skipFloor2ShiftTrap?: boolean;
    }
  | { kind: 'div_lesson'; lessonId: DivLessonId }
  | { kind: 'dec_mul_lesson'; lessonId: DecMulLessonId }
  | { kind: 'dec_div_lesson'; lessonId: DecDivLessonId }
  | { kind: 'dec_div6_2_lesson'; lessonId: DecDiv6_2LessonId }
  | { kind: 'dec_add_lesson'; lessonId: DecAddLessonId }
  | { kind: 'frac_mul_lesson'; lessonId: FracMulLessonId }
  | { kind: 'frac_div6_1_lesson'; lessonId: FracDiv6_1LessonId }
  | { kind: 'add_sub_lesson'; lessonId: AddSubLessonId }
  | { kind: 'add_sub_extra_lesson'; lessonId: AddSubExtraLessonId }
  | { kind: 'add_sub_early_lesson'; lessonId: AddSubEarlyLessonId }
  | {
      kind: 'div_bible';
      dividend: number;
      divisor: number;
      lockedTitle?: string;
      suppressUnderQTrap?: boolean;
      conceptMode?: 'remainder_intro' | 'mid_zero_trap' | 'end_zero_trap' | 'tens_zero_rem_trap';
      idleAtOnes?: boolean;
      carryFirstQuotient?: boolean;
      pinpointVariant?:
        | 'col_shift_8'
        | 'col_shift_tens'
        | 'thought_carry_under_q'
        | 'thought_carry_over_q'
        | 'bonk_blast_under_q'
        | 'tens_place_shift_two_digits'
        | 'end_zero_dark_alert';
      trapMode?:
        | 'auto'
        | 'none'
        | 'order_right_first'
        | 'leading_skip'
        | 'leading_skip_move'
        | 'skip_subtract_bring';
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
      trapMode: 'leading_skip_move',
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
    bridgeNote: '7-6을 안 빼고 오른쪽 4부터 먼저 내리면 경보+꿀밤! 7-6=1부터 뺀 뒤 14÷3=4…2를 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 74,
      divisor: 3,
      lockedTitle: '74 ÷ 3 (두÷한 내림·나머지 끝판왕)',
      suppressUnderQTrap: true,
      trapMode: 'skip_subtract_bring',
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
  // 4-1-3 곱셈과 나눗셈 — 1~7차시 & 함정(06, 05, 13) 영상 연동
  // =========================================================================
  {
    cardId: 'muldiv4-02',
    unitId: '4-1-3',
    badgeText: '1차시 영상',
    title: '143 × 20 (세 자리 × 몇십)',
    bridgeNote: '1차시 쇼츠: 20의 0 한 개를 먼저 일의 자리에 깔고, 남은 143×2=286을 한 칸 왼쪽 십·백·천 자리에 채워 2860을 완성해요!',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by_tens_143x20' },
  },
  {
    cardId: 'muldiv4-06',
    unitId: '4-1-3',
    badgeText: '함정 영상',
    title: '250 × 40 (끝 0 개수 함정 → 10000!)',
    bridgeNote: '원래 0 두 개만 보고 1000이라 쓰면 경광등! 25×4=100에서 0이 두 개 더 태어나요.',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by_bonus_zero_trap' },
  },
  {
    cardId: 'muldiv4-03',
    unitId: '4-1-3',
    badgeText: '2차시 영상',
    title: '213 × 23 (세×두 · 올림 없음)',
    bridgeNote: '2차시 영상: 올림 없이 일의 자리부터 차례로 점프해 1층 639 + 2층 4260(0 벽돌!) = 4899를 완성해요.',
    target: {
      kind: 'mul_bible',
      numA: 213,
      numB: 23,
      lockedTitle: '213 × 23 (세×두 · 올림 없음)',
      playbackSpeed: 1.5,
    },
  },
  {
    cardId: 'muldiv4-04',
    unitId: '4-1-3',
    badgeText: '3차시 영상',
    title: '248 × 37 (세×두 · 연속 올림)',
    bridgeNote: '3차시 영상: 1층 248×7=1736(올림 5·3) + 2층 248×30=7440(올림 2·1) + 덧셈 올림 1로 9176을 구해요.',
    target: {
      kind: 'mul_bible',
      numA: 248,
      numB: 37,
      lockedTitle: '248 × 37 (세×두 · 연속 올림)',
      playbackSpeed: 1.5,
    },
  },
  {
    cardId: 'muldiv4-05',
    unitId: '4-1-3',
    badgeText: '함정 영상',
    title: '304 × 26 (가운데 0 함정)',
    bridgeNote: '4×6=24의 올림 2가 0×6=0에서도 살아남아 1824가 되고, 2층 6080까지 0을 지키는 과정을 봐요.',
    target: {
      kind: 'mul_bible',
      numA: 304,
      numB: 26,
      lockedTitle: '304 × 26 (가운데 0 함정)',
      playbackSpeed: 1.3,
      normalSpeedOnCarryBonk: true,
      skipFloor2ShiftTrap: true,
    },
  },
  {
    cardId: 'muldiv4-09',
    unitId: '4-1-3',
    badgeText: '4차시 영상',
    title: '53 ÷ 12 (두÷두 · 큰 어림 몫 줄이기)',
    bridgeNote: '4차시 영상: “12를 10쯤으로 생각하면..” 어림 후 12×5=60>53 경광등! “비상! 60이 53보다 커졌어!” 꿀밤 뒤 12×4=48, 나머지 5 완성!',
    target: {
      kind: 'div_bible',
      dividend: 53,
      divisor: 12,
      lockedTitle: '53 ÷ 12 (두 ÷ 두 어림 몫 줄이기)',
      idleAtOnes: true,
      pinpointVariant: 'thought_carry_over_q',
    },
  },
  {
    cardId: 'muldiv4-07',
    unitId: '4-1-3',
    badgeText: '5차시 영상',
    title: '461 ÷ 90 (세 자리 ÷ 몇십)',
    bridgeNote: '5차시 영상: 몫 5를 백→십으로 옮길 때마다 경광등! “46 안에 90은 안 들어가요!” 후 일의 자리에 5를 놓고 461−450=나머지 11 완성!',
    target: {
      kind: 'div_bible',
      dividend: 461,
      divisor: 90,
      lockedTitle: '461 ÷ 90 (세 자리 ÷ 몇십)',
      idleAtOnes: true,
      pinpointVariant: 'col_shift_8',
    },
  },
  {
    cardId: 'muldiv4-10',
    unitId: '4-1-3',
    badgeText: '6차시 영상',
    title: '259 ÷ 32 (세÷두 · 몫 한 자리)',
    bridgeNote: '6차시 영상: 8을 십의 자리에 올리면 경광등! “25 안에 32는 안 들어가요!” 후 일의 자리에 8을 옮겨 259−256=나머지 3을 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 259,
      divisor: 32,
      lockedTitle: '259 ÷ 32 (세÷두 · 몫 한 자리)',
      idleAtOnes: true,
      pinpointVariant: 'col_shift_tens',
    },
  },
  {
    cardId: 'muldiv4-12',
    unitId: '4-1-3',
    badgeText: '7차시 영상',
    title: '600 ÷ 25 (세÷두 · 몫 두 자리)',
    bridgeNote: '7차시 영상: 몫 2를 일의 자리에 쓰면 경광등! “60÷25를 생각해” 후 2를 십의 자리로 옮겨 25·60 음영, 이어 “100÷25를 구해”로 24를 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 600,
      divisor: 25,
      lockedTitle: '600 ÷ 25 (세÷두 · 몫 두 자리)',
      idleAtOnes: true,
      suppressUnderQTrap: true,
      pinpointVariant: 'tens_place_shift_two_digits',
    },
  },
  {
    cardId: 'muldiv4-13',
    unitId: '4-1-3',
    badgeText: '함정 영상',
    title: '728 ÷ 36 (몫 일의 자리 0 함정)',
    bridgeNote: '십의 자리 2를 쓰고 72를 뺀 뒤 8을 내리면, 검정 엔딩 화면에서 경광등 2개 경보! “일의 자리가 비었어!” 후 0 카드를 채워 20…8 완성!',
    target: {
      kind: 'div_bible',
      dividend: 728,
      divisor: 36,
      lockedTitle: '728 ÷ 36 (몫 일의 자리 0 함정)',
      idleAtOnes: true,
      carryFirstQuotient: true,
      pinpointVariant: 'end_zero_dark_alert',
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

  // =========================================================================
  // 5-2-4 소수의 곱셈 (8개 핵심 세로셈·함정 차시 영상 연동)
  // =========================================================================
  {
    cardId: 'decmul-04',
    unitId: '5-2-4',
    badgeText: '1차시 영상',
    title: '0.4 × 3 (1보다 작은 소수 × 자연수)',
    bridgeNote: '4×3=12를 구한 뒤 0.4의 소수 1자리만큼 왼쪽 1칸 점프해 1.2를 완성해요.',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_04_x_3' },
  },
  {
    cardId: 'decmul-05',
    unitId: '5-2-4',
    badgeText: '2차시 영상',
    title: '2.4 × 3 (1보다 큰 소수 × 자연수)',
    bridgeNote: '4×3=12 올림 1 꿀밤 합체로 72를 만든 뒤, 소수 1칸 점을 찍어 7.2!',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_24_x_3' },
  },
  {
    cardId: 'decmul-06',
    unitId: '5-2-4',
    badgeText: '함정 영상',
    title: '2.5 × 3 (곱셈 세로셈 오른쪽 끝맞춤!)',
    bridgeNote: '덧셈처럼 소수점 줄맞춤하면 경광등! 오른쪽 끝숫자를 맞춰 곱해 7.5!',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_align_trap' },
  },
  {
    cardId: 'decmul-07',
    unitId: '5-2-4',
    badgeText: '3차시 영상',
    title: '6 × 0.5 (자연수 × 소수)',
    bridgeNote: '6×5=30을 구하고 1칸 점 3.0 찍은 뒤 끝 0을 삭제해 3을 완성해요.',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_6_x_05' },
  },
  {
    cardId: 'decmul-twofloor',
    unitId: '5-2-4',
    badgeText: '5차시 영상',
    title: '2.4 × 1.3 (소수 × 소수 2층 세로셈)',
    bridgeNote: '1층 72 + 2층 240(0 벽돌!) = 312! 소수 1+1=2칸 점 찍어 3.12 완성!',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_24_x_13' },
  },
  {
    cardId: 'decmul-10',
    unitId: '5-2-4',
    badgeText: '심화 영상',
    title: '1.2 × 0.04 (1칸 + 2칸 = 3칸 점프!)',
    bridgeNote: '12×4=48에서 1+2=3칸 왼쪽 점프! 모자란 빈칸에 주황 0을 채워 0.048!',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_12_x_004' },
  },
  {
    cardId: 'decmul-11',
    unitId: '5-2-4',
    badgeText: '함정 영상',
    title: '0.2 × 0.3 (빈자리 0 채우기 → 0.06)',
    bridgeNote: '0.6이라 쓰면 경광등! 1+1=2칸 점프해 빈칸에 0을 채워 0.06을 지켜요.',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_leading_zero_trap' },
  },
  {
    cardId: 'decmul-12',
    unitId: '5-2-4',
    badgeText: '함정 영상',
    title: '2.5 × 0.4 (1.00 찍고 → 끝 0 삭제!)',
    bridgeNote: '0을 먼저 지우면 0.01 대참사! 먼저 2칸 점 1.00 찍고 마지막에 끝 0 삭제!',
    target: { kind: 'dec_mul_lesson', lessonId: 'decmul_trailing_zero_trap' },
  },

  // =========================================================================
  // 6-1-3 소수의 나눗셈 (3~8차시 통합 세로셈·함정·어림 영상 연동)
  // =========================================================================
  {
    cardId: 'decdiv6_1-04',
    unitId: '6-1-3',
    badgeText: '3차시 영상',
    title: '25.2 ÷ 4 (소수점 위로 쏙 · 63❌→6.3⭕)',
    bridgeNote: '점 안 찍고 63이라 쓰면 경광등+꿀밤! 몫 위 소수점(.)을 수직으로 먼저 찍어 6.3을 완성해요.',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_25_2_d4' },
  },
  {
    cardId: 'decdiv6_1-06',
    unitId: '6-1-3',
    badgeText: '4차시 영상',
    title: '1.32 ÷ 4 (몫<1 · 3.3❌→0.33⭕)',
    bridgeNote: '앞 0을 빼먹고 3.3이라 쓰면 경광등! 1<4일 땐 일의 자리 0 벽돌과 점(.)으로 0.33 출발!',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_1_32_d4' },
  },
  {
    cardId: 'decdiv6_1-08',
    unitId: '6-1-3',
    badgeText: '함정 영상',
    title: '6.24 ÷ 3 (가운데 0 사수 · 2.8❌→2.08⭕)',
    bridgeNote: '2·4를 함께 내려 2.8이라 적으면 경광등+꿀밤! 못 나눈 2 위 0 벽돌을 채워 2.08을 지켜요.',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_6_24_d3' },
  },
  {
    cardId: 'decdiv6_1-10',
    unitId: '6-1-3',
    badgeText: '6차시 영상',
    title: '8.6 ÷ 4 (숨은 0 내려 2.15 완성)',
    bridgeNote: '나머지 2에서 멈추면 경광등! 8.6=8.60 숨은 0을 내려 20÷4=5까지 끝까지 나눠요.',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_8_6_d4' },
  },
  {
    cardId: 'decdiv6_1-12',
    unitId: '6-1-3',
    badgeText: '7차시 영상',
    title: '3 ÷ 4 (3.00 변신 → 0.75!)',
    bridgeNote: '점 없이 7.5❌ 쓰면 경광등! 3 뒤에 숨은 점과 00을 꺼내 3.00÷4=0.75를 완성해요.',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_3_d4' },
  },
  {
    cardId: 'decdiv6_1-13',
    unitId: '6-1-3',
    badgeText: '8차시 영상',
    title: '15.6 ÷ 3 (어림 5로 소수점 확정 → 5.2)',
    bridgeNote: '15÷3=5 어림을 무시하고 52❌ 쓰면 경광등! 어림값 5로 점 위치를 확정해 5.2 완성!',
    target: { kind: 'dec_div_lesson', lessonId: 'decdiv_15_6_d3' },
  },

  // =========================================================================
  // 6-2-2 소수의 나눗셈 (7개 핵심 소수점 이동·나머지·반올림 차시 영상 연동)
  // =========================================================================
  {
    cardId: 'decdiv-05',
    unitId: '6-2-2',
    badgeText: '4차시 영상',
    title: '1.25 ÷ 0.5 (소수점 똑같이 1칸 점프!)',
    bridgeNote: '나누는 수 0.5를 자연수 5로 1칸 옮기면 앞의 1.25도 똑같이 1칸 옮겨 12.5÷5=2.5!',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_1_25_d05' },
  },
  {
    cardId: 'decdiv-06',
    unitId: '6-2-2',
    badgeText: '함정 영상',
    title: '1.25 ÷ 0.5 (25 ❌ → 2.5 ⭕)',
    bridgeNote: '앞의 1.25를 2칸 옮겨 125÷5=25라 쓰면 경광등! 나누는 수 0.5 기준 딱 1칸만!',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_shift_mismatch_trap' },
  },
  {
    cardId: 'decdiv-07',
    unitId: '6-2-2',
    badgeText: '5차시 영상',
    title: '6 ÷ 0.4 (자연수 뒤 .0 깨워 60 ÷ 4!)',
    bridgeNote: '자연수 6 뒤에 숨은 .0을 깨워 0.4와 같이 1칸 옮긴 뒤 60÷4=15를 세로셈으로 완성해요.',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_6_d04' },
  },
  {
    cardId: 'decdiv-08',
    unitId: '6-2-2',
    badgeText: '함정 영상',
    title: '8.24 ÷ 0.4 (2.6 ❌ → 20.6 ⭕)',
    bridgeNote: '2<4라 못 나눌 때 일의 자리 0을 빼먹고 2.6이라 쓰면 경광등! 0 벽돌을 쿵 채워 20.6!',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_8_24_d04_trap' },
  },
  {
    cardId: 'decdiv-11',
    unitId: '6-2-2',
    badgeText: '6차시 영상',
    title: '8.5 ÷ 2.5 (몫 3 · 남는 양 1m!)',
    bridgeNote: '85÷25로 자연수 몫 3을 구하고, 남은 10에는 원래 소수점을 그대로 내려 1.0m(1m)를 구해요.',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_8_5_d25' },
  },
  {
    cardId: 'decdiv-12',
    unitId: '6-2-2',
    badgeText: '함정 영상',
    title: '4.7 ÷ 0.8 (나머지 7 ❌ → 0.7 ⭕)',
    bridgeNote: '47÷8에서 나머지를 7이라 쓰면 경광등! 옮기기 전 원래 소수점을 뚝 내려 0.7을 지켜요.',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_4_7_d08_trap' },
  },
  {
    cardId: 'decdiv-13',
    unitId: '6-2-2',
    badgeText: '7차시 영상',
    title: '5 ÷ 0.7 (7.14… → 반올림 약 7.1!)',
    bridgeNote: '50÷7=7.14… 끝없이 이어질 땐 소수 둘째 자리 4를 보고 버림해 약 7.1로 정리해요.',
    target: { kind: 'dec_div6_2_lesson', lessonId: 'decdiv62_5_d07_round' },
  },

  // =========================================================================
  // 4-2-3 소수의 덧셈과 뺄셈 (10개 핵심 세로셈·함정 차시 영상 연동)
  // =========================================================================
  {
    cardId: 'decadd-04',
    unitId: '4-2-3',
    badgeText: '1원칙 영상',
    title: '1.4 + 0.25 (소수점 세로 줄맞춤!)',
    bridgeNote: '덧셈·뺄셈은 무조건 소수점을 세로 일렬로 맞춘 뒤 빈칸에 0을 채워 1.40 + 0.25 = 1.65를 구해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_14_p_025' },
  },
  {
    cardId: 'decadd-05',
    unitId: '4-2-3',
    badgeText: '함정 영상',
    title: '1.4 + 0.25 (0.39 ❌ → 1.65 ⭕)',
    bridgeNote: '곱셈처럼 오른쪽 끝에 맞추면 0.39 대참사! 경광등+꿀밤으로 소수점 줄맞춤 1.65를 지켜요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_right_align_trap' },
  },
  {
    cardId: 'decadd-06',
    unitId: '4-2-3',
    badgeText: '기본 영상',
    title: '0.24 + 0.35 (소수점 자물쇠 줄맞춤!)',
    bridgeNote: '소수점을 자물쇠로 세로 일렬 고정한 뒤 .01(4+5=9) → .1(2+3=5) → 일(0) 순으로 0.59를 구해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_024_p_035' },
  },
  {
    cardId: 'decadd-07',
    unitId: '4-2-3',
    badgeText: '올림 영상',
    title: '0.7 + 0.8 (소수점 넘어 자연수 1 점프!)',
    bridgeNote: '소수 첫째 자리 7+8=15에서 0.1 10개는 자연수 1로 받아올림해 1.5를 완성해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_07_p_08' },
  },
  {
    cardId: 'decadd-08',
    unitId: '4-2-3',
    badgeText: '정리 영상',
    title: '1.35 + 0.65 (2.00 → 딱 자연수 2!)',
    bridgeNote: '도미노 받아올림으로 2.00을 구한 뒤 소수 맨 끝자리 0을 지워 딱 자연수 2로 정리해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_135_p_065' },
  },
  {
    cardId: 'decadd-09',
    unitId: '4-2-3',
    badgeText: '0채움 영상',
    title: '2.4 + 1.37 (2.40 변신 → 3.77!)',
    bridgeNote: '소수 칸 수가 다를 땐 짧은 2.4 뒤에 주황 0 벽돌을 채워 2.40 + 1.37 = 3.77을 완성해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_24_p_137' },
  },
  {
    cardId: 'decadd-10',
    unitId: '4-2-3',
    badgeText: '뺄셈 영상',
    title: '1.5 − 0.8 (자연수 0. 꼭 쓰기 → 0.7!)',
    bridgeNote: '5에서 8을 못 빼면 일의 자리 1을 빌려 15−8=7을 구하고, 남은 0과 소수점을 꼭 적어 0.7!',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_15_m_08' },
  },
  {
    cardId: 'decadd-11',
    unitId: '4-2-3',
    badgeText: '연쇄 영상',
    title: '3.2 − 1.45 (0 채우고 2·11·10 → 1.75!)',
    bridgeNote: '3.2 뒤에 주황 0 벽돌을 채워 3.20을 만든 뒤 연쇄 받아내림으로 1.75를 구해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_32_m_145' },
  },
  {
    cardId: 'decadd-12',
    unitId: '4-2-3',
    badgeText: '함정 영상',
    title: '3.2 − 1.45 (1.85 ❌ → 1.75 ⭕)',
    bridgeNote: '위 칸이 비었다고 5를 그대로 내려 1.85라 적으면 경광등! 0 벽돌을 채워 10−5=5!',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_drop_digit_trap' },
  },
  {
    cardId: 'decadd-13',
    unitId: '4-2-3',
    badgeText: '필살 영상',
    title: '3 − 1.45 (숨은 3.00 깨워 → 1.55!)',
    bridgeNote: '자연수 3 뒤 숨은 .00을 깨워 3.00을 만들고, 2·9·10 연쇄 받아내림으로 1.55를 완성해요.',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_3_m_145' },
  },
  {
    cardId: 'decadd-14',
    unitId: '4-2-3',
    badgeText: '함정 영상',
    title: '3 − 1.45 (2.45 ❌ → 1.55 ⭕)',
    bridgeNote: '3−1=2 뒤 .45를 그대로 붙여 2.45라 적으면 경광등+꿀밤! 1.00에서도 0.45를 꼭 빼야 1.55!',
    target: { kind: 'dec_add_lesson', lessonId: 'decadd_whole_sub_trap' },
  },

  // =========================================================================
  // 5-2-2 분수의 곱셈 (9개 핵심 약분·계산·함정 차시 영상 연동)
  // =========================================================================
  {
    cardId: 'fracmul-07',
    unitId: '5-2-2',
    badgeText: '핵심 영상',
    title: '5/12 × 8/15 (곱하기 전 미리 약분!)',
    bridgeNote: '그냥 곱하면 40/180 무거운 돌덩이! 곱하기 전에 X 약분하면 깃털처럼 2/9 1초 컷!',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_why_cancel' },
  },
  {
    cardId: 'fracmul-08',
    unitId: '5-2-2',
    badgeText: '기본 영상',
    title: '3/4 × 2 (자연수는 분자 위로 쏙!)',
    bridgeNote: '분모 4는 잠그고 자연수 2가 분자 위로 점프해 (3×2)/4 = 6/4 = 1과 1/2을 완성해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_frac_x_whole' },
  },
  {
    cardId: 'fracmul-09',
    unitId: '5-2-2',
    badgeText: '함정 영상',
    title: '3/4 × 2 (6/8 · 3/8 ❌ → 1과 1/2 ⭕)',
    bridgeNote: '분모에 2를 곱하면 경광등+꿀밤! 통분이 아니므로 자연수는 위(분자)에만 곱해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_whole_denom_trap' },
  },
  {
    cardId: 'fracmul-10',
    unitId: '5-2-2',
    badgeText: '기본 영상',
    title: '6 × 2/3 (‘6의 2/3’ = 약분 뒤 4!)',
    bridgeNote: '6을 3묶음으로 나눈 것 중 2묶음! 6과 분모 3을 미리 약분해 2×2 = 4를 완성해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_whole_x_frac' },
  },
  {
    cardId: 'fracmul-12',
    unitId: '5-2-2',
    badgeText: '필살 영상',
    title: '2/3 × 3/4 (겹친 밭 넓이 → 1/2!)',
    bridgeNote: '세로 2/3와 가로 3/4가 겹친 초록 밭 6칸! 분모×분모, 분자×분자로 6/12 = 1/2!',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_area_model' },
  },
  {
    cardId: 'fracmul-13',
    unitId: '5-2-2',
    badgeText: '필살 영상',
    title: '4/9 × 3/8 (대각선 X 레이저 약분!)',
    bridgeNote: '4↔8(1,2), 3↔9(1,3) 위↔아래 대각선 X 레이저 약분으로 1/6을 구해요(옆줄 금지!).',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_cross_cancel' },
  },
  {
    cardId: 'fracmul-14',
    unitId: '5-2-2',
    badgeText: '함정 영상',
    title: '1과 1/2 × 2과 1/3 (2와 1/6 ❌ → 3과 1/2 ⭕)',
    bridgeNote: '자연수·분수 따로 쪼개 곱하면 경광등! 가분수 3/2×7/3 변신으로 3과 1/2을 구해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_mixed_split_trap' },
  },
  {
    cardId: 'fracmul-15',
    unitId: '5-2-2',
    badgeText: '필살 영상',
    title: '2과 1/4 × 1과 1/3 (변신→X약분→3!)',
    bridgeNote: '① 가분수 9/4×4/3 변신 ② 대각선 X약분 ③ 곱셈 순서로 깔끔한 자연수 3을 구해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_mixed_steps' },
  },
  {
    cardId: 'fracmul-16',
    unitId: '5-2-2',
    badgeText: '도전 영상',
    title: '3/4 × 8/9 × 3/5 (도미노 약분 쇼!)',
    bridgeNote: '세 분수를 한 줄로 세워 4↔8, 3↔9, 3↔3 도미노 연속 약분으로 2/5를 완성해요.',
    target: { kind: 'frac_mul_lesson', lessonId: 'fracmul_three_fracs' },
  },

  // =========================================================================
  // 6-1-1 분수의 나눗셈 (12개 핵심 원리·계산·함정 차시 영상 연동)
  // =========================================================================
  {
    cardId: 'fracdiv6-1-02',
    unitId: '6-1-1',
    badgeText: '1차시 영상',
    title: '1 ÷ 4 (피자 1판 ÷ 4명 → 1/4판!)',
    bridgeNote: '피자 1판을 4조각 낸 1/4판! 나누어지는 1이 분자, 나누는 4가 분모예요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_one_div_nat' },
  },
  {
    cardId: 'fracdiv6-1-03',
    unitId: '6-1-1',
    badgeText: '핵심 영상',
    title: '3 ÷ 4 (▲ ÷ ● = ▲/● 만능 규칙!)',
    bridgeNote: '앞의 수(3)는 위 분자, 뒤의 수(4)는 아래 분모로 쏙 들어가 3/4을 완성해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_nat_div_nat' },
  },
  {
    cardId: 'fracdiv6-1-04',
    unitId: '6-1-1',
    badgeText: '필살 영상',
    title: '5 ÷ 3 (가분수 5/3 → 대분수 1과 2/3!)',
    bridgeNote: '앞 수가 더 크면 가분수 5/3으로 만든 뒤 대분수 1과 2/3으로 고쳐요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_improper_quotient' },
  },
  {
    cardId: 'fracdiv6-1-05',
    unitId: '6-1-1',
    badgeText: '함정 영상',
    title: '3 ÷ 5 (5/3 ❌ → 3/5 ⭕)',
    bridgeNote: '큰 수 5를 위에 쓰면 경광등+꿀밤! 3÷5는 1보다 작은 3/5예요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_order_swap_trap' },
  },
  {
    cardId: 'fracdiv6-1-06',
    unitId: '6-1-1',
    badgeText: '필살 영상',
    title: '6/7 ÷ 3 (분모 7 잠그고 6 ÷ 3 = 2/7!)',
    bridgeNote: '분자 6이 3의 배수면 분모 7을 잠그고 분자만 나누어 2/7을 구해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_num_divisible' },
  },
  {
    cardId: 'fracdiv6-1-07',
    unitId: '6-1-1',
    badgeText: '필살 영상',
    title: '3/5 ÷ 2 (6/10 ÷ 2 = 3/10!)',
    bridgeNote: '분자가 안 나눠지면 ×2로 조각을 더 쪼개 6/10 ÷ 2 = 3/10을 완성해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_equiv_scale' },
  },
  {
    cardId: 'fracdiv6-1-08',
    unitId: '6-1-1',
    badgeText: '핵심 영상',
    title: '3/5 ÷ 4 (÷ 4 → × 1/4 = 3/20!)',
    bridgeNote: '만능 공식! ÷ 자연수를 × (1 / 자연수)로 바꿔 3/(5×4) = 3/20을 구해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_mul_reciprocal' },
  },
  {
    cardId: 'fracdiv6-1-09',
    unitId: '6-1-1',
    badgeText: '함정 영상',
    title: '3/5 ÷ 2 (6/5 ❌ → 3/10 ⭕)',
    bridgeNote: '분자에 곱해 2배 뻥튀기하면 경광등! 나누는 2는 아래 분모에 곱해 3/10!',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_mul_instead_trap' },
  },
  {
    cardId: 'fracdiv6-1-10',
    unitId: '6-1-1',
    badgeText: '필살 영상',
    title: '9/4 ÷ 6 (× 1/6 → 9↔6 X약분 = 3/8!)',
    bridgeNote: '가분수 9/4 × 1/6로 바꾼 뒤 9와 6을 3으로 먼저 X약분해 3/8을 구해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_improper_div_nat' },
  },
  {
    cardId: 'fracdiv6-1-11',
    unitId: '6-1-1',
    badgeText: '필살 영상',
    title: '2와 2/3 ÷ 4 (8/3 × 1/4 → 2/3!)',
    bridgeNote: '① 가분수 8/3 변신 ② × 1/4 변환 ③ 8↔4 약분으로 2/3을 완성해요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_mixed_div_nat' },
  },
  {
    cardId: 'fracdiv6-1-12',
    unitId: '6-1-1',
    badgeText: '함정 영상',
    title: '4와 1/3 ÷ 2 (2와 1/3 ❌ → 2와 1/6 ⭕)',
    bridgeNote: '자연수만 나누고 1/3을 방치하면 경광등! 가분수 13/3 × 1/2 = 2와 1/6!',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_mixed_split_trap' },
  },
  {
    cardId: 'fracdiv6-1-13',
    unitId: '6-1-1',
    badgeText: '함정 영상',
    title: '6/8 ÷ 3 (6/24 ❌ → 1/4 ⭕)',
    bridgeNote: '6/24에서 멈추면 감점 경광등! 마지막 기약분수 약분으로 1/4을 지켜요.',
    target: { kind: 'frac_div6_1_lesson', lessonId: 'fracdiv61_forget_reduce_trap' },
  },

  // =========================================================================
  // 1-2-2 덧셈과 뺄셈(1) 순수 연산 세로셈 쇼츠 (1-2-6-05 바이블)
  // =========================================================================
  {
    cardId: 'addsub1-05',
    unitId: '1-2-2',
    badgeText: '함정 영상',
    title: '23 + 4 = 27 (세로셈 오른쪽 끝 맞춤!)',
    bridgeNote: '4를 십의 자리 2 아래에 써서 63 만들면 경광등+꿀밤! 일의 자리 3에 자물쇠 채우고 4를 오른쪽 끝에 맞춰 27 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_23plus4_align' },
  },
  {
    cardId: 'addsub1-08',
    unitId: '1-2-2',
    badgeText: '기본 영상',
    title: '32 + 45 = 77 (두 자리 덧셈 세로셈)',
    bridgeNote: '일의 자리부터 자물쇠 고정! 일의 자리(2+5=7) 먼저 구하고 십의 자리(3+4=7)를 더해 77 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_32plus45_vert' },
  },
  {
    cardId: 'addsub1-10',
    unitId: '1-2-2',
    badgeText: '함정 영상',
    title: '47 - 3 = 44 (세로셈 오른쪽 끝 맞춤!)',
    bridgeNote: '3을 십의 자리 4 아래에 써서 17 만들면 경광등+꿀밤! 일의 자리 7에 자물쇠 채우고 3을 오른쪽 끝에 맞춰 44 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_47minus3_align' },
  },
  {
    cardId: 'addsub1-12',
    unitId: '1-2-2',
    badgeText: '기본 영상',
    title: '69 - 24 = 45 (두 자리 뺄셈 세로셈)',
    bridgeNote: '십의 자리부터 먼저 빼면 경광등+꿀밤! 일의 자리(9-4=5) 자물쇠 고정 후 십의 자리(6-2=4)를 빼서 45 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_69minus24_vert' },
  },
  {
    cardId: 'addsub1-13',
    unitId: '1-2-2',
    badgeText: '함정 영상',
    title: '46 - 42 = 4 (앞자리 0 지우기!)',
    bridgeNote: '4-4=0을 그대로 적어 04 만들면 경광등+꿀밤! 맨 앞자리 0을 지워 깔끔하게 4 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_46minus42_zero' },
  },

  // =========================================================================
  // 1-2-6 덧셈과 뺄셈(3) 받아올림 · 받아내림 쇼츠 (가로셈 · 세로셈)
  // =========================================================================
  {
    cardId: 'addsub-04',
    unitId: '1-2-6',
    badgeText: '필살 영상',
    title: '8 + 5 = 13 (받아올림 가로셈)',
    bridgeNote: '큰 수 8을 자물쇠로 고정하고 작은 수 5를 가르기(ㅅ)로 2와 3으로 나눠 8+2=10 만들고, 남은 3을 더해 13 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_8plus5_horiz' },
  },
  {
    cardId: 'addsub-05',
    unitId: '1-2-6',
    badgeText: '필살 영상',
    title: '8 + 5 = 13 (받아올림 세로셈)',
    bridgeNote: '작은 5를 2와 3으로 쪼개 10 만들고, 103 대참사 경광등을 망치 한 방으로 [10묶음 = 1] 변신시켜 13 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_7plus4_carry' },
  },
  {
    cardId: 'addsub-06',
    unitId: '1-2-6',
    badgeText: '함정 영상',
    title: '27 + 5 = 32 (받아올림 1 챙기기!)',
    bridgeNote: '7+5=12로 올라간 1을 까먹고 22라 쓰면 경광등+꿀밤! 제이맨이 올린 1을 끌어내려 1+2=3, 32를 완성해요.',
    target: { kind: 'add_sub_lesson', lessonId: 'add2_27plus5_carry' },
  },
  {
    cardId: 'addsub-07',
    unitId: '1-2-6',
    badgeText: '필살 영상',
    title: '13 - 5 = 8 (두 번 빼기 가로셈)',
    bridgeNote: '13의 끝자리 3과 맞춰 5를 가르기(ㅅ)로 3과 2로 나눈 뒤, 제이맨이 3을 옮겨 13-3=10, 2를 옮겨 10-2=8 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_13minus5_horiz' },
  },
  {
    cardId: 'addsub-08',
    unitId: '1-2-6',
    badgeText: '필살 영상',
    title: '13 - 5 = 8 (받아내림 세로셈)',
    bridgeNote: '아래에서 위로 5-3=2 쓰면 경광등+꿀밤! 십의 자리에서 10을 빌려 10-5=5 만든 뒤 3을 더해 8 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_13minus5_borrow' },
  },
  {
    cardId: 'addsub-09',
    unitId: '1-2-6',
    badgeText: '필살 영상',
    title: '23 - 7 = 16 (받아내림 펀치 세로셈)',
    bridgeNote: '7-3=4 함정 꿀밤 뒤 십의 자리 2에 펀치(2→1)! 10을 빌려 10-7=3, 3+3=6에 십의 자리 1을 내려 16 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub2_23minus7_borrow' },
  },
  {
    cardId: 'addsub-10',
    unitId: '1-2-6',
    badgeText: '함정 영상',
    title: '23 - 7 = 16 (거꾸로 7-3=4 금지!)',
    bridgeNote: '아래 7에서 위 3을 거꾸로 빼 24 만들면 경광등+꿀밤! 못 빼면 10을 빌려 10-7=3, 3+3=6으로 16을 지켜요!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub2_23minus7_borrow' },
  },

  // 1-2-4 덧셈과 뺄셈(2) 순수 연산 세로셈 쇼츠 (1-2-6-05·09 바이블)
  {
    cardId: 'addsub2-05',
    unitId: '1-2-4',
    badgeText: '필살 영상',
    title: '6 + 4 = 10 (10 만들기 세로셈)',
    bridgeNote: '큰 수 6에 자물쇠 채우고 4가 합체해 10 완성! 십의 자리에 1 올리고 일의 자리에 0을 꼭 채워 10 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_6plus4_make10' },
  },
  {
    cardId: 'addsub2-06',
    unitId: '1-2-4',
    badgeText: '함정 영상',
    title: '6 + 4 = 1? 땡! (일의 자리 0 지킴이)',
    bridgeNote: '남은 낱개가 0개라고 일의 자리를 비워 1이라 적으면 경광등+꿀밤! 일의 자리에 0을 꼭 써서 10 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_6plus4_make10' },
  },
  {
    cardId: 'addsub2-08',
    unitId: '1-2-4',
    badgeText: '필살 영상',
    title: '10 - 3 = 7 (10에서 빼기 세로셈)',
    bridgeNote: '일의 자리 0에서 3을 못 빼니 십의 자리 1에 펀치(1→0)! 빌려온 10에서 3을 빼 7(파랑 ↓), +0(빨강 ↑)으로 7 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_10minus3_borrow' },
  },
  {
    cardId: 'addsub2-09',
    unitId: '1-2-4',
    badgeText: '함정 영상',
    title: '10 - 3 = 13? 대참사! (거꾸로 빼기 금지)',
    bridgeNote: '아래 3에서 위 0을 거꾸로 빼 13 만들면 경광등+꿀밤! 못 빼면 10을 빌려 10-3=7로 깔끔하게 7 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_10minus3_borrow' },
  },

  // 3-1-1 덧셈과 뺄셈 순수 연산 세로셈 쇼츠 (1-2-6-05·09 바이블)
  {
    cardId: 'addsub3_1-03',
    unitId: '3-1-1',
    badgeText: '필살 영상',
    title: '467 + 218 = 685 (세 자리 1번 올림)',
    bridgeNote: '7+8=15에서 10묶음은 십의 자리로 올림 1! 1+6+1=8, 4+2=6으로 685 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_467plus218_carry1' },
  },
  {
    cardId: 'addsub3_1-04',
    unitId: '3-1-1',
    badgeText: '필살 영상',
    title: '468 + 275 = 743 (연속 받아올림)',
    bridgeNote: '일 8+5=13(십 올림 1) → 십 1+6+7=14(백 올림 1) → 백 1+4+2=7로 743 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_468plus275_carry_multi' },
  },
  {
    cardId: 'addsub3_1-05',
    unitId: '3-1-1',
    badgeText: '함정 영상',
    title: '567 + 485 = 1052 (942 함정 & 천의 자리 넘침)',
    bridgeNote: '올림 1을 빼먹고 942 쓰면 경광등+꿀밤! 일·십·백 연쇄 올림 1 챙기고 백의 자리 10은 천의 자리 1로 올려 1052!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_567plus485_trap' },
  },
  {
    cardId: 'addsub3_1-08',
    unitId: '3-1-1',
    badgeText: '필살 영상',
    title: '643 - 217 = 426 (세 자리 1번 빌림)',
    bridgeNote: '7-3=4 거꾸로 빼기 꿀밤 뒤 4에 펀치(4→3)! 10-7=3(파랑 ↓), 3+3=6(빨강 ↑)으로 426 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_643minus217_borrow1' },
  },
  {
    cardId: 'addsub3_1-09',
    unitId: '3-1-1',
    badgeText: '필살 영상',
    title: '532 - 167 = 365 (2번 연속 받아내림)',
    bridgeNote: '일에서 못 빼 십 3→2 빌려 5, 십 남은 2에서 못 빼 백 5→4 빌려 10-6+2=6, 백 4-1=3으로 365 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_532minus167_borrow_multi' },
  },
  {
    cardId: 'addsub3_1-10',
    unitId: '3-1-1',
    badgeText: '함정 영상',
    title: '402 - 158 = 244 (0 연쇄 내림 10→9)',
    bridgeNote: '가운데 0이 10→9가 안 되고 254 만드는 함정 경광등+꿀밤! 백 4→3에서 10 빌려 9 남기고 10-8+2=4로 244 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_402minus158_zero_trap' },
  },

  // 1-1-3 덧셈과 뺄셈 쇼츠 (1-2-6 영상 4편 참조)
  {
    cardId: 'addsub1_1-03',
    unitId: '1-1-3',
    badgeText: '필살 영상',
    title: '4 + 3 = 7 (더하기 가로셈)',
    bridgeNote: '큰 수 4에 자물쇠 고정! 3을 블록 3개로 펼쳐 4 뒤로 하나씩 옮겨 5, 6, 7 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add1_1_4plus3_horiz' },
  },
  {
    cardId: 'addsub1_1-04',
    unitId: '1-1-3',
    badgeText: '필살 영상',
    title: '5 + 3 = 8 (더하기 세로셈)',
    bridgeNote: '일의 자리 5에 자물쇠 고정! 3 블록을 올려 5와 합쳐 일의 자리에 8 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add1_1_5plus3_vert' },
  },
  {
    cardId: 'addsub1_1-06',
    unitId: '1-1-3',
    badgeText: '필살 영상',
    title: '7 - 3 = 4 (빼기 가로셈)',
    bridgeNote: '7+3=10 착각 꿀밤! 7 블록에서 3개를 하나씩 들어내 지워 6, 5, 4 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub1_1_7minus3_horiz' },
  },
  {
    cardId: 'addsub1_1-07',
    unitId: '1-1-3',
    badgeText: '필살 영상',
    title: '8 - 3 = 5 (빼기 세로셈)',
    bridgeNote: '11 착각 꿀밤 뒤 큰 수 8 고정! 파랑 화살표 ↓로 3을 빼서 5 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub1_1_8minus3_vert' },
  },

  // 2-1-3 덧셈과 뺄셈 쇼츠 (1-2-6 영상 4편 바이블)
  {
    cardId: 'addsub2_1-02',
    unitId: '2-1-3',
    badgeText: '필살 영상',
    title: '28 + 15 = 43 (가로셈 몇십 만들기)',
    bridgeNote: '28 고정! 15를 ㅅ 가르기로 2와 13으로 나눠 28+2=30 만든 뒤 13 더해 43 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add2_1_28plus15_horiz' },
  },
  {
    cardId: 'addsub2_1-03',
    unitId: '2-1-3',
    badgeText: '필살 영상',
    title: '28 + 15 = 43 (두 자리 세로셈 받아올림)',
    bridgeNote: '8+5=13에서 십의 자리로 올림 1! 망치 한 방으로 1+2+1=4 변신해 43 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_1_28plus15_vert' },
  },
  {
    cardId: 'addsub2_1-04',
    unitId: '2-1-3',
    badgeText: '함정 영상',
    title: '28 + 15 = 33? 땡! (올림 1 챙기기)',
    bridgeNote: '올림 1을 빼먹고 33 쓰면 경광등+꿀밤! 꼭 십의 자리 1+2+1=4로 43을 지켜요!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_1_28plus15_vert' },
  },
  {
    cardId: 'addsub2_1-06',
    unitId: '2-1-3',
    badgeText: '필살 영상',
    title: '43 - 15 = 28 (가로셈 두 번 빼기)',
    bridgeNote: '거꾸로 32 꿀밤! 15를 10과 5(3·2)로 갈라 43-10=33, 33-3=30, 30-2=28 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub2_1_43minus15_horiz' },
  },
  {
    cardId: 'addsub2_1-07',
    unitId: '2-1-3',
    badgeText: '필살 영상',
    title: '43 - 15 = 28 (두 자리 세로셈 받아내림)',
    bridgeNote: '십의 자리 4에 펀치(4→3)! 파랑 ↓ 10-5=5, 빨강 ↑ +3=8, 십 3-1=2로 28 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_1_43minus15_vert' },
  },
  {
    cardId: 'addsub2_1-08',
    unitId: '2-1-3',
    badgeText: '함정 영상',
    title: '43 - 15 = 32? 대참사! (거꾸로 빼기 금지)',
    bridgeNote: '아래 5에서 위 3을 거꾸로 빼 32 쓰면 꿀밤! 못 빼면 10 빌려 28 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_1_43minus15_vert' },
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

  if (unitId === '5-2-4') {
    return DEC_MUL_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'dec_mul_lesson', lessonId: l.id },
    }));
  }

  if (unitId === '6-1-3') {
    return DEC_DIV_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'dec_div_lesson', lessonId: l.id },
    }));
  }

  if (unitId === '4-2-3') {
    return DEC_ADD_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'dec_add_lesson', lessonId: l.id },
    }));
  }

  if (unitId === '5-2-2') {
    return FRAC_MUL_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'frac_mul_lesson', lessonId: l.id },
    }));
  }

  if (unitId === '6-1-1') {
    return FRAC_DIV6_1_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].trim(),
      title: l.title,
      target: { kind: 'frac_div6_1_lesson', lessonId: l.id },
    }));
  }

  if (unitId === '6-2-2') {
    return DEC_DIV6_2_CURRICULUM_LESSONS.map((l, idx) => ({
      id: l.id,
      shortLabel: `차시 ${idx + 1}`,
      problemLabel: l.problemLabel.split('=')[0].split('≈')[0].trim(),
      title: l.title,
      target: { kind: 'dec_div6_2_lesson', lessonId: l.id },
    }));
  }

  return [];
}

export interface VideoCatalogItem {
  id: string;
  unitTag: '1-1-3' | '1-2-2' | '1-2-4' | '1-2-6' | '2-1-3' | '3-1-1' | '3-2-1' | '3-2-2' | '3-1' | '4-1-3' | '4-2-3' | '5-2-2' | '5-2-4' | '6-1-1' | '6-1-3' | '6-2-2';
  category: 'bible' | 'lesson' | 'card';
  opType: 'mul' | 'div' | 'add' | 'sub';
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
  ...DEC_MUL_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '5-2-4',
      category: 'lesson',
      opType: 'mul',
      badge: `5-2 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'dec_mul_lesson', lessonId: l.id },
    };
  }),
  ...DEC_DIV_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '6-1-3',
      category: 'lesson',
      opType: 'div',
      badge: `6-1 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'dec_div_lesson', lessonId: l.id },
    };
  }),
  ...DEC_DIV6_2_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const isApprox = l.problemLabel.includes('≈');
    const sep = isApprox ? '≈' : '=';
    const [eqPart, ansPart] = l.problemLabel.split(sep).map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '6-2-2',
      category: 'lesson',
      opType: 'div',
      badge: `6-2 ${['①', '②', '③', '④', '⑤', '⑥', '⑦'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `${sep} ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'dec_div6_2_lesson', lessonId: l.id },
    };
  }),
  ...DEC_ADD_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    const isSub = l.problemLabel.includes('-');
    return {
      id: `cat_${l.id}`,
      unitTag: '4-2-3',
      category: 'lesson',
      opType: isSub ? 'sub' : 'add',
      badge: `4-2 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'dec_add_lesson', lessonId: l.id },
    };
  }),
  ...FRAC_MUL_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '5-2-2',
      category: 'lesson',
      opType: 'mul',
      badge: `5-2곱 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'frac_mul_lesson', lessonId: l.id },
    };
  }),
  ...FRAC_DIV6_1_CURRICULUM_LESSONS.map((l, idx): VideoCatalogItem => {
    const [eqPart, ansPart] = l.problemLabel.split('=').map((s) => s.trim());
    return {
      id: `cat_${l.id}`,
      unitTag: '6-1-1',
      category: 'lesson',
      opType: 'div',
      badge: `6-1분 ${['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'][idx] ?? idx + 1}`,
      equation: eqPart,
      answerHint: ansPart ? `= ${ansPart}` : '',
      title: l.title,
      summary: l.summary,
      target: { kind: 'frac_div6_1_lesson', lessonId: l.id },
    };
  }),
  {
    id: 'cat_addsub_8plus5',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'add',
    badge: '1-2 ④',
    equation: '8 + 5',
    answerHint: '= 13',
    title: '8 + 5 = 13 받아올림 가로셈',
    summary: '큰 수 8을 고정하고 작은 5를 가르기(ㅅ)로 2와 3으로 나눠 10 먼저 만들고 13 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_8plus5_horiz' },
  },
  {
    id: 'cat_addsub_7plus4',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'add',
    badge: '1-2 ⑤',
    equation: '8 + 5',
    answerHint: '= 13',
    title: '8 + 5 = 13 받아올림 세로셈',
    summary: '작은 5가 2와 3으로 쪼개져 10을 만들고, 103 함정을 망치 한 방으로 고쳐 13 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_7plus4_carry' },
  },
  {
    id: 'cat_addsub1_23plus4',
    unitTag: '1-2-2',
    category: 'card',
    opType: 'add',
    badge: '1-2 ⑤',
    equation: '23 + 4',
    answerHint: '= 27',
    title: '23 + 4 = 27 세로셈 자리 맞춤',
    summary: '4를 2 아래 써 63 만드는 함정 경광등! 일의 자리 3 자물쇠 아래 4를 맞춰 27 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_23plus4_align' },
  },
  {
    id: 'cat_addsub1_32plus45',
    unitTag: '1-2-2',
    category: 'card',
    opType: 'add',
    badge: '1-2 ⑧',
    equation: '32 + 45',
    answerHint: '= 77',
    title: '32 + 45 = 77 두 자리 세로셈',
    summary: '일의 자리부터 자물쇠 고정! 낱개 2+5=7 먼저 구하고 십의 자리 3+4=7로 77 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add1_32plus45_vert' },
  },
  {
    id: 'cat_addsub_27plus5',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'add',
    badge: '1-2 ⑥',
    equation: '27 + 5',
    answerHint: '= 32',
    title: '27 + 5 = 32 받아올림 챙기기',
    summary: '7+5=12로 올라간 1을 빼먹는 22 함정 경광등! 올린 1을 직접 끌어내려 1+2=3, 32 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'add2_27plus5_carry' },
  },
  {
    id: 'cat_sub_13minus5_horiz',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑦',
    equation: '13 - 5',
    answerHint: '= 8',
    title: '13 - 5 = 8 두 번 빼기 가로셈',
    summary: '5를 ㅅ 가르기로 3과 2로 나눠 13-3=10, 10-2=8을 제이맨과 함께 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_13minus5_horiz' },
  },
  {
    id: 'cat_sub_13minus5',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑧',
    equation: '13 - 5',
    answerHint: '= 8',
    title: '13 - 5 = 8 받아내림 세로셈',
    summary: '5-3=2 함정 꿀밤 뒤 10을 빌려와 10-5=5(파랑 ↓), +3(빨강 ↑)으로 8 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_13minus5_borrow' },
  },
  {
    id: 'cat_sub1_47minus3',
    unitTag: '1-2-2',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑩',
    equation: '47 - 3',
    answerHint: '= 44',
    title: '47 - 3 = 44 세로셈 자리 맞춤',
    summary: '3을 4 아래 써 17 만드는 함정 꿀밤! 일의 자리 7 자물쇠 아래 3을 맞춰 44 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_47minus3_align' },
  },
  {
    id: 'cat_sub1_69minus24',
    unitTag: '1-2-2',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑫',
    equation: '69 - 24',
    answerHint: '= 45',
    title: '69 - 24 = 45 두 자리 뺄셈 세로셈',
    summary: '일의 자리부터 자물쇠 고정! 9-4=5 먼저 구하고 6-2=4로 45 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_69minus24_vert' },
  },
  {
    id: 'cat_sub1_46minus42',
    unitTag: '1-2-2',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑬',
    equation: '46 - 42',
    answerHint: '= 4',
    title: '46 - 42 = 4 앞자리 0 지우기',
    summary: '4-4=0을 그대로 써 04 만드는 함정 꿀밤! 맨 앞자리 0을 지워 깔끔하게 4 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub1_46minus42_zero' },
  },
  {
    id: 'cat_sub_23minus7',
    unitTag: '1-2-6',
    category: 'card',
    opType: 'sub',
    badge: '1-2 ⑨⑩',
    equation: '23 - 7',
    answerHint: '= 16',
    title: '23 - 7 = 16 받아내림 펀치 세로셈',
    summary: '십의 자리 2에 펀치(2→1)! 10-7=3(파랑 ↓), +3(빨강 ↑)=6과 십의 자리 1로 16 완성!',
    target: { kind: 'add_sub_lesson', lessonId: 'sub2_23minus7_borrow' },
  },
  {
    id: 'cat_addsub2_6plus4',
    unitTag: '1-2-4',
    category: 'card',
    opType: 'add',
    badge: '1-2-4 ⑤⑥',
    equation: '6 + 4',
    answerHint: '= 10',
    title: '6 + 4 = 10 만들기 세로셈',
    summary: '큰 수 6에 자물쇠 채우고 4가 합체! 십의 자리 올림 1과 일의 자리 0 지킴이로 10 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_6plus4_make10' },
  },
  {
    id: 'cat_addsub2_10minus3',
    unitTag: '1-2-4',
    category: 'card',
    opType: 'sub',
    badge: '1-2-4 ⑧⑨',
    equation: '10 - 3',
    answerHint: '= 7',
    title: '10 - 3 = 7 받아내림 세로셈',
    summary: '거꾸로 3-0=3 함정 꿀밤 뒤 십의 자리 1에 펀치! 10-3=7(파랑 ↓), +0(빨강 ↑)=7 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_10minus3_borrow' },
  },
  {
    id: 'cat_addsub3_1_467plus218',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'add',
    badge: '3-1-1 ③',
    equation: '467 + 218',
    answerHint: '= 685',
    title: '467 + 218 = 685 세 자리 1번 올림',
    summary: '7+8=15에서 10묶음은 십의 자리로 올림 1! 1+6+1=8과 4+2=6으로 685 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_467plus218_carry1' },
  },
  {
    id: 'cat_addsub3_1_468plus275',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'add',
    badge: '3-1-1 ④',
    equation: '468 + 275',
    answerHint: '= 743',
    title: '468 + 275 = 743 연속 받아올림',
    summary: '일 8+5=13(십 올림 1) → 십 1+6+7=14(백 올림 1) → 백 1+4+2=7로 743 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_468plus275_carry_multi' },
  },
  {
    id: 'cat_addsub3_1_567plus485',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'add',
    badge: '3-1-1 ⑤',
    equation: '567 + 485',
    answerHint: '= 1052',
    title: '567 + 485 = 1052 천의 자리 넘침',
    summary: '올림 까먹은 942 함정 꿀밤! 연쇄 올림 1 챙기고 백의 자리 10을 천의 자리 1로 올려 1052!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add3_567plus485_trap' },
  },
  {
    id: 'cat_addsub3_1_643minus217',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'sub',
    badge: '3-1-1 ⑧',
    equation: '643 - 217',
    answerHint: '= 426',
    title: '643 - 217 = 426 세 자리 1번 빌림',
    summary: '십의 자리 4에 펀치(4→3)! 10-7=3(파랑 ↓), 3+3=6(빨강 ↑), 십 3-1=2, 백 6-2=4로 426!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_643minus217_borrow1' },
  },
  {
    id: 'cat_addsub3_1_532minus167',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'sub',
    badge: '3-1-1 ⑨',
    equation: '532 - 167',
    answerHint: '= 365',
    title: '532 - 167 = 365 연속 받아내림',
    summary: '십 3→2로 일의 자리 5 구하고, 백 5→4로 십의 자리 10-6+2=6 구해 365 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_532minus167_borrow_multi' },
  },
  {
    id: 'cat_addsub3_1_402minus158',
    unitTag: '3-1-1',
    category: 'card',
    opType: 'sub',
    badge: '3-1-1 ⑩',
    equation: '402 - 158',
    answerHint: '= 244',
    title: '402 - 158 = 244 (0 연쇄 내림 10→9)',
    summary: '가운데 0이 10→9가 안 되고 254 만드는 함정 꿀밤! 백 4→3, 십 9, 일 10-8+2=4로 244!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub3_402minus158_zero_trap' },
  },
  {
    id: 'cat_addsub1_1_4plus3',
    unitTag: '1-1-3',
    category: 'card',
    opType: 'add',
    badge: '1-1-3 ③',
    equation: '4 + 3',
    answerHint: '= 7',
    title: '4 + 3 = 7 더하기 가로셈',
    summary: '큰 수 4에 자물쇠 채우고 3 블록을 하나씩 옮겨 5, 6, 7 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add1_1_4plus3_horiz' },
  },
  {
    id: 'cat_addsub1_1_5plus3',
    unitTag: '1-1-3',
    category: 'card',
    opType: 'add',
    badge: '1-1-3 ④',
    equation: '5 + 3',
    answerHint: '= 8',
    title: '5 + 3 = 8 더하기 세로셈',
    summary: '일의 자리 5 고정 후 3 블록을 올려 5와 합체해 8 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add1_1_5plus3_vert' },
  },
  {
    id: 'cat_addsub1_1_7minus3',
    unitTag: '1-1-3',
    category: 'card',
    opType: 'sub',
    badge: '1-1-3 ⑥',
    equation: '7 - 3',
    answerHint: '= 4',
    title: '7 - 3 = 4 빼기 가로셈',
    summary: '7+3=10 착각 꿀밤! 7 블록에서 3개를 차례로 지워 4 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub1_1_7minus3_horiz' },
  },
  {
    id: 'cat_addsub1_1_8minus3',
    unitTag: '1-1-3',
    category: 'card',
    opType: 'sub',
    badge: '1-1-3 ⑦',
    equation: '8 - 3',
    answerHint: '= 5',
    title: '8 - 3 = 5 빼기 세로셈',
    summary: '11 함정 꿀밤 뒤 큰 수 8 고정! 파랑 화살표 ↓로 3을 빼서 5 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub1_1_8minus3_vert' },
  },
  {
    id: 'cat_addsub2_1_28plus15_h',
    unitTag: '2-1-3',
    category: 'card',
    opType: 'add',
    badge: '2-1-3 ②',
    equation: '28 + 15',
    answerHint: '= 43',
    title: '28 + 15 = 43 가로셈 몇십 만들기',
    summary: '28 고정! 15를 2와 13으로 갈라 28+2=30 먼저 만들고 13 더해 43 완성!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'add2_1_28plus15_horiz' },
  },
  {
    id: 'cat_addsub2_1_28plus15_v',
    unitTag: '2-1-3',
    category: 'card',
    opType: 'add',
    badge: '2-1-3 ③④',
    equation: '28 + 15',
    answerHint: '= 43',
    title: '28 + 15 = 43 세로셈 받아올림',
    summary: '올림 1 까먹은 33 함정 꿀밤! 8+5=13의 올림 1 챙겨 1+2+1=4로 43 완성!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'add2_1_28plus15_vert' },
  },
  {
    id: 'cat_addsub2_1_43minus15_h',
    unitTag: '2-1-3',
    category: 'card',
    opType: 'sub',
    badge: '2-1-3 ⑥',
    equation: '43 - 15',
    answerHint: '= 28',
    title: '43 - 15 = 28 가로셈 두 번 빼기',
    summary: '거꾸로 32 꿀밤! 15를 10과 5(3·2)로 갈라 43-10=33, 33-3=30, 30-2=28!',
    target: { kind: 'add_sub_early_lesson', lessonId: 'sub2_1_43minus15_horiz' },
  },
  {
    id: 'cat_addsub2_1_43minus15_v',
    unitTag: '2-1-3',
    category: 'card',
    opType: 'sub',
    badge: '2-1-3 ⑦⑧',
    equation: '43 - 15',
    answerHint: '= 28',
    title: '43 - 15 = 28 세로셈 받아내림',
    summary: '거꾸로 5-3=2 꿀밤 뒤 십 4→3 펀치! 10-5=5(파랑 ↓), +3(빨강 ↑)=8로 28!',
    target: { kind: 'add_sub_extra_lesson', lessonId: 'sub2_1_43minus15_vert' },
  },

  // =========================================================================
  // 4-1-3 곱셈과 나눗셈 (1~7차시 & 함정 3편)
  // =========================================================================
  {
    id: 'cat_413_143x20',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'mul',
    badge: '4-1-3 1차시',
    equation: '143 × 20',
    answerHint: '= 2860',
    title: '143 × 20 세 자리 × 몇십',
    summary: '2×3=6 실수 경광등 후 일의 자리 0 깔고 143×2=286을 한 칸 왼쪽에 채워 2860!',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by_tens_143x20' },
  },
  {
    id: 'cat_413_250x40',
    unitTag: '4-1-3',
    category: 'card',
    opType: 'mul',
    badge: '4-1-3 함정',
    equation: '250 × 40',
    answerHint: '= 10000',
    title: '250 × 40 끝 0 개수 함정',
    summary: '원래 0 두 개만 보고 1000이라 쓰면 경광등! 25×4=100에서 0이 두 개 더 태어나 10000!',
    target: { kind: 'mul_lesson', lessonId: 'mul_3by_bonus_zero_trap' },
  },
  {
    id: 'cat_413_213x23',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'mul',
    badge: '4-1-3 2차시',
    equation: '213 × 23',
    answerHint: '= 4899',
    title: '213 × 23 세×두 올림 없음',
    summary: '1층 639 + 2층 4260(0 벽돌 한 칸 왼쪽)을 차근차근 더해 4899를 완성해요.',
    target: {
      kind: 'mul_bible',
      numA: 213,
      numB: 23,
      lockedTitle: '213 × 23 (세×두 · 올림 없음)',
      playbackSpeed: 1.5,
    },
  },
  {
    id: 'cat_413_248x37',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'mul',
    badge: '4-1-3 3차시',
    equation: '248 × 37',
    answerHint: '= 9176',
    title: '248 × 37 세×두 연속 올림',
    summary: '1층 1736(파랑 올림 5·3) + 2층 7440(빨강 올림 2·1) + 덧셈 올림 1로 9176!',
    target: {
      kind: 'mul_bible',
      numA: 248,
      numB: 37,
      lockedTitle: '248 × 37 (세×두 · 연속 올림)',
      playbackSpeed: 1.5,
    },
  },
  {
    id: 'cat_413_304x26',
    unitTag: '4-1-3',
    category: 'card',
    opType: 'mul',
    badge: '4-1-3 함정',
    equation: '304 × 26',
    answerHint: '= 7904',
    title: '304 × 26 가운데 0 올림 생존',
    summary: '4×6=24의 올림 2가 0×6=0에서도 살아남아 1824! 2층 6080 더해 7904 완성!',
    target: {
      kind: 'mul_bible',
      numA: 304,
      numB: 26,
      lockedTitle: '304 × 26 (가운데 0 함정)',
      playbackSpeed: 1.3,
      normalSpeedOnCarryBonk: true,
      skipFloor2ShiftTrap: true,
    },
  },
  {
    id: 'cat_413_53d12',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'div',
    badge: '4-1-3 4차시',
    equation: '53 ÷ 12',
    answerHint: '= 4 … 5',
    title: '53 ÷ 12 어림 몫 줄이기',
    summary: '12→10 어림 후 12×5=60>53 경광등! 몫을 4로 줄여 12×4=48, 나머지 5를 완성해요.',
    target: {
      kind: 'div_bible',
      dividend: 53,
      divisor: 12,
      lockedTitle: '53 ÷ 12 (두 ÷ 두 어림 몫 줄이기)',
      idleAtOnes: true,
      pinpointVariant: 'thought_carry_over_q',
    },
  },
  {
    id: 'cat_413_461d90',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'div',
    badge: '4-1-3 5차시',
    equation: '461 ÷ 90',
    answerHint: '= 5 … 11',
    title: '461 ÷ 90 세 자리 ÷ 몇십',
    summary: '46 안에 90이 안 들어가 일의 자리에 몫 5! 461−450=11로 깔끔 검산까지!',
    target: {
      kind: 'div_bible',
      dividend: 461,
      divisor: 90,
      lockedTitle: '461 ÷ 90 (세 자리 ÷ 몇십)',
      idleAtOnes: true,
      pinpointVariant: 'col_shift_8',
    },
  },
  {
    id: 'cat_413_259d32',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'div',
    badge: '4-1-3 6차시',
    equation: '259 ÷ 32',
    answerHint: '= 8 … 3',
    title: '259 ÷ 32 세÷두 몫 한 자리',
    summary: '25 안에 32가 안 들어가 일의 자리로 몫 8 이동! 259−256=나머지 3을 구해요.',
    target: {
      kind: 'div_bible',
      dividend: 259,
      divisor: 32,
      lockedTitle: '259 ÷ 32 (세÷두 · 몫 한 자리)',
      idleAtOnes: true,
      pinpointVariant: 'col_shift_tens',
    },
  },
  {
    id: 'cat_413_600d25',
    unitTag: '4-1-3',
    category: 'lesson',
    opType: 'div',
    badge: '4-1-3 7차시',
    equation: '600 ÷ 25',
    answerHint: '= 24',
    title: '600 ÷ 25 세÷두 몫 두 자리',
    summary: '“60÷25를 생각해” 몫 2 십의 자리 이동·음영 후 “100÷25를 구해”로 24 완성!',
    target: {
      kind: 'div_bible',
      dividend: 600,
      divisor: 25,
      lockedTitle: '600 ÷ 25 (세÷두 · 몫 두 자리)',
      idleAtOnes: true,
      suppressUnderQTrap: true,
      pinpointVariant: 'tens_place_shift_two_digits',
    },
  },
  {
    id: 'cat_413_728d36',
    unitTag: '4-1-3',
    category: 'card',
    opType: 'div',
    badge: '4-1-3 함정',
    equation: '728 ÷ 36',
    answerHint: '= 20 … 8',
    title: '728 ÷ 36 일의 자리 0 함정',
    summary: '8<36이라 멈추면 2 ❌ 경광등! “일의 자리가 비었어!” 후 0을 채워 20…8 완성!',
    target: {
      kind: 'div_bible',
      dividend: 728,
      divisor: 36,
      lockedTitle: '728 ÷ 36 (몫 일의 자리 0 함정)',
      idleAtOnes: true,
      carryFirstQuotient: true,
      pinpointVariant: 'end_zero_dark_alert',
    },
  },
];

