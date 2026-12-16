export type MulLessonId =
  | 'mul_tens_x_tens'
  | 'mul_2by2_x_tens'
  | 'mul_2by2_ones_carry'
  | 'mul_3by1_no_carry'
  | 'mul_3by1_carry1'
  | 'mul_3by1_carry2'
  | 'mul_1by2_split'
  | 'mul_3by1_mid_zero'
  | 'mul_2by1_carry_ones'
  | 'mul_2by1_double_carry'
  | 'mul_3by_tens_zeros'
  | 'mul_3by_tens_143x20'
  | 'mul_3by2_shift_trap'
  | 'mul_3by_bonus_zero_trap';

export interface MulLessonConfig {
  id: MulLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  numA: number;
  numB: number;
  summary: string;
  cardBgClass: string;
  btnBgClass: string;
}

export const MUL_CURRICULUM_LESSONS: readonly MulLessonConfig[] = [
  {
    id: 'mul_3by1_no_carry',
    badge: '차시 ① · 세 자리×한 자리 (올림 없음)',
    title: '123 × 3 (받아올림 없음)',
    problemLabel: '123 × 3 = 369',
    numA: 123,
    numB: 3,
    summary: '일의 자리 3×3 → 십의 자리 2×3 → 백의 자리 1×3 순서로 한 칸씩 착지합니다.',
    cardBgClass: 'bg-sky-50',
    btnBgClass: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  {
    id: 'mul_3by1_carry1',
    badge: '차시 ② · 세 자리×한 자리 (올림 1번)',
    title: '216 × 3 (받아올림 1번)',
    problemLabel: '216 × 3 = 648',
    numA: 216,
    numB: 3,
    summary: '6×3=18에서 나온 1을 십의 자리에 올리고, 1×3을 곱한 뒤 올린 1을 합쳐 648 완성!',
    cardBgClass: 'bg-emerald-50',
    btnBgClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    id: 'mul_3by1_carry2',
    badge: '차시 ③ · 세 자리×한 자리 (올림 2번)',
    title: '368 × 4 (받아올림 2번)',
    problemLabel: '368 × 4 = 1472',
    numA: 368,
    numB: 4,
    summary: '8×4=32(올림 3), 6×4+3=27(올림 2), 3×4+2=14까지 연속 받아올림으로 1472 완성!',
    cardBgClass: 'bg-amber-50',
    btnBgClass: 'bg-amber-500 hover:bg-amber-600 text-slate-900',
  },
  {
    id: 'mul_tens_x_tens',
    badge: '차시 ④ · 몇십 × 몇십 (0 먼저!)',
    title: '30 × 70 (0이 2개 → 00 먼저!)',
    problemLabel: '30 × 70 = 2100',
    numA: 30,
    numB: 70,
    summary: '두 수의 0 개수(2개)를 먼저 세어 00을 일·십 자리에 깔고, 남은 3×7=21을 앞에 적습니다.',
    cardBgClass: 'bg-yellow-50',
    btnBgClass: 'bg-slate-900 hover:bg-slate-800 text-white',
  },
  {
    id: 'mul_2by2_x_tens',
    badge: '차시 ⑤ · 몇십몇 × 몇십 (0 먼저!)',
    title: '24 × 30 (0이 1개 → 0 먼저!)',
    problemLabel: '24 × 30 = 720',
    numA: 24,
    numB: 30,
    summary: '30의 0 하나를 일의 자리에 먼저 깔아두고, 24×3을 한 칸 왼쪽 십·백 자리로 계산합니다.',
    cardBgClass: 'bg-indigo-50',
    btnBgClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  {
    id: 'mul_1by2_split',
    badge: '차시 ⑥ · 몇 × 몇십몇 (한 줄 세로셈)',
    title: '4 × 13 (한 자리 × 두 자리)',
    problemLabel: '4 × 13 = 52',
    numA: 4,
    numB: 13,
    summary: '3×4=12에서 1을 십의 자리에 올리고 2를 쓴 뒤, 1×4=4에 올림 1을 더해 한 줄로 52를 완성합니다.',
    cardBgClass: 'bg-emerald-50',
    btnBgClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    id: 'mul_2by2_ones_carry',
    badge: '차시 ⑧ · 두 자리×두 자리 (1번 올림)',
    title: '16 × 12 (일의 자리 1번 올림)',
    problemLabel: '16 × 12 = 192',
    numA: 16,
    numB: 12,
    summary: '1층 일의 자리 6×2=12에서만 딱 1번 받아올림이 있고, 2층 0 벽돌과 합산까지 배웁니다.',
    cardBgClass: 'bg-violet-50',
    btnBgClass: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  {
    id: 'mul_3by1_mid_zero',
    badge: '차시 ⑩ · 가운데 0이 있는 곱셈',
    title: '304 × 5 (0이어도 올림 2 생존!)',
    problemLabel: '304 × 5 = 1520',
    numA: 304,
    numB: 5,
    summary: '4×5=20에서 올라간 2가 0×5=0일 때도 사라지지 않고 십의 자리에 살아 1520이 됩니다.',
    cardBgClass: 'bg-orange-50',
    btnBgClass: 'bg-orange-600 hover:bg-orange-700 text-white',
  },
] as const;

const EXTRA_MUL_LESSONS: readonly MulLessonConfig[] = [
  {
    id: 'mul_2by1_carry_ones',
    badge: '3-1 4차시 · 두×한 (일의 자리 올림)',
    title: '16 × 3 (올림 1을 위로!)',
    problemLabel: '16 × 3 = 48',
    numA: 16,
    numB: 3,
    summary: '3×6=18의 1을 아래에 쓰지 않고 제이맨이 직접 십의 자리 위로 올린 뒤 꿀밤으로 합체해요!',
    cardBgClass: 'bg-emerald-50',
    btnBgClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    id: 'mul_2by1_double_carry',
    badge: '3-1 5차시 · 두×한 (올림 여러 번)',
    title: '58 × 4 (올림 3을 위로!)',
    problemLabel: '58 × 4 = 232',
    numA: 58,
    numB: 4,
    summary: '4×8=32의 3을 아래에 쓰지 않고 제이맨이 직접 십의 자리 위로 올린 뒤 20+3=23으로 완성해요!',
    cardBgClass: 'bg-amber-50',
    btnBgClass: 'bg-amber-500 hover:bg-amber-600 text-slate-900',
  },
  {
    id: 'mul_3by_tens_zeros',
    badge: '4-1 2차시 · (세 자리 수) × (몇십)',
    title: '240 × 30 (0이 2개 → 00 먼저!)',
    problemLabel: '240 × 30 = 7200',
    numA: 240,
    numB: 30,
    summary: '뒤의 0 두 개를 먼저 일·십 자리에 깔고, 남은 24×3을 3×4=12(올림 1), 3×2+1=7로 완성해요!',
    cardBgClass: 'bg-sky-50',
    btnBgClass: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  {
    id: 'mul_3by_tens_143x20',
    badge: '4-1 1차시 · (세 자리 수) × (몇십)',
    title: '143 × 20 (0이 1개 → 0 먼저!)',
    problemLabel: '143 × 20 = 2860',
    numA: 143,
    numB: 20,
    summary: '20의 0 한 개를 먼저 일의 자리에 깔고, 143×2=286을 한 칸 왼쪽 십·백·천 자리에 채워 2860을 완성해요!',
    cardBgClass: 'bg-sky-50',
    btnBgClass: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  {
    id: 'mul_3by2_shift_trap',
    badge: '4-1 5차시 · 둘째 줄 한 칸 밀기 함정',
    title: '213 × 24 (둘째 줄 0 벽돌 필수!)',
    problemLabel: '213 × 24 = 5112',
    numA: 213,
    numB: 24,
    summary: '1층 852 아래 둘째 줄 426을 안 밀어 쓰면 1278 오답! 빨간 0 벽돌로 밀어 5112를 지켜요!',
    cardBgClass: 'bg-rose-50',
    btnBgClass: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  {
    id: 'mul_3by_bonus_zero_trap',
    badge: '4-1 6차시 · 끝 0 개수 함정',
    title: '250 × 40 (보너스 0이 2개 더 → 10000!)',
    problemLabel: '250 × 40 = 10000',
    numA: 250,
    numB: 40,
    summary: '0이 2개라고 1000을 쓰면 경광등! 알맹이 25×4=100에서 0이 2개 더 태어나 10000이 돼요!',
    cardBgClass: 'bg-amber-50',
    btnBgClass: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
] as const;

export function getMulLessonConfig(id: MulLessonId): MulLessonConfig {
  return (
    MUL_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    EXTRA_MUL_LESSONS.find((l) => l.id === id) ??
    MUL_CURRICULUM_LESSONS[0]
  );
}
