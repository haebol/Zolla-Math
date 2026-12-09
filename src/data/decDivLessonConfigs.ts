export type DecDivLessonId =
  | 'decdiv_25_2_d4'
  | 'decdiv_dot_drop_trap'
  | 'decdiv_1_32_d4'
  | 'decdiv_front_zero_trap'
  | 'decdiv_6_24_d3'
  | 'decdiv_mid_zero_trap'
  | 'decdiv_8_6_d4'
  | 'decdiv_append_zero_trap'
  | 'decdiv_3_d4';

export interface DecDivLessonConfig {
  id: DecDivLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const DEC_DIV_CURRICULUM_LESSONS: readonly DecDivLessonConfig[] = [
  {
    id: 'decdiv_25_2_d4',
    badge: '3차시 · 세로셈 소수점 올리기',
    title: '25.2 ÷ 4 (소수점 그대로 위로 쏙!)',
    problemLabel: '25.2 ÷ 4 = 6.3',
    summary: '나누어지는 수 25.2의 소수점을 몫 위에 수직으로 먼저 찍고 25÷4=6, 12÷4=3으로 6.3을 완성해요.',
  },
  {
    id: 'decdiv_dot_drop_trap',
    badge: '함정 · 소수점 실종 경광등',
    title: '25.2 ÷ 4 (63 ❌ → 6.3 ⭕)',
    problemLabel: '25.2 ÷ 4 = 6.3',
    summary: '자연수처럼 풀고 소수점을 안 찍어 63이라 쓰면 경광등! 몫 위 소수점부터 꼭 찍어요.',
  },
  {
    id: 'decdiv_1_32_d4',
    badge: '4차시 · 몫이 1보다 작은 나눗셈',
    title: '1.32 ÷ 4 (일의 자리 0. 으로 출발!)',
    problemLabel: '1.32 ÷ 4 = 0.33',
    summary: '1<4로 못 나눌 땐 일의 자리에 0 벽돌과 소수점(.)을 먼저 찍은 뒤 13÷4=3부터 계산해요.',
  },
  {
    id: 'decdiv_front_zero_trap',
    badge: '함정 · 앞 0. 빠뜨리기 경광등',
    title: '1.32 ÷ 4 (3.3 ❌ → 0.33 ⭕)',
    problemLabel: '1.32 ÷ 4 = 0.33',
    summary: '일의 자리 0을 비우고 3.3이라 적으면 경광등! 일의 자리에 0 벽돌과 점을 채워 0.33을 지켜요.',
  },
  {
    id: 'decdiv_6_24_d3',
    badge: '5차시 · 몫의 소수 아래 0 채우기',
    title: '6.24 ÷ 3 (가운데 못 나누면 0!)',
    problemLabel: '6.24 ÷ 3 = 2.08',
    summary: '6÷3=2 후 내려온 2<3이라 못 나눌 땐 소수 첫째 자리에 0 벽돌을 채우고 24÷3=8 → 2.08!',
  },
  {
    id: 'decdiv_mid_zero_trap',
    badge: '함정 · 전국 오답 1위 경광등',
    title: '6.24 ÷ 3 (2.8 ❌ → 2.08 ⭕)',
    problemLabel: '6.24 ÷ 3 = 2.08',
    summary: '2와 4를 한꺼번에 내려 2.8이라 적으면 경광등+꿀밤! 가운데 0 벽돌을 채워 2.08을 지켜요.',
  },
  {
    id: 'decdiv_8_6_d4',
    badge: '6차시 · 숨은 0 내려 끝까지 ÷',
    title: '8.6 ÷ 4 (뒤에 0 내려 2.15!)',
    problemLabel: '8.6 ÷ 4 = 2.15',
    summary: '6−4=2가 남았을 때 8.6 뒤에 숨은 0을 내려 20÷4=5까지 나누어떨어지게 완성해요.',
  },
  {
    id: 'decdiv_append_zero_trap',
    badge: '함정 · 나머지 2 멈춤 경광등',
    title: '8.6 ÷ 4 (2.1…2 ❌ → 2.15 ⭕)',
    problemLabel: '8.6 ÷ 4 = 2.15',
    summary: '몫을 소수로 구하는데 2.1…2로 멈추면 경광등! 8.60의 숨은 0을 내려 2.15까지 끝장을 봐요.',
  },
  {
    id: 'decdiv_3_d4',
    badge: '7차시 · (자연수) ÷ (자연수)',
    title: '3 ÷ 4 (3.00 변신 → 0.75!)',
    problemLabel: '3 ÷ 4 = 0.75',
    summary: '3 뒤에 숨은 소수점(.)과 0 두 개를 꺼내 3.00÷4를 계산해 0.75를 완성해요.',
  },
] as const;

export function getDecDivLessonConfig(id: DecDivLessonId): DecDivLessonConfig {
  return (
    DEC_DIV_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    DEC_DIV_CURRICULUM_LESSONS[0]
  );
}
