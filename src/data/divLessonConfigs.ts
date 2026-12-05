export type DivLessonId =
  | 'div_tens_exact'
  | 'div_tens_split'
  | 'div_2by1_exact'
  | 'div_2by1_regroup'
  | 'div_2by1_remainder'
  | 'div_3by1_exact'
  | 'div_3by1_two_digit_q'
  | 'div_3by1_mid_zero';

export interface DivLessonConfig {
  id: DivLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  dividend: number;
  divisor: number;
  suppressUnderQTrap: boolean;
  summary: string;
  cardBgClass: string;
  btnBgClass: string;
}

export const DIV_CURRICULUM_LESSONS: readonly DivLessonConfig[] = [
  {
    id: 'div_tens_exact',
    badge: '차시 ① · (몇십) ÷ (몇) (내림 없음)',
    title: '60 ÷ 3 (끝자리 0까지 몫 완성!)',
    problemLabel: '60 ÷ 3 = 20',
    dividend: 60,
    divisor: 3,
    suppressUnderQTrap: false,
    summary:
      '십의 자리 6÷3=2를 먼저 쓰고, 일의 자리 0을 빠뜨리지 않고 몫의 0 벽돌을 쿵 채워 20을 완성합니다.',
    cardBgClass: 'bg-sky-50',
    btnBgClass: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  {
    id: 'div_tens_split',
    badge: '차시 ② · (몇십) ÷ (몇) (내림 있음)',
    title: '50 ÷ 2 (남은 10원 쪼개서 합체!)',
    problemLabel: '50 ÷ 2 = 25',
    dividend: 50,
    divisor: 2,
    suppressUnderQTrap: true,
    summary:
      '십의 자리 5÷2=2 뒤 남은 1(10원)과 내려온 0이 10으로 합체해 10÷2=5로 25가 됩니다.',
    cardBgClass: 'bg-emerald-50',
    btnBgClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    id: 'div_2by1_exact',
    badge: '차시 ③ · (몇십몇) ÷ (몇) (내림 없음)',
    title: '48 ÷ 2 (왼쪽 큰 자리부터 세로셈)',
    problemLabel: '48 ÷ 2 = 24',
    dividend: 48,
    divisor: 2,
    suppressUnderQTrap: true,
    summary:
      '나눗셈은 곱셈과 반대로 왼쪽부터! 4÷2=2를 먼저 쓰고 일의 자리 8을 내려 8÷2=4를 구합니다.',
    cardBgClass: 'bg-cyan-50',
    btnBgClass: 'bg-cyan-700 hover:bg-cyan-800 text-white',
  },
  {
    id: 'div_2by1_regroup',
    badge: '차시 ④ · (몇십몇) ÷ (몇) (내림 있음)',
    title: '52 ÷ 2 (남은 1과 2가 12로 합체!)',
    problemLabel: '52 ÷ 2 = 26',
    dividend: 52,
    divisor: 2,
    suppressUnderQTrap: true,
    summary:
      '십의 자리 5÷2=2 후 남은 1과 내려온 일의 자리 2가 엘리베이터에서 12로 합체해 12÷2=6을 씁니다.',
    cardBgClass: 'bg-teal-50',
    btnBgClass: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  {
    id: 'div_2by1_remainder',
    badge: '차시 ⑤ · 나머지가 있는 (몇십몇) ÷ (몇)',
    title: '47 ÷ 3 (나머지 < 나누는 수 철칙!)',
    problemLabel: '47 ÷ 3 = 15 … 2',
    dividend: 47,
    divisor: 3,
    suppressUnderQTrap: false,
    summary:
      '17÷3에서 몫을 4로 쓰면 나머지 5≥3 경광등! 나머지 2가 나누는 수 3보다 작을 때까지 나누고 검산합니다.',
    cardBgClass: 'bg-amber-50',
    btnBgClass: 'bg-amber-500 hover:bg-amber-600 text-slate-900',
  },
  {
    id: 'div_3by1_exact',
    badge: '차시 ⑥ · (세 자리) ÷ (한 자리) (세 자리 몫)',
    title: '486 ÷ 2 (백→십→일 3층 계단 컷)',
    problemLabel: '486 ÷ 2 = 243',
    dividend: 486,
    divisor: 2,
    suppressUnderQTrap: true,
    summary:
      '세 자리도 백(4÷2=2) → 십(8÷2=4) → 일(6÷2=3) 한 칸씩 계단처럼 내려오며 몫 세 자리를 채웁니다.',
    cardBgClass: 'bg-indigo-50',
    btnBgClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
  {
    id: 'div_3by1_two_digit_q',
    badge: '차시 ⑦ · (세 자리) ÷ (한 자리) (몫이 두 자리)',
    title: '247 ÷ 3 (앞자리 2<3 통과! 십의 자리부터)',
    problemLabel: '247 ÷ 3 = 82 … 1',
    dividend: 247,
    divisor: 3,
    suppressUnderQTrap: true,
    summary:
      '백의 자리 2는 3으로 못 나눠 통과하고, 24÷3=8을 십의 자리 위에 먼저 써서 두 자리 몫 82…1을 만듭니다.',
    cardBgClass: 'bg-violet-50',
    btnBgClass: 'bg-violet-600 hover:bg-violet-700 text-white',
  },
  {
    id: 'div_3by1_mid_zero',
    badge: '차시 ⑧ · (세 자리) ÷ (한 자리) (몫 중간 0)',
    title: '619 ÷ 3 (십의 자리 못 나눌 땐 0 벽돌!)',
    problemLabel: '619 ÷ 3 = 206 … 1',
    dividend: 619,
    divisor: 3,
    suppressUnderQTrap: false,
    summary:
      '6÷3=2 다음 십의 자리 1<3일 때 건너뛰면 경보! 십의 자리에 0 벽돌을 찍고 19÷3=6…1로 마무리합니다.',
    cardBgClass: 'bg-rose-50',
    btnBgClass: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
] as const;

export function getDivLessonConfig(id: DivLessonId): DivLessonConfig {
  return DIV_CURRICULUM_LESSONS.find((l) => l.id === id) ?? DIV_CURRICULUM_LESSONS[0];
}
