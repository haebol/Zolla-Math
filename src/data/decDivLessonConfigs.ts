export type DecDivLessonId =
  | 'decdiv_25_2_d4'
  | 'decdiv_1_32_d4'
  | 'decdiv_6_24_d3'
  | 'decdiv_8_6_d4'
  | 'decdiv_3_d4'
  | 'decdiv_15_6_d3';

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
    badge: '3차시 · 소수점 위로 쏙',
    title: '25.2 ÷ 4 (점 실종 63❌ → 6.3⭕)',
    problemLabel: '25.2 ÷ 4 = 6.3',
    summary: '점 안 찍고 63이라 쓰면 경광등+꿀밤! 몫 위 소수점(.)을 수직으로 먼저 찍어 6.3을 완성해요.',
  },
  {
    id: 'decdiv_1_32_d4',
    badge: '4차시 · 몫이 1보다 작은 소수',
    title: '1.32 ÷ 4 (3.3❌ → 0.33⭕)',
    problemLabel: '1.32 ÷ 4 = 0.33',
    summary: '앞 0을 빼먹고 3.3이라 쓰면 경광등! 1<4일 땐 일의 자리 0 벽돌과 점(.)으로 0.33 출발!',
  },
  {
    id: 'decdiv_6_24_d3',
    badge: '5차시 · 가운데 0 사수 함정',
    title: '6.24 ÷ 3 (전국 오답 1위 2.8❌ → 2.08⭕)',
    problemLabel: '6.24 ÷ 3 = 2.08',
    summary: '2·4를 함께 내려 2.8이라 적으면 경광등+꿀밤! 못 나눈 2 위 0 벽돌을 채워 2.08을 지켜요.',
  },
  {
    id: 'decdiv_8_6_d4',
    badge: '6차시 · 숨은 0 내려 끝까지',
    title: '8.6 ÷ 4 (나머지 2 멈춤❌ → 2.15⭕)',
    problemLabel: '8.6 ÷ 4 = 2.15',
    summary: '나머지 2에서 멈추면 경광등! 8.6=8.60 숨은 0을 내려 20÷4=5까지 2.15를 완성해요.',
  },
  {
    id: 'decdiv_3_d4',
    badge: '7차시 · (자연수) ÷ (자연수)',
    title: '3 ÷ 4 (3.00 변신 → 0.75⭕)',
    problemLabel: '3 ÷ 4 = 0.75',
    summary: '점 없이 7.5❌ 쓰면 경광등! 3 뒤에 숨은 점과 00을 꺼내 3.00÷4=0.75를 완성해요.',
  },
  {
    id: 'decdiv_15_6_d3',
    badge: '8차시 · 몫 어림 소수점 확인',
    title: '15.6 ÷ 3 (52❌ → 어림 5 근처 5.2⭕)',
    problemLabel: '15.6 ÷ 3 = 5.2',
    summary: '15÷3=5 어림을 무시하고 52❌ 쓰면 경광등! 어림값 5로 소수점 위치를 확정해 5.2 완성!',
  },
] as const;

export function getDecDivLessonConfig(id: DecDivLessonId): DecDivLessonConfig {
  return (
    DEC_DIV_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    DEC_DIV_CURRICULUM_LESSONS[0]
  );
}
