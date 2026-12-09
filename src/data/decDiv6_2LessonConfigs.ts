export type DecDiv6_2LessonId =
  | 'decdiv62_1_25_d05'
  | 'decdiv62_shift_mismatch_trap'
  | 'decdiv62_6_d04'
  | 'decdiv62_8_24_d04_trap'
  | 'decdiv62_8_5_d25'
  | 'decdiv62_4_7_d08_trap'
  | 'decdiv62_5_d07_round';

export interface DecDiv6_2LessonConfig {
  id: DecDiv6_2LessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const DEC_DIV6_2_CURRICULUM_LESSONS: readonly DecDiv6_2LessonConfig[] = [
  {
    id: 'decdiv62_1_25_d05',
    badge: '4차시 · 소수점 똑같이 옮기기',
    title: '1.25 ÷ 0.5 (같은 칸 수 1칸 점프!)',
    problemLabel: '1.25 ÷ 0.5 = 2.5',
    summary: '나누는 수 0.5를 자연수 5로 1칸 옮기면 앞의 1.25도 똑같이 1칸 옮겨 12.5 ÷ 5 = 2.5를 구해요.',
  },
  {
    id: 'decdiv62_shift_mismatch_trap',
    badge: '함정 · 딴 칸수 이동 경광등',
    title: '1.25 ÷ 0.5 (25 ❌ → 2.5 ⭕)',
    problemLabel: '1.25 ÷ 0.5 = 2.5',
    summary: '0.5는 1칸, 1.25는 2칸 옮겨 125÷5=25라 쓰면 경광등! 기준은 무조건 나누는 수(1칸)!',
  },
  {
    id: 'decdiv62_6_d04',
    badge: '5차시 · (자연수) ÷ (소수)',
    title: '6 ÷ 0.4 (숨은 .0 깨워 60 ÷ 4!)',
    problemLabel: '6 ÷ 0.4 = 15',
    summary: '0.4가 1칸 옮기면 자연수 6 뒤 숨은 .0도 1칸 옮겨 60! 60 ÷ 4 = 15를 세로셈으로 완성해요.',
  },
  {
    id: 'decdiv62_8_24_d04_trap',
    badge: '함정 · 몫 중간 0 실종 경광등',
    title: '8.24 ÷ 0.4 (2.6 ❌ → 20.6 ⭕)',
    problemLabel: '8.24 ÷ 0.4 = 20.6',
    summary: '82.4 ÷ 4에서 2<4라 못 나눌 때 0을 빼먹고 2.6이라 쓰면 경광등! 일의 자리 0 벽돌을 쿵 채워요.',
  },
  {
    id: 'decdiv62_8_5_d25',
    badge: '6차시 · 나누어 주고 남는 양',
    title: '8.5 ÷ 2.5 (몫 3 · 남는 양 1m!)',
    problemLabel: '8.5 ÷ 2.5 = 3 … 1',
    summary: '85 ÷ 25로 자연수 몫 3을 구하고 남은 10에는 옮기기 전 원래 점을 내려 1.0m(1m)를 찾아요.',
  },
  {
    id: 'decdiv62_4_7_d08_trap',
    badge: '함정 · 전국 오답 1위 경광등',
    title: '4.7 ÷ 0.8 (나머지 7 ❌ → 0.7 ⭕)',
    problemLabel: '4.7 ÷ 0.8 = 5 … 0.7',
    summary: '47 ÷ 8 = 몫 5, 남은 7! 나머지를 7이라 쓰면 경광등! 원래 소수점을 뚝 떨어뜨려 0.7을 지켜요.',
  },
  {
    id: 'decdiv62_5_d07_round',
    badge: '7차시 · 끝없는 몫 반올림',
    title: '5 ÷ 0.7 (7.14… → 반올림 약 7.1!)',
    problemLabel: '5 ÷ 0.7 ≈ 7.1',
    summary: '50 ÷ 7 = 7.14… 끝없이 이어질 땐 구하려는 소수 첫째 자리 다음(둘째 자리 4)을 보고 버림해요.',
  },
] as const;

export function getDecDiv6_2LessonConfig(id: DecDiv6_2LessonId): DecDiv6_2LessonConfig {
  return (
    DEC_DIV6_2_CURRICULUM_LESSONS.find((l) => l.id === id) ??
    DEC_DIV6_2_CURRICULUM_LESSONS[0]
  );
}
