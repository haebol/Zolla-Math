import { ConceptCard } from '../types/card';

export const INITIAL_MUL3_1_CARDS: ConceptCard[] = [
  {
    id: 'mul3_1-guide',
    cardCode: '3-1-4-00',
    rarityLabel: 'GUIDE',
    badgeLabel: '칭찬',
    memeStat: '히든 완주보상',
    title: '3-1 곱셈 도감 설명서',
    themeColor: 'comic',
    sceneType: 'mul3_1_guide',
    denominator: 10,
    numerator: 10,
    whole: 1,
    tipText:
      '설명서 1장 + 1~5차시·함정·추리·보스·칭찬 9장 = 총 10장! 몇십×몇부터 연속 올림까지 다 모아 봐!',
    easyTipText:
      '설명서 1장 + 곱셈카드 9장 = 총 10장! 끝까지 다 모아 봐!',
  },
  {
    id: 'mul3_1-02',
    cardCode: '3-1-4-01',
    rarityLabel: '★ N',
    badgeLabel: '기본',
    memeStat: '영상 연동 · 20×4',
    title: '1차시 · 몇십 × 몇',
    themeColor: 'blue',
    sceneType: 'mul3_1_tens_mul',
    denominator: 4,
    numerator: 20,
    whole: 0,
    tipText:
      '20×4는 일의 자리에 {{0 하나}}를 먼저 깔고, 앞 숫자 {{2×4=8}}을 십의 자리에 쓰면 {{80}} 완성!',
    easyTipText:
      '뒤의 0 하나 먼저 깔고 2×4=8 붙이면 {{80}}!',
  },
  {
    id: 'mul3_1-05',
    cardCode: '3-1-4-02',
    rarityLabel: '★ N',
    badgeLabel: '기본',
    memeStat: '영상 연동 · 21×4',
    title: '2차시 · 두×한 · 올림 없음',
    themeColor: 'blue',
    sceneType: 'mul3_1_no_carry_vert',
    denominator: 4,
    numerator: 21,
    whole: 0,
    tipText:
      '21×4는 일(1×4=4) → 십(2×4=8) 순서로 오른쪽부터 차례로 점프하면 {{84}} 완성!',
    easyTipText:
      '오른쪽 일의 자리부터 차례로 ×4! 정답 {{84}}!',
  },
  {
    id: 'mul3_1-07',
    cardCode: '3-1-4-03',
    rarityLabel: '★★ R',
    badgeLabel: '필살',
    memeStat: '영상 연동 · 41×3',
    title: '3차시 · 두×한 · 십의 자리 올림',
    themeColor: 'emerald',
    sceneType: 'mul3_1_carry_tens',
    denominator: 3,
    numerator: 41,
    whole: 0,
    tipText:
      '41×3! 일(1×3=3) 후 십(4×3={{12}}) → 백의 자리에 1, 십의 자리에 2를 써서 {{123}}!',
    easyTipText:
      '4×3=12를 백·십 자리에 나란히 쓰면 {{123}} 완성!',
  },
  {
    id: 'mul3_1-08',
    cardCode: '3-1-4-04',
    rarityLabel: '★★ R',
    badgeLabel: '필살',
    memeStat: '영상 연동 · 16×3',
    title: '4차시 · 두×한 · 일의 자리 올림',
    themeColor: 'emerald',
    sceneType: 'mul3_1_carry_ones',
    denominator: 3,
    numerator: 16,
    whole: 0,
    tipText:
      '16×3! 6×3=18에서 {{1을 십의 자리에 올리고}}, 1×3을 먼저 곱한 뒤 올림 1을 꿀밤으로 더해 {{48}}!',
    easyTipText:
      '1×3 먼저 곱하고 올린 1 더해서 {{48}} 완성!',
  },
  {
    id: 'mul3_1-10',
    cardCode: '3-1-4-05',
    rarityLabel: '★★★ SR',
    badgeLabel: '핵심',
    memeStat: '영상 연동 · 58×4',
    title: '5차시 · 두×한 · 올림 여러 번',
    themeColor: 'gold',
    sceneType: 'mul3_1_double_carry',
    denominator: 4,
    numerator: 58,
    whole: 0,
    tipText:
      '58×4! 8×4=32(올림 3), 5×4+3={{23}}! 백의 자리까지 점프해 {{232}} 완성!',
    easyTipText:
      '8×4=32(올림 3) → 5×4+3=23 이어 적으면 {{232}}!',
  },
  {
    id: 'mul3_1-03',
    cardCode: '3-1-4-06',
    rarityLabel: '★★★ SR',
    badgeLabel: '함정',
    memeStat: '0 자리 함정 주의!',
    title: '50×4=200! 0이 2개',
    themeColor: 'hazard',
    sceneType: 'mul3_1_zero_place_trap',
    denominator: 4,
    numerator: 50,
    whole: 0,
    tipText:
      '{{5×4=20}} 자체에 이미 0이 하나 있어! 여기에 50의 {{0 하나}}를 더 붙여야 하므로 정답은 20이 아니라 {{200}}!',
    easyTipText:
      '5×4=20에도 0이 있지만, 50의 0을 하나 더 붙여 {{200}}!',
  },
  {
    id: 'mul3_1-14',
    cardCode: '3-1-4-07',
    rarityLabel: '★★★ SR',
    badgeLabel: '도전',
    memeStat: '역추적 탐정 추리!',
    title: '빈칸 추리! 4□×3=138',
    themeColor: 'violet',
    sceneType: 'mul3_1_missing_digit',
    denominator: 3,
    numerator: 46,
    whole: 0,
    tipText:
      '십의 자리 4×3={{12}}인데 정답 앞부분이 {{13}}이지? 일의 자리에서 {{1}}이 올라왔다는 뜻! 3×{{6}}=18이라 □={{6}}!',
    easyTipText:
      '4×3=12인데 앞이 13! 1이 올라왔으니 3×□=18 → □={{6}}!',
  },
  {
    id: 'mul3_1-16',
    cardCode: '3-1-4-08',
    rarityLabel: '★★★★ SSR',
    badgeLabel: '보스',
    memeStat: '최종보스 강림',
    title: '최종 보스! 곱셈 3관문',
    themeColor: 'boss',
    sceneType: 'mul3_1_boss',
    denominator: 7,
    numerator: 48,
    whole: 0,
    tipText:
      '보스 3관문! ① 48×7={{336}} ② 50×4={{200}} ③ 4□×3=138(□={{6}})! 올림·0 사수 클리어!',
    easyTipText:
      '① 336 ② 200 ③ 6! 보스 3관문 올 클리어 도전!',
  },
  {
    id: 'mul3_1-17',
    cardCode: '3-1-4-09',
    rarityLabel: '★★★★ SSR',
    badgeLabel: '칭찬',
    memeStat: '히든 완주보상',
    title: '3-1 곱셈 완주 포카!',
    themeColor: 'boss',
    sceneType: 'mul3_1_praise',
    denominator: 10,
    numerator: 10,
    whole: 1,
    tipText:
      '몇십×몇, 올림 없는/있는 두×한 세로셈, 0 함정과 빈칸 추리까지 10장 올 클리어! 정말 대단해!',
    easyTipText:
      '와! 3-1 곱셈 10장 전부 모았다! 공식 곱셈 마스터!',
  },
];
