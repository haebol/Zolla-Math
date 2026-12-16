export type DecAddLessonId =
  | 'decadd_14_p_025'
  | 'decadd_right_align_trap'
  | 'decadd_024_p_035'
  | 'decadd_07_p_08'
  | 'decadd_135_p_065'
  | 'decadd_24_p_137'
  | 'decadd_15_m_08'
  | 'decadd_32_m_145'
  | 'decadd_drop_digit_trap'
  | 'decadd_3_m_145'
  | 'decadd_whole_sub_trap';

export interface DecAddLessonConfig {
  id: DecAddLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const DEC_ADD_CURRICULUM_LESSONS: readonly DecAddLessonConfig[] = [
  {
    id: 'decadd_14_p_025',
    badge: '1원칙 · 소수점 세로 줄맞춤',
    title: '1.4 + 0.25 (소수점 일렬로 줄맞춤!)',
    problemLabel: '1.4 + 0.25 = 1.65',
    summary: '덧셈·뺄셈은 무조건 소수점을 세로 일렬로 맞춘 뒤 빈칸에 0을 채워 1.40 + 0.25 = 1.65를 구해요.',
  },
  {
    id: 'decadd_right_align_trap',
    badge: '함정 · 오른쪽 끝 맞춤 경광등',
    title: '1.4 + 0.25 (0.39 ❌ → 1.65 ⭕)',
    problemLabel: '1.4 + 0.25 = 1.65',
    summary: '곱셈처럼 오른쪽 끝에 맞추면 자리가 뒤섞여 0.39 대참사! 경광등+꿀밤으로 소수점 줄맞춤 1.65를 지켜요.',
  },
  {
    id: 'decadd_024_p_035',
    badge: '덧셈 · 첫째·둘째 자리 기본',
    title: '0.24 + 0.35 (소수점 자물쇠 세로셈!)',
    problemLabel: '0.24 + 0.35 = 0.59',
    summary: '소수점을 자물쇠로 딱 고정하고 같은 자리끼리 4+5=9, 2+3=5 더한 뒤 소수점을 그대로 내려 0.59를 완성해요.',
  },
  {
    id: 'decadd_07_p_08',
    badge: '덧셈 · 소수점 넘어 받아올림',
    title: '0.7 + 0.8 (0.1 10개 → 자연수 1 점프!)',
    problemLabel: '0.7 + 0.8 = 1.5',
    summary: '소수 첫째 자리 7+8=15에서 10개는 자연수 1로 일의 자리 위에 받아올림해 1.5를 완성해요.',
  },
  {
    id: 'decadd_135_p_065',
    badge: '정리 · 끝자리 0 쓱싹 삭제',
    title: '1.35 + 0.65 (2.00 → 딱 자연수 2!)',
    problemLabel: '1.35 + 0.65 = 2',
    summary: '도미노 받아올림으로 2.00을 구한 뒤, 소수 맨 끝자리 0 두 개를 깔끔하게 지워 2로 정리해요.',
  },
  {
    id: 'decadd_24_p_137',
    badge: '덧셈 · 자릿수 다를 때 0 소환',
    title: '2.4 + 1.37 (2.40 변신 → 3.77!)',
    problemLabel: '2.4 + 1.37 = 3.77',
    summary: '소수 칸 수가 다를 땐 짧은 2.4 뒤에 주황 0 벽돌을 채워 2.40 + 1.37 = 3.77을 완성해요.',
  },
  {
    id: 'decadd_15_m_08',
    badge: '뺄셈 · 1 빌려와 +10 받아내림',
    title: '1.5 - 0.8 (자연수 0. 꼭 쓰기 → 0.7!)',
    problemLabel: '1.5 - 0.8 = 0.7',
    summary: '5에서 8을 못 빼면 일의 자리 1에서 빌려 15-8=7을 구하고, 일의 자리에 남은 0과 소수점을 꼭 적어요.',
  },
  {
    id: 'decadd_32_m_145',
    badge: '뺄셈 · 자릿수 다른 연쇄 받아내림',
    title: '3.2 - 1.45 (0 채우고 2·11·10! → 1.75)',
    problemLabel: '3.2 - 1.45 = 1.75',
    summary: '3.2 뒤에 주황 0 벽돌을 채워 3.20을 만든 뒤, 연쇄 받아내림으로 10-5=5, 11-4=7, 2-1=1 → 1.75!',
  },
  {
    id: 'decadd_drop_digit_trap',
    badge: '함정 · 5 그냥 내리기 경광등',
    title: '3.2 - 1.45 (1.85 ❌ → 1.75 ⭕)',
    problemLabel: '3.2 - 1.45 = 1.75',
    summary: '뺄셈인데 위 칸이 비었다고 5를 그대로 내려 1.85라 적으면 경광등! 0 벽돌을 채워 10-5=5를 계산해요.',
  },
  {
    id: 'decadd_3_m_145',
    badge: '필살 · (자연수) - (소수) .00 마법',
    title: '3 - 1.45 (숨은 3.00 깨워 → 1.55!)',
    problemLabel: '3 - 1.45 = 1.55',
    summary: '자연수 3 뒤 숨은 소수점과 00을 깨워 3.00을 만들고, 2·9·10 연쇄 받아내림으로 1.55를 완성해요.',
  },
  {
    id: 'decadd_whole_sub_trap',
    badge: '함정 · 소수 그대로 붙이기 경광등',
    title: '3 - 1.45 (2.45 ❌ → 1.55 ⭕)',
    problemLabel: '3 - 1.45 = 1.55',
    summary: '3-1=2 뒤 .45를 그대로 붙여 2.45라 적으면 경광등+꿀밤! 자연수 1에서도 0.45를 꼭 빼야 1.55!',
  },
] as const;

export function getDecAddLessonConfig(id: DecAddLessonId): DecAddLessonConfig {
  return (
    DEC_ADD_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    DEC_ADD_CURRICULUM_LESSONS[0]
  );
}
