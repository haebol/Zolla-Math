export type FracMulLessonId =
  | 'fracmul_why_cancel'
  | 'fracmul_frac_x_whole'
  | 'fracmul_whole_denom_trap'
  | 'fracmul_whole_x_frac'
  | 'fracmul_area_model'
  | 'fracmul_cross_cancel'
  | 'fracmul_mixed_split_trap'
  | 'fracmul_mixed_steps'
  | 'fracmul_three_fracs';

export interface FracMulLessonConfig {
  id: FracMulLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const FRAC_MUL_CURRICULUM_LESSONS: readonly FracMulLessonConfig[] = [
  {
    id: 'fracmul_why_cancel',
    badge: '핵심 · 미리 약분 = 깃털 무게!',
    title: '5/12 × 8/15 (곱하기 전 미리 약분!)',
    problemLabel: '5/12 × 8/15 = 2/9',
    summary:
      '그냥 곱하면 40/180 무거운 돌덩이! 곱하기 전에 5↔15(1,3), 8↔12(2,3) 미리 약분해 깃털처럼 2/9를 구해요.',
  },
  {
    id: 'fracmul_frac_x_whole',
    badge: '기본 · (진분수) × (자연수)',
    title: '3/4 × 2 (자연수는 분자 위로 쏙!)',
    problemLabel: '3/4 × 2 = 1과 1/2',
    summary:
      '분모 4는 그대로 두고 자연수 2가 분자 위로 점프! 2↔4 미리 약분 또는 6/4 약분으로 1과 1/2을 완성해요.',
  },
  {
    id: 'fracmul_whole_denom_trap',
    badge: '함정 · 아래(분모) 출입금지!',
    title: '3/4 × 2 (6/8 · 3/8 ❌ → 1과 1/2 ⭕)',
    problemLabel: '3/4 × 2 = 1과 1/2',
    summary:
      '통분처럼 분모에도 ×2 하거나 분모에만 곱하면 경광등+꿀밤! 분모는 잠그고 자연수는 무조건 위(분자)에만 곱해요.',
  },
  {
    id: 'fracmul_whole_x_frac',
    badge: '기본 · (자연수) × (진분수)',
    title: '6 × 2/3 (‘6의 2/3’ = 약분 뒤 4!)',
    problemLabel: '6 × 2/3 = 4',
    summary:
      '6을 3묶음으로 나눈 것 중 2묶음! 계산은 6과 분모 3을 먼저 약분(2×2)해 깔끔하게 자연수 4를 완성해요.',
  },
  {
    id: 'fracmul_area_model',
    badge: '원리 · 겹친 밭 넓이 모델',
    title: '2/3 × 3/4 (3×4칸 중 겹친 6칸 → 1/2!)',
    problemLabel: '2/3 × 3/4 = 1/2',
    summary:
      '세로 2/3와 가로 3/4가 겹친 초록 밭 6칸(전체 12칸)! 분모는 분모끼리, 분자는 분자끼리 곱하고 약분해 1/2!',
  },
  {
    id: 'fracmul_cross_cancel',
    badge: '필살 · 대각선 X 레이저 약분!',
    title: '4/9 × 3/8 (위↔아래 X 레이저 1/6!)',
    problemLabel: '4/9 × 3/8 = 1/6',
    summary:
      '위(분자)와 아래(분모)라면 대각선도 X 레이저 약분 OK! 4↔8(1,2), 3↔9(1,3) 지우고 1/6을 구해요.',
  },
  {
    id: 'fracmul_mixed_split_trap',
    badge: '함정 · 대분수 쪼개기 땡!',
    title: '1과 1/2 × 2과 1/3 (2와 1/6 ❌ → 3과 1/2 ⭕)',
    problemLabel: '1과 1/2 × 2과 1/3 = 3과 1/2',
    summary:
      '자연수끼리(1×2), 분수끼리(1/2×1/3) 쪼개 곱해 2와 1/6 적으면 경광등! 가분수 3/2×7/3 변신으로 3과 1/2!',
  },
  {
    id: 'fracmul_mixed_steps',
    badge: '필살 · 대분수 3단계 마스터!',
    title: '2과 1/4 × 1과 1/3 (변신→X약분→3!)',
    problemLabel: '2과 1/4 × 1과 1/3 = 3',
    summary:
      '① 가분수 9/4×4/3 변신 ② 대각선 X약분(4↔4, 9↔3) ③ 남은 수 곱셈(3×1/1×1) 순서로 딱 3을 완성해요.',
  },
  {
    id: 'fracmul_three_fracs',
    badge: '도전 · 세 분수 도미노 약분 쇼!',
    title: '3/4 × 8/9 × 3/5 (한 줄 약분 → 2/5!)',
    problemLabel: '3/4 × 8/9 × 3/5 = 2/5',
    summary:
      '세 분수를 한 줄로 세우고 4↔8(1,2), 3↔9(1,3), 남은 3↔3(1,1) 도미노 약분으로 한 방에 2/5를 구해요.',
  },
] as const;

export function getFracMulLessonConfig(id: FracMulLessonId): FracMulLessonConfig {
  return (
    FRAC_MUL_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    FRAC_MUL_CURRICULUM_LESSONS[0]
  );
}
