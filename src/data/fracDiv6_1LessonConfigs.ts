export type FracDiv6_1LessonId =
  | 'fracdiv61_one_div_nat'
  | 'fracdiv61_nat_div_nat'
  | 'fracdiv61_improper_quotient'
  | 'fracdiv61_order_swap_trap'
  | 'fracdiv61_num_divisible'
  | 'fracdiv61_equiv_scale'
  | 'fracdiv61_mul_reciprocal'
  | 'fracdiv61_mul_instead_trap'
  | 'fracdiv61_improper_div_nat'
  | 'fracdiv61_mixed_div_nat'
  | 'fracdiv61_mixed_split_trap'
  | 'fracdiv61_forget_reduce_trap';

export interface FracDiv6_1LessonConfig {
  id: FracDiv6_1LessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const FRAC_DIV6_1_CURRICULUM_LESSONS: readonly FracDiv6_1LessonConfig[] = [
  {
    id: 'fracdiv61_one_div_nat',
    badge: '1차시 · 1 ÷ 자연수 기초',
    title: '1 ÷ 4 (피자 1판 ÷ 4명 → 1/4판!)',
    problemLabel: '1 ÷ 4 = 1/4',
    summary:
      '피자 1판을 4명이 똑같이 나누면 한 사람 몫은 1/4! 나누어지는 1이 분자, 나누는 수 4가 아래 분모로 들어가요.',
  },
  {
    id: 'fracdiv61_nat_div_nat',
    badge: '2차시 · ▲ ÷ ● = ▲/● 만능 규칙!',
    title: '3 ÷ 4 (앞 수가 분자! 뒤 수가 분모!)',
    problemLabel: '3 ÷ 4 = 3/4',
    summary:
      '피자 3판에서 1/4조각씩 모으면 3/4! 나눗셈 기호 ÷의 앞 수(3)는 위(분자), 뒤 수(4)는 아래(분모)로 쏙 들어가요.',
  },
  {
    id: 'fracdiv61_improper_quotient',
    badge: '3차시 · 가분수 → 대분수 변환',
    title: '5 ÷ 3 (5/3 → 1과 2/3 대분수!)',
    problemLabel: '5 ÷ 3 = 1과 2/3',
    summary:
      '빵 5개를 3명이 나누면 5/3! 앞의 수가 뒤의 수보다 크면 가분수 5/3을 대분수 1과 2/3으로 고쳐 완성해요.',
  },
  {
    id: 'fracdiv61_order_swap_trap',
    badge: '함정 · 큰 수가 분모?! 순서 뒤집기 땡!',
    title: '3 ÷ 5 (5/3 ❌ → 3/5 ⭕)',
    problemLabel: '3 ÷ 5 = 3/5',
    summary:
      '습관처럼 3 ÷ 5를 5/3 ❌로 뒤집어 적으면 경광등! 3개÷5명이므로 앞(3)이 위(분자), 뒤(5)가 아래(분모) → 3/5!',
  },
  {
    id: 'fracdiv61_num_divisible',
    badge: '4차시 · 분자가 자연수의 배수일 때!',
    title: '6/7 ÷ 3 (분모 7 잠그고 6 ÷ 3 = 2/7!)',
    problemLabel: '6/7 ÷ 3 = 2/7',
    summary:
      '1/7 조각 6개를 3명에게 나누어 주면 2조각씩! 분모 7은 자물쇠로 잠그고 분자 6만 3으로 나누어 2/7을 구해요.',
  },
  {
    id: 'fracdiv61_equiv_scale',
    badge: '5차시 · 배수 분수로 잘게 쪼개기!',
    title: '3/5 ÷ 2 (6/10 ÷ 2 = 3/10!)',
    problemLabel: '3/5 ÷ 2 = 3/10',
    summary:
      '3이 2로 안 나누어떨어지면 분모·분자에 ×2! 크기가 같은 6/10로 쪼갠 뒤 분자 6 ÷ 2 = 3/10을 완성해요.',
  },
  {
    id: 'fracdiv61_mul_reciprocal',
    badge: '6차시 · 만능 공식 ÷ ● = × 1/●!',
    title: '3/5 ÷ 4 (3/5 × 1/4 = 3/20!)',
    problemLabel: '3/5 ÷ 4 = 3/20',
    summary:
      '4로 나눈다는 건 4등분한 것 중 1칸(1/4)을 구하는 것! ÷ 4를 × 1/4로 바꾸면 나누어떨어지든 말든 3/20 1초 컷!',
  },
  {
    id: 'fracdiv61_mul_instead_trap',
    badge: '함정 · 분자에 곱하면 2배 뻥튀기!',
    title: '3/5 ÷ 2 (6/5 ❌ → 3/10 ⭕)',
    problemLabel: '3/5 ÷ 2 = 3/10',
    summary:
      '3/5 ÷ 2를 (3×2)/5 = 6/5 ❌ 로 쓰면 반대로 2배 커져 경광등! 나누는 수 2는 아래(분모)로 곱해 3/10을 지켜요.',
  },
  {
    id: 'fracdiv61_improper_div_nat',
    badge: '7차시 · 가분수 ÷ 자연수 대각선 약분!',
    title: '9/4 ÷ 6 (× 1/6 → 9↔6 X약분 = 3/8!)',
    problemLabel: '9/4 ÷ 6 = 3/8',
    summary:
      '9/4 × 1/6로 바꾼 뒤 계산 전 분자 9와 분모 6을 3으로 먼저 X약분! 3/4 × 1/2 = 3/8이 실수 없이 완성돼요.',
  },
  {
    id: 'fracdiv61_mixed_div_nat',
    badge: '8차시 · 대분수 ÷ 자연수 3단계!',
    title: '2와 2/3 ÷ 4 (8/3 × 1/4 → 2/3!)',
    problemLabel: '2와 2/3 ÷ 4 = 2/3',
    summary:
      '① 대분수를 가분수 8/3으로 변신 ② × 1/4 곱셈 변환 ③ 8↔4 대각선 X약분(2, 1)으로 깔끔하게 2/3을 완성해요.',
  },
  {
    id: 'fracdiv61_mixed_split_trap',
    badge: '함정 · 자연수만 나누고 분수 깜빡!',
    title: '4와 1/3 ÷ 2 (2와 1/3 ❌ → 2와 1/6 ⭕)',
    problemLabel: '4와 1/3 ÷ 2 = 2와 1/6',
    summary:
      '자연수만 4÷2=2로 나누고 1/3을 그대로 붙여 2와 1/3 ❌ 쓰면 경광등! 가분수 13/3 × 1/2 = 13/6 = 2와 1/6!',
  },
  {
    id: 'fracdiv61_forget_reduce_trap',
    badge: '함정 · 마지막 기약분수 약분 깜빡!',
    title: '6/8 ÷ 3 (6/24 ❌ → 1/4 ⭕)',
    problemLabel: '6/8 ÷ 3 = 1/4',
    summary:
      '6/8 × 1/3 = 6/24에서 멈추면 기약분수 미완성 경광등! 6↔3 X약분 또는 6/24 ÷ 6으로 꼭 기약분수 1/4 완성!',
  },
] as const;

export function getFracDiv6_1LessonConfig(id: FracDiv6_1LessonId): FracDiv6_1LessonConfig {
  return (
    FRAC_DIV6_1_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    FRAC_DIV6_1_CURRICULUM_LESSONS[0]
  );
}
