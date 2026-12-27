import { UnitId } from '../types/card';
import { VACATION_12_UNITS } from './vacation12Cards';
import { VACATION_22_UNITS } from './vacation22Cards';
import { VACATION_32_UNITS } from './vacation32Cards';
import { VACATION_42_UNITS } from './vacation42Cards';
import { VACATION_52_UNITS } from './vacation52Cards';
import { VACATION_62_UNITS } from './vacation62Cards';

export interface CurriculumUnitSlot {
  code: string;
  unitId?: UnitId;
  grade: '1' | '2' | '3' | '4' | '5' | '6';
  semester: '1' | '2';
  semesterLabel: string;
  title: string;
  domain: '연산' | '도형' | '측정' | '자료·규칙';
  side: 'left' | 'right';
}

export const CURRICULUM_UNIT_SLOTS: readonly CurriculumUnitSlot[] = [
  // ===== LEFT COLUMN: 1~3학년 (36단원) =====
  // 1-1 (5)
  { code: '1-1-1', unitId: '1-1-1', grade: '1', semester: '1', semesterLabel: '1-1', title: '9까지의 수', domain: '연산', side: 'left' },
  { code: '1-1-2', unitId: '1-1-2', grade: '1', semester: '1', semesterLabel: '1-1', title: '여러 가지 모양', domain: '도형', side: 'left' },
  { code: '1-1-3', unitId: '1-1-3', grade: '1', semester: '1', semesterLabel: '1-1', title: '덧셈과 뺄셈', domain: '연산', side: 'left' },
  { code: '1-1-4', unitId: '1-1-4', grade: '1', semester: '1', semesterLabel: '1-1', title: '비교하기', domain: '측정', side: 'left' },
  { code: '1-1-5', unitId: '1-1-5', grade: '1', semester: '1', semesterLabel: '1-1', title: '50까지의 수', domain: '연산', side: 'left' },

  // 1-2 (6)
  { code: '1-2-1', unitId: '1-2-1', grade: '1', semester: '2', semesterLabel: '1-2', title: '100까지의 수', domain: '연산', side: 'left' },
  { code: '1-2-2', unitId: '1-2-2', grade: '1', semester: '2', semesterLabel: '1-2', title: '덧셈과 뺄셈(1)', domain: '연산', side: 'left' },
  { code: '1-2-3', unitId: '1-2-3', grade: '1', semester: '2', semesterLabel: '1-2', title: '여러 가지 모양', domain: '도형', side: 'left' },
  { code: '1-2-4', unitId: '1-2-4', grade: '1', semester: '2', semesterLabel: '1-2', title: '덧셈과 뺄셈(2)', domain: '연산', side: 'left' },
  { code: '1-2-5', unitId: '1-2-5', grade: '1', semester: '2', semesterLabel: '1-2', title: '시계 보기와 규칙 찾기', domain: '측정', side: 'left' },
  { code: '1-2-6', unitId: '1-2-6', grade: '1', semester: '2', semesterLabel: '1-2', title: '덧셈과 뺄셈(3)', domain: '연산', side: 'left' },

  // 2-1 (6)
  { code: '2-1-1', unitId: '2-1-1', grade: '2', semester: '1', semesterLabel: '2-1', title: '세 자리 수', domain: '연산', side: 'left' },
  { code: '2-1-2', unitId: '2-1-2', grade: '2', semester: '1', semesterLabel: '2-1', title: '여러 가지 도형', domain: '도형', side: 'left' },
  { code: '2-1-3', unitId: '2-1-3', grade: '2', semester: '1', semesterLabel: '2-1', title: '덧셈과 뺄셈', domain: '연산', side: 'left' },
  { code: '2-1-4', unitId: '2-1-4', grade: '2', semester: '1', semesterLabel: '2-1', title: '길이 재기', domain: '측정', side: 'left' },
  { code: '2-1-5', unitId: '2-1-5', grade: '2', semester: '1', semesterLabel: '2-1', title: '분류하기', domain: '자료·규칙', side: 'left' },
  { code: '2-1-6', unitId: '2-1-6', grade: '2', semester: '1', semesterLabel: '2-1', title: '곱셈', domain: '연산', side: 'left' },

  // 2-2 (6)
  { code: '2-2-1', unitId: '2-2-1', grade: '2', semester: '2', semesterLabel: '2-2', title: '네 자리 수', domain: '연산', side: 'left' },
  { code: '2-2-2', unitId: '2-2-2', grade: '2', semester: '2', semesterLabel: '2-2', title: '곱셈구구', domain: '연산', side: 'left' },
  { code: '2-2-3', unitId: '2-2-3', grade: '2', semester: '2', semesterLabel: '2-2', title: '길이 재기', domain: '측정', side: 'left' },
  { code: '2-2-4', unitId: '2-2-4', grade: '2', semester: '2', semesterLabel: '2-2', title: '시각과 시간', domain: '측정', side: 'left' },
  { code: '2-2-5', unitId: '2-2-5', grade: '2', semester: '2', semesterLabel: '2-2', title: '표와 그래프', domain: '자료·규칙', side: 'left' },
  { code: '2-2-6', unitId: '2-2-6', grade: '2', semester: '2', semesterLabel: '2-2', title: '규칙 찾기', domain: '자료·규칙', side: 'left' },

  // 3-1 (7: 3-1-5 길이/시간 분리 포함)
  { code: '3-1-1', unitId: '3-1-1', grade: '3', semester: '1', semesterLabel: '3-1', title: '덧셈과 뺄셈', domain: '연산', side: 'left' },
  { code: '3-1-2', unitId: '3-1-2', grade: '3', semester: '1', semesterLabel: '3-1', title: '평면도형', domain: '도형', side: 'left' },
  { code: '3-1-3', unitId: '3-1-3', grade: '3', semester: '1', semesterLabel: '3-1', title: '나눗셈', domain: '연산', side: 'left' },
  { code: '3-1-4', unitId: '3-1-4', grade: '3', semester: '1', semesterLabel: '3-1', title: '곱셈', domain: '연산', side: 'left' },
  { code: '3-1-5L', unitId: '3-1-5L', grade: '3', semester: '1', semesterLabel: '3-1', title: '길이', domain: '측정', side: 'left' },
  { code: '3-1-5', unitId: '3-1-5', grade: '3', semester: '1', semesterLabel: '3-1', title: '시간', domain: '측정', side: 'left' },
  { code: '3-1-6', unitId: '3-1-6', grade: '3', semester: '1', semesterLabel: '3-1', title: '분수와 소수', domain: '연산', side: 'left' },

  // 3-2 (6)
  { code: '3-2-1', unitId: '3-2-1', grade: '3', semester: '2', semesterLabel: '3-2', title: '곱셈', domain: '연산', side: 'left' },
  { code: '3-2-2', unitId: '3-2-2', grade: '3', semester: '2', semesterLabel: '3-2', title: '나눗셈', domain: '연산', side: 'left' },
  { code: '3-2-3', unitId: '3-2-3', grade: '3', semester: '2', semesterLabel: '3-2', title: '원', domain: '도형', side: 'left' },
  { code: '3-2-4', unitId: '3-2-4', grade: '3', semester: '2', semesterLabel: '3-2', title: '분수', domain: '연산', side: 'left' },
  { code: '3-2-5', unitId: '3-2-5', grade: '3', semester: '2', semesterLabel: '3-2', title: '무게와 들이', domain: '측정', side: 'left' },
  { code: '3-2-6', unitId: '3-2-6', grade: '3', semester: '2', semesterLabel: '3-2', title: '자료와 그림그래프', domain: '자료·규칙', side: 'left' },

  // ===== RIGHT COLUMN: 4~6학년 (36단원) =====
  // 4-1 (6)
  { code: '4-1-1', unitId: '4-1-1', grade: '4', semester: '1', semesterLabel: '4-1', title: '큰 수', domain: '연산', side: 'right' },
  { code: '4-1-2', unitId: '4-1-2', grade: '4', semester: '1', semesterLabel: '4-1', title: '각도', domain: '도형', side: 'right' },
  { code: '4-1-3', unitId: '4-1-3', grade: '4', semester: '1', semesterLabel: '4-1', title: '곱셈과 나눗셈', domain: '연산', side: 'right' },
  { code: '4-1-4', unitId: '4-1-4', grade: '4', semester: '1', semesterLabel: '4-1', title: '평면도형의 이동', domain: '도형', side: 'right' },
  { code: '4-1-5', unitId: '4-1-5', grade: '4', semester: '1', semesterLabel: '4-1', title: '자료와 막대그래프', domain: '자료·규칙', side: 'right' },
  { code: '4-1-6', unitId: '4-1-6', grade: '4', semester: '1', semesterLabel: '4-1', title: '규칙 찾기', domain: '자료·규칙', side: 'right' },

  // 4-2 (6)
  { code: '4-2-1', unitId: '4-2-1', grade: '4', semester: '2', semesterLabel: '4-2', title: '분수의 덧셈과 뺄셈', domain: '연산', side: 'right' },
  { code: '4-2-2', unitId: '4-2-2', grade: '4', semester: '2', semesterLabel: '4-2', title: '삼각형', domain: '도형', side: 'right' },
  { code: '4-2-3', unitId: '4-2-3', grade: '4', semester: '2', semesterLabel: '4-2', title: '소수의 덧셈과 뺄셈', domain: '연산', side: 'right' },
  { code: '4-2-4', unitId: '4-2-4', grade: '4', semester: '2', semesterLabel: '4-2', title: '사각형', domain: '도형', side: 'right' },
  { code: '4-2-5', unitId: '4-2-5', grade: '4', semester: '2', semesterLabel: '4-2', title: '자료와 꺾은선그래프', domain: '자료·규칙', side: 'right' },
  { code: '4-2-6', unitId: '4-2-6', grade: '4', semester: '2', semesterLabel: '4-2', title: '다각형', domain: '도형', side: 'right' },

  // 5-1 (6)
  { code: '5-1-1', unitId: '5-1-1', grade: '5', semester: '1', semesterLabel: '5-1', title: '자연수의 혼합 계산', domain: '연산', side: 'right' },
  { code: '5-1-2', unitId: '5-1-2', grade: '5', semester: '1', semesterLabel: '5-1', title: '약수와 배수', domain: '연산', side: 'right' },
  { code: '5-1-3', unitId: '5-1-3', grade: '5', semester: '1', semesterLabel: '5-1', title: '대응 관계', domain: '자료·규칙', side: 'right' },
  { code: '5-1-4', unitId: '5-1-4', grade: '5', semester: '1', semesterLabel: '5-1', title: '약분과 통분', domain: '연산', side: 'right' },
  { code: '5-1-5', unitId: '5-1-5', grade: '5', semester: '1', semesterLabel: '5-1', title: '분수의 덧셈과 뺄셈', domain: '연산', side: 'right' },
  { code: '5-1-6', unitId: '5-1-6', grade: '5', semester: '1', semesterLabel: '5-1', title: '다각형 둘레와 넓이', domain: '측정', side: 'right' },

  // 5-2 (6)
  { code: '5-2-1', unitId: '5-2-1', grade: '5', semester: '2', semesterLabel: '5-2', title: '수의 범위와 어림하기', domain: '연산', side: 'right' },
  { code: '5-2-2', unitId: '5-2-2', grade: '5', semester: '2', semesterLabel: '5-2', title: '분수의 곱셈', domain: '연산', side: 'right' },
  { code: '5-2-3', unitId: '5-2-3', grade: '5', semester: '2', semesterLabel: '5-2', title: '합동과 대칭', domain: '도형', side: 'right' },
  { code: '5-2-4', unitId: '5-2-4', grade: '5', semester: '2', semesterLabel: '5-2', title: '소수의 곱셈', domain: '연산', side: 'right' },
  { code: '5-2-5', unitId: '5-2-5', grade: '5', semester: '2', semesterLabel: '5-2', title: '직육면체', domain: '도형', side: 'right' },
  { code: '5-2-6', unitId: '5-2-6', grade: '5', semester: '2', semesterLabel: '5-2', title: '평균과 가능성', domain: '자료·규칙', side: 'right' },

  // 6-1 (6)
  { code: '6-1-1', unitId: '6-1-1', grade: '6', semester: '1', semesterLabel: '6-1', title: '분수의 나눗셈', domain: '연산', side: 'right' },
  { code: '6-1-2', unitId: '6-1-2', grade: '6', semester: '1', semesterLabel: '6-1', title: '각기둥과 각뿔', domain: '도형', side: 'right' },
  { code: '6-1-3', unitId: '6-1-3', grade: '6', semester: '1', semesterLabel: '6-1', title: '소수의 나눗셈', domain: '연산', side: 'right' },
  { code: '6-1-4', unitId: '6-1-4', grade: '6', semester: '1', semesterLabel: '6-1', title: '비와 비율', domain: '자료·규칙', side: 'right' },
  { code: '6-1-5', unitId: '6-1-5', grade: '6', semester: '1', semesterLabel: '6-1', title: '자료와 여러 가지 그래프', domain: '자료·규칙', side: 'right' },
  { code: '6-1-6', unitId: '6-1-6', grade: '6', semester: '1', semesterLabel: '6-1', title: '직육면체 부피·겉넓이', domain: '측정', side: 'right' },

  // 6-2 (6)
  { code: '6-2-1', unitId: '6-2-1', grade: '6', semester: '2', semesterLabel: '6-2', title: '분수의 나눗셈', domain: '연산', side: 'right' },
  { code: '6-2-2', unitId: '6-2-2', grade: '6', semester: '2', semesterLabel: '6-2', title: '소수의 나눗셈', domain: '연산', side: 'right' },
  { code: '6-2-3', unitId: '6-2-3', grade: '6', semester: '2', semesterLabel: '6-2', title: '공간과 입체', domain: '도형', side: 'right' },
  { code: '6-2-4', unitId: '6-2-4', grade: '6', semester: '2', semesterLabel: '6-2', title: '비례식과 비례배분', domain: '자료·규칙', side: 'right' },
  { code: '6-2-5', unitId: '6-2-5', grade: '6', semester: '2', semesterLabel: '6-2', title: '원의 넓이', domain: '측정', side: 'right' },
  { code: '6-2-6', unitId: '6-2-6', grade: '6', semester: '2', semesterLabel: '6-2', title: '원기둥·원뿔·구', domain: '도형', side: 'right' },
];

export const DEFAULT_VACATION_UNIT_CODES: ReadonlySet<string> = new Set([
  ...VACATION_12_UNITS,
  ...VACATION_22_UNITS,
  ...VACATION_32_UNITS,
  ...VACATION_42_UNITS,
  ...VACATION_52_UNITS,
  ...VACATION_62_UNITS,
].map((u) => u.unitId));

export const DEFAULT_ENGLISH_PARTIAL_CODES: ReadonlySet<string> = new Set([
  '3-2-4', // 유튜브 영어 쇼츠 19편 대본 보유 (전면 영어판 카드는 아직 미제작)
]);

export const DEFAULT_BLOG_HOME_URL = 'https://blog.naver.com/do_mandu';

export const DEFAULT_PUBLISHED_BLOG_URLS: Readonly<Record<string, string>> = {
  '3-2-4': 'https://blog.naver.com/do_mandu/224501769349',
  '2-2-2': 'https://blog.naver.com/do_mandu/224510252174',
};

export function getUnitPublishedBlogUrl(unitId?: string | null): string {
  if (unitId && DEFAULT_PUBLISHED_BLOG_URLS[unitId]) {
    return DEFAULT_PUBLISHED_BLOG_URLS[unitId];
  }
  return DEFAULT_BLOG_HOME_URL;
}
