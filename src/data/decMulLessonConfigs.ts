export type DecMulLessonId =
  | 'decmul_04_x_3'
  | 'decmul_24_x_3'
  | 'decmul_align_trap'
  | 'decmul_6_x_05'
  | 'decmul_24_x_13'
  | 'decmul_12_x_004'
  | 'decmul_leading_zero_trap'
  | 'decmul_trailing_zero_trap';

export interface DecMulLessonConfig {
  id: DecMulLessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const DEC_MUL_CURRICULUM_LESSONS: readonly DecMulLessonConfig[] = [
  {
    id: 'decmul_04_x_3',
    badge: '1차시 · (1보다 작은 소수) × (자연수)',
    title: '0.4 × 3 (소수점 1칸 점프!)',
    problemLabel: '0.4 × 3 = 1.2',
    summary: '4×3=12를 먼저 구한 뒤 0.4의 소수 1자리만큼 왼쪽으로 1칸 점 찍어 1.2를 완성해요.',
  },
  {
    id: 'decmul_24_x_3',
    badge: '2차시 · (1보다 큰 소수) × (자연수)',
    title: '2.4 × 3 (받아올림 + 점 1칸!)',
    problemLabel: '2.4 × 3 = 7.2',
    summary: '4×3=12에서 1을 올리고 2×3+1=7로 72를 만든 뒤, 소수 1칸 점을 찍어 7.2!',
  },
  {
    id: 'decmul_align_trap',
    badge: '함정 · 곱셈 세로셈 줄맞춤 규칙',
    title: '2.5 × 3 (오른쪽 끝맞춤 필수!)',
    problemLabel: '2.5 × 3 = 7.5',
    summary: '덧셈처럼 소수점 줄맞춤하면 경광등! 오른쪽 끝숫자 5와 3을 딱 맞춰 7.5를 완성해요.',
  },
  {
    id: 'decmul_6_x_05',
    badge: '3차시 · (자연수) × (소수)',
    title: '6 × 0.5 (1칸 점 3.0 → 끝 0 삭제!)',
    problemLabel: '6 × 0.5 = 3',
    summary: '6×5=30을 구하고 1칸 왼쪽에 소수점을 찍어 3.0을 만든 뒤 끝 0을 지워 3!',
  },
  {
    id: 'decmul_24_x_13',
    badge: '5차시 · (소수) × (소수) 2층 세로셈',
    title: '2.4 × 1.3 (2층 0벽돌 + 2칸 점!)',
    problemLabel: '2.4 × 1.3 = 3.12',
    summary: '1층 72 + 2층 240(0 벽돌!) = 312! 1칸+1칸=2칸 왼쪽에 소수점 콕 찍어 3.12!',
  },
  {
    id: 'decmul_12_x_004',
    badge: '5차시 심화 · 자릿수 더하기 대원칙',
    title: '1.2 × 0.04 (1칸 + 2칸 = 3칸!)',
    problemLabel: '1.2 × 0.04 = 0.048',
    summary: '12×4=48을 구한 뒤 소수 1자리+2자리=3칸 왼쪽 점프! 모자란 앞자리에 0 채워 0.048!',
  },
  {
    id: 'decmul_leading_zero_trap',
    badge: '함정 · 빈자리에 0 채우기!',
    title: '0.2 × 0.3 (0.6 ❌ → 0.06 ⭕)',
    problemLabel: '0.2 × 0.3 = 0.06',
    summary: '2×3=6에서 1+1=2칸 점프! 0.6으로 착각하면 경광등! 빈칸에 0을 채워 0.06!',
  },
  {
    id: 'decmul_trailing_zero_trap',
    badge: '함정 · 끝자리 0 삭제 순서!',
    title: '2.5 × 0.4 (1.00 찍고 → 끝 0 컷!)',
    problemLabel: '2.5 × 0.4 = 1',
    summary: '25×4=100에서 0을 먼저 지우면 0.01 대참사! 먼저 2칸 점 1.00 찍은 뒤 끝 0 삭제 → 1!',
  },
] as const;

export function getDecMulLessonConfig(id: DecMulLessonId): DecMulLessonConfig {
  return (
    DEC_MUL_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    DEC_MUL_CURRICULUM_LESSONS[0]
  );
}
