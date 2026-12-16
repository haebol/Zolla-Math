export interface DivBibleTierPreset {
  id: string;
  label: string;
  dividend: number;
  divisor: number;
  tierTag: string;
}

export const DIV_BIBLE_PRESETS: readonly DivBibleTierPreset[] = [
  { id: 'bible_857_3', label: '857 ÷ 3', dividend: 857, divisor: 3, tierTag: '바이블(전 내림·함정)' },
  { id: 'mid0_619_3', label: '619 ÷ 3', dividend: 619, divisor: 3, tierTag: '중간 0 함정' },
  { id: 'skip_247_3', label: '247 ÷ 3', dividend: 247, divisor: 3, tierTag: '앞자리 못나눔' },
  { id: 'end0_60_3', label: '60 ÷ 3', dividend: 60, divisor: 3, tierTag: '끝 0 함정' },
  { id: 'regroup_52_2', label: '52 ÷ 2', dividend: 52, divisor: 2, tierTag: '2자리 내림' },
  { id: 'clean_486_2', label: '486 ÷ 2', dividend: 486, divisor: 2, tierTag: '내림 없음' },
] as const;

export type DivRoundTone = 'blue' | 'emerald' | 'red';

export interface DivRound {
  roundIdx: number;
  colIdx: 0 | 1 | 2;
  tone: DivRoundTone;
  topDigit: number;
  prevRemainder: number;
  workingNumber: number;
  includesSkippedLeading: boolean;
  skippedLeadingDigit: number | null;
  quotientDigit: number;
  product: number;
  remainderAfter: number;
  isMiddleZero: boolean;
  isEndingZero: boolean;
}

export type DivStepKind =
  | 'idle'
  | 'setup_from_horizontal'
  | 'order_trap'
  | 'leading_skip_trap'
  | 'leading_skip_move_trap'
  | 'skip_sub_trap'
  | 'col_shift_hund_trap'
  | 'col_shift_tens_trap'
  | 'col_shift_ones_to_tens_trap'
  | 'calm_solve'
  | 'round_first'
  | 'round_next'
  | 'bring_wait'
  | 'middle_zero_trap'
  | 'middle_zero_siren'
  | 'ending_zero_trap'
  | 'ending_zero_siren'
  | 'under_q_trap'
  | 'under_q_siren'
  | 'true_last_solve'
  | 'verify_gold';

export interface DivBibleStep {
  step: number;
  kind: DivStepKind;
  shortTitle: string;
  tipBar: string;
  roundIdx: number;
  completedRounds: number;
  wrongQuotient?: number;
  wrongProduct?: number;
  wrongRemainder?: number;
}

export interface DivBibleAnalysis {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
  digitsDividend: (number | null)[];
  digitsQuotient: (number | null)[];
  isThreeDigit: boolean;
  leadingSkipped: boolean;
  rounds: DivRound[];
  steps: DivBibleStep[];
  trapType: 'middle_zero' | 'ending_zero' | 'under_quotient' | 'none';
  mechanics: {
    hasRegroup: boolean;
    hasMiddleZero: boolean;
    hasEndingZero: boolean;
    hasRemainder: boolean;
    hasLeadingSkip: boolean;
  };
}

export function clampDivOperands(
  rawDividend: number,
  rawDivisor: number
): { dividend: number; divisor: number } {
  const dividend = Math.max(10, Math.min(999, Math.round(rawDividend)));
  const divisor = Math.max(2, Math.min(99, Math.round(rawDivisor)));
  return { dividend, divisor };
}

export function splitDivDigitsRightAligned(value: number): (number | null)[] {
  const str = String(Math.max(0, Math.floor(value)));
  const out: (number | null)[] = [null, null, null];
  for (let i = 0; i < str.length && i < 3; i++) {
    out[2 - i] = Number(str[str.length - 1 - i]);
  }
  return out;
}

const colTone = (colIdx: 0 | 1 | 2): DivRoundTone =>
  colIdx === 0 ? 'blue' : colIdx === 1 ? 'red' : 'emerald';

export interface AnalyzeDivBibleOptions {
  suppressUnderQTrap?: boolean;
  trapMode?:
    | 'auto'
    | 'none'
    | 'order_right_first'
    | 'leading_skip'
    | 'leading_skip_move'
    | 'skip_subtract_bring';
  includeHorizontalSetup?: boolean;
  conceptMode?: 'remainder_intro' | 'mid_zero_trap' | 'end_zero_trap' | 'tens_zero_rem_trap';
  idleAtOnes?: boolean;
  pinpointVariant?:
    | 'col_shift_8'
    | 'col_shift_tens'
    | 'thought_carry_under_q'
    | 'thought_carry_over_q'
    | 'bonk_blast_under_q'
    | 'tens_place_shift_two_digits'
    | 'end_zero_dark_alert';
}

export function analyzeDivBible(
  rawDividend: number,
  rawDivisor: number,
  options?: AnalyzeDivBibleOptions
): DivBibleAnalysis {
  const { dividend, divisor } = clampDivOperands(rawDividend, rawDivisor);
  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;

  const digitsDividend = splitDivDigitsRightAligned(dividend);
  const digitsQuotient = splitDivDigitsRightAligned(quotient);
  const isThreeDigit = dividend >= 100;
  const isTwoDigitDivisor = divisor >= 10;
  const startCol: 0 | 1 = isThreeDigit ? 0 : 1;

  const rounds: DivRound[] = [];
  const firstDigit = digitsDividend[startCol] ?? 0;
  const firstTwoDigits = isThreeDigit
    ? (digitsDividend[0] ?? 0) * 10 + (digitsDividend[1] ?? 0)
    : firstDigit;
  const leadingSkipped = isTwoDigitDivisor
    ? !isThreeDigit || firstTwoDigits < divisor
    : firstDigit < divisor;

  let cursorCol: number = startCol;
  let roundIdx = 0;

  // Round 0
  if (isTwoDigitDivisor) {
    if (leadingSkipped) {
      // 2-digit / 2-digit (e.g. 86÷21) OR 3-digit / 2-digit where first two digits < divisor (e.g. 256÷32)
      const q = Math.floor(dividend / divisor);
      const prod = q * divisor;
      const rem = dividend - prod;
      rounds.push({
        roundIdx,
        colIdx: 2,
        tone: colTone(2),
        topDigit: digitsDividend[2] ?? 0,
        prevRemainder: firstTwoDigits,
        workingNumber: dividend,
        includesSkippedLeading: true,
        skippedLeadingDigit: firstTwoDigits,
        quotientDigit: q,
        product: prod,
        remainderAfter: rem,
        isMiddleZero: false,
        isEndingZero: false,
      });
      cursorCol = 3;
      roundIdx += 1;
    } else {
      // 3-digit / 2-digit where first two digits >= divisor (e.g. 768÷32, 728÷36)
      const q = Math.floor(firstTwoDigits / divisor);
      const prod = q * divisor;
      const rem = firstTwoDigits - prod;
      rounds.push({
        roundIdx,
        colIdx: 1,
        tone: colTone(1),
        topDigit: digitsDividend[1] ?? 0,
        prevRemainder: 0,
        workingNumber: firstTwoDigits,
        includesSkippedLeading: false,
        skippedLeadingDigit: null,
        quotientDigit: q,
        product: prod,
        remainderAfter: rem,
        isMiddleZero: false,
        isEndingZero: false,
      });
      cursorCol = 2;
      roundIdx += 1;
    }
  } else if (leadingSkipped) {
    const secondCol = (startCol + 1) as 0 | 1 | 2;
    const secondDigit = digitsDividend[secondCol] ?? 0;
    const workingNumber = firstDigit * 10 + secondDigit;
    const q = Math.floor(workingNumber / divisor);
    const prod = q * divisor;
    const rem = workingNumber - prod;
    rounds.push({
      roundIdx,
      colIdx: secondCol,
      tone: colTone(secondCol),
      topDigit: secondDigit,
      prevRemainder: firstDigit,
      workingNumber,
      includesSkippedLeading: true,
      skippedLeadingDigit: firstDigit,
      quotientDigit: q,
      product: prod,
      remainderAfter: rem,
      isMiddleZero: false,
      isEndingZero: secondCol === 2 && q === 0,
    });
    cursorCol = secondCol + 1;
    roundIdx += 1;
  } else {
    const q = Math.floor(firstDigit / divisor);
    const prod = q * divisor;
    const rem = firstDigit - prod;
    rounds.push({
      roundIdx,
      colIdx: startCol,
      tone: colTone(startCol),
      topDigit: firstDigit,
      prevRemainder: 0,
      workingNumber: firstDigit,
      includesSkippedLeading: false,
      skippedLeadingDigit: null,
      quotientDigit: q,
      product: prod,
      remainderAfter: rem,
      isMiddleZero: false,
      isEndingZero: false,
    });
    cursorCol = startCol + 1;
    roundIdx += 1;
  }

  // Remaining columns
  while (cursorCol <= 2) {
    const prevRem = rounds[rounds.length - 1].remainderAfter;
    const topDigit = digitsDividend[cursorCol] ?? 0;
    const workingNumber = prevRem * 10 + topDigit;
    const q = Math.floor(workingNumber / divisor);
    const prod = q * divisor;
    const rem = workingNumber - prod;
    const isLastCol = cursorCol === 2;

    const colIdxTyped = cursorCol as 0 | 1 | 2;
    rounds.push({
      roundIdx,
      colIdx: colIdxTyped,
      tone: colTone(colIdxTyped),
      topDigit,
      prevRemainder: prevRem,
      workingNumber,
      includesSkippedLeading: false,
      skippedLeadingDigit: null,
      quotientDigit: q,
      product: prod,
      remainderAfter: rem,
      isMiddleZero: !isLastCol && q === 0,
      isEndingZero: isLastCol && q === 0,
    });

    cursorCol += 1;
    roundIdx += 1;
  }

  const hasMiddleZero = rounds.some((r) => r.isMiddleZero);
  const hasEndingZero = rounds.some((r) => r.isEndingZero);
  const hasRegroup = rounds.some((r, idx) => idx < rounds.length - 1 && r.remainderAfter > 0);
  const hasRemainder = remainder > 0;
  const lastRound = rounds[rounds.length - 1];

  // Pick pedagogical trap (prioritize 0-omission traps, then remainder >= divisor under-quotient trap)
  let trapType: DivBibleAnalysis['trapType'] = 'none';
  if (hasMiddleZero) {
    trapType = 'middle_zero';
  } else if (hasEndingZero) {
    trapType = 'ending_zero';
  } else if (
    !options?.suppressUnderQTrap &&
    lastRound.quotientDigit >= 2 &&
    (hasRemainder || hasRegroup || leadingSkipped)
  ) {
    trapType = 'under_quotient';
  }

  // Build progressive storyboard steps
  const steps: DivBibleStep[] = [];
  let stepCounter = 0;

  const colName = (c: number) => (c === 0 ? '백' : c === 1 ? '십' : '일');

  const clean413Tips = Boolean(options?.idleAtOnes);

  // Step 0: Idle or Horizontal-to-Vertical Setup (05 skips idle and begins directly with thought bubble 21x3=63)
  if (options?.includeHorizontalSetup) {
    steps.push({
      step: stepCounter++,
      kind: 'setup_from_horizontal',
      shortTitle: '세로식 쓰기',
      tipBar: `0단계 · 가로셈 ${dividend} ÷ ${divisor}! 제이맨이 세로셈으로 끌어와요!`,
      roundIdx: 0,
      completedRounds: 0,
    });
  } else if (
    options?.pinpointVariant !== 'thought_carry_under_q' &&
    options?.pinpointVariant !== 'thought_carry_over_q'
  ) {
    const customIdleTip =
      options?.pinpointVariant === 'col_shift_8' || options?.pinpointVariant === 'col_shift_tens'
        ? '팁 · 몫을 어느 자리에 써야 할까요?'
        : `0단계 · ${dividend} ÷ ${divisor} 시작! 나눗셈은 왼쪽 큰 자리부터!`;
    steps.push({
      step: stepCounter++,
      kind: 'idle',
      shortTitle: '문제 대기',
      tipBar:
        clean413Tips &&
        options?.pinpointVariant !== 'col_shift_8' &&
        options?.pinpointVariant !== 'col_shift_tens'
          ? ''
          : customIdleTip,
      roundIdx: 0,
      completedRounds: 0,
    });
  }

  const digitSubjectParticle = (n: number) =>
    [0, 1, 3, 6, 7, 8].includes(n % 10) ? '은' : '는';
  const digitSubjectParticleGa = (n: number) =>
    [0, 1, 3, 6, 7, 8].includes(n % 10) ? '이' : '가';

  // Optional Entry Trap: starting from right (ones), skipped leading column, or skipping first subtraction
  if (options?.trapMode === 'order_right_first') {
    const onesDigit = digitsDividend[2] ?? 0;
    const wrongOnesQ = Math.floor(onesDigit / divisor);
    steps.push({
      step: stepCounter++,
      kind: 'order_trap',
      shortTitle: '거꾸로 꿀밤!',
      tipBar: `${stepCounter - 1}단계 · 일의 자리(${onesDigit})부터 나누면 경보+꿀밤!! 왼쪽 큰 자리부터!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: wrongOnesQ,
    });
  } else if (options?.trapMode === 'leading_skip' && leadingSkipped && rounds[0]) {
    steps.push({
      step: stepCounter++,
      kind: 'leading_skip_trap',
      shortTitle: '자리밀림 꿀밤!',
      tipBar: `${stepCounter - 1}단계 · ${firstDigit}<${divisor}! 백 위에 ${rounds[0].quotientDigit} 쓰면 경보+꿀밤!! 한 칸 옆부터!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: rounds[0].quotientDigit,
    });
  } else if (options?.trapMode === 'leading_skip_move' && leadingSkipped && rounds[0]) {
    const skippedVal = rounds[0].skippedLeadingDigit ?? firstDigit;
    steps.push({
      step: stepCounter++,
      kind: 'leading_skip_move_trap',
      shortTitle: '자리 이동!',
      tipBar: `${stepCounter - 1}단계 · ${skippedVal} 안에 ${divisor}${digitSubjectParticle(divisor)} 못 들어가요! ${rounds[0].quotientDigit}을 일의 자리로!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: rounds[0].quotientDigit,
    });
  } else if (
    options?.trapMode === 'skip_subtract_bring' &&
    rounds.length >= 2 &&
    rounds[0].remainderAfter > 0
  ) {
    steps.push({
      step: stepCounter++,
      kind: 'skip_sub_trap',
      shortTitle: '뺄셈 생략?!',
      tipBar: `${stepCounter - 1}단계 · ${rounds[0].workingNumber}−${rounds[0].product} 안 빼고 오른쪽 ${rounds[1].topDigit}부터 내리면 경보+꿀밤!!`,
      roundIdx: 0,
      completedRounds: 0,
    });
  }

  if (options?.pinpointVariant === 'col_shift_8' && rounds.length === 1 && rounds[0]) {
    const r0 = rounds[0];
    steps.push({
      step: stepCounter++,
      kind: 'col_shift_hund_trap',
      shortTitle: '백의 자리 실수!',
      tipBar: `팁 · ${digitsDividend[0] ?? 2} < ${divisor}이므로 백의 자리는 비워요!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: r0.quotientDigit,
    });
    steps.push({
      step: stepCounter++,
      kind: 'col_shift_tens_trap',
      shortTitle: `${Math.floor(dividend / 10)} < ${divisor} 경보!`,
      tipBar: `팁 · ${Math.floor(dividend / 10)} < ${divisor}이므로 몫은 일의 자리에!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: r0.quotientDigit,
    });
    steps.push({
      step: stepCounter++,
      kind: 'calm_solve',
      shortTitle: '차분히 계산',
      tipBar: '',
      roundIdx: 0,
      completedRounds: 1,
    });
  } else if (options?.pinpointVariant === 'col_shift_tens' && rounds.length === 1 && rounds[0]) {
    const r0 = rounds[0];
    const tensPrefix = Math.floor(dividend / 10);
    steps.push({
      step: stepCounter++,
      kind: 'col_shift_tens_trap',
      shortTitle: `${tensPrefix} < ${divisor} 경보!`,
      tipBar: `팁 · ${tensPrefix} < ${divisor}이므로 몫은 일의 자리에!`,
      roundIdx: 0,
      completedRounds: 0,
      wrongQuotient: r0.quotientDigit,
    });
    steps.push({
      step: stepCounter++,
      kind: 'calm_solve',
      shortTitle: '차분히 계산',
      tipBar: '',
      roundIdx: 0,
      completedRounds: 1,
    });
  } else {
    if (options?.pinpointVariant === 'tens_place_shift_two_digits' && rounds.length >= 2 && rounds[0]) {
      steps.push({
        step: stepCounter++,
        kind: 'col_shift_ones_to_tens_trap',
        shortTitle: '일의 자리 실수!',
        tipBar: '',
        roundIdx: 0,
        completedRounds: 0,
        wrongQuotient: rounds[0].quotientDigit,
      });
    }
    for (let i = 0; i < rounds.length; i++) {
      const r = rounds[i];
      const isLast = i === rounds.length - 1;

    if (i === 0 && !(isLast && trapType === 'under_quotient')) {
      const isSkipSubFollowup =
        options?.trapMode === 'skip_subtract_bring' &&
        rounds.length >= 2 &&
        rounds[0].remainderAfter > 0;
      steps.push({
        step: stepCounter++,
        kind: 'round_first',
        shortTitle: isSkipSubFollowup
          ? `${r.workingNumber}−${r.product}=${r.remainderAfter} 먼저!`
          : `${colName(r.colIdx)} ${r.workingNumber}÷${divisor}`,
        tipBar: clean413Tips
          ? r.includesSkippedLeading
            ? '팁 · 앞 두 자리 < 나누는 수 → 몫은 일의 자리에!'
            : ''
          : isSkipSubFollowup
          ? `${stepCounter - 1}단계 · 먼저 ${r.workingNumber} − ${r.product} = ${r.remainderAfter}! 내림 뺄셈부터 꼭 하자!`
          : r.includesSkippedLeading
          ? `${stepCounter - 1}단계 · ${r.workingNumber}÷${divisor}=${r.quotientDigit}! ${divisor}×${r.quotientDigit}=${r.product} 빼고 나머지 ${r.remainderAfter}!`
          : `1단계 · ${colName(r.colIdx)} ${r.workingNumber}÷${divisor}=${r.quotientDigit}! ${divisor}×${r.quotientDigit}=${r.product} 빼고 ${r.remainderAfter} 남음!`,
        roundIdx: i,
        completedRounds: 1,
      });
      continue;
    }

    // Middle zero handling (e.g. 619 ÷ 3 -> tens digit 1 < 3)
    if (r.isMiddleZero && trapType === 'middle_zero') {
      steps.push({
        step: stepCounter++,
        kind: 'middle_zero_trap',
        shortTitle: '중간0 실수!',
        tipBar: clean413Tips
          ? '팁 · 못 나눈다고 십의 자리를 비우면 안 돼요!'
          : `${stepCounter - 1}단계 · ${r.workingNumber}<${divisor} 못 나누네? 0 안 적고 건너뛸래!`,
        roundIdx: i,
        completedRounds: i,
      });
      steps.push({
        step: stepCounter++,
        kind: 'middle_zero_siren',
        shortTitle: '경보·0쿵!',
        tipBar: clean413Tips
          ? '팁 · 못 나누는 십의 자리엔 몫 0을 꼭 채워요!'
          : `${stepCounter - 1}단계 · 중간 0 빠짐 경보!! 십의 자리에 0 벽돌 쿵!!`,
        roundIdx: i,
        completedRounds: i + 1,
      });
      continue;
    }

    // Ending zero handling (e.g. 60 ÷ 3 -> ones digit 0, or 641 ÷ 2 -> ones digit 1 < 2)
    if (r.isEndingZero && trapType === 'ending_zero') {
      if (options?.pinpointVariant === 'end_zero_dark_alert') {
        steps.push({
          step: stepCounter++,
          kind: 'bring_wait',
          shortTitle: `${colName(r.colIdx)} 내림 ${r.workingNumber}`,
          tipBar: '',
          roundIdx: i,
          completedRounds: i,
        });
        continue;
      }
      steps.push({
        step: stepCounter++,
        kind: 'ending_zero_trap',
        shortTitle: '끝0 실수!',
        tipBar: clean413Tips
          ? '팁 · 못 나눈다고 끝자리를 비우면 안 돼요!'
          : r.topDigit > 0
          ? `${stepCounter - 1}단계 · 끝의 ${r.topDigit}을 ${divisor}${
              [0, 3, 6].includes(divisor % 10) ? '으로' : '로'
            } 못 나누네? ${Math.floor(quotient / 10)}만 적고 끝내 버릴래!`
          : `${stepCounter - 1}단계 · 끝이 0이네? ${Math.floor(quotient / 10)}만 적고 끝내 버릴래!`,
        roundIdx: i,
        completedRounds: i,
      });
      steps.push({
        step: stepCounter++,
        kind: 'ending_zero_siren',
        shortTitle: '경보·0쿵!',
        tipBar: clean413Tips
          ? '팁 · 못 나누는 일의 자리엔 몫 0을 꼭 채워요!'
          : remainder > 0
          ? `${stepCounter - 1}단계 · 끝 0 빠짐 경보!! 일의 자리 0 벽돌 쿵!! 나머지 ${remainder}!`
          : `${stepCounter - 1}단계 · 끝 0 빠짐 경보!! 일의 자리 0 벽돌 쿵!!`,
        roundIdx: i,
        completedRounds: i + 1,
      });
      continue;
    }

    // Under-quotient trap (or tens-zero remainder omission trap like 195 ÷ 30 -> 1 ❌ vs 15 ⭕)
    if (isLast && trapType === 'under_quotient') {
      const isTensZeroRemTrap =
        options?.conceptMode === 'tens_zero_rem_trap' &&
        divisor % 10 === 0 &&
        i === 0 &&
        dividend % 10 > 0;
      const isThoughtCarryUnderQ = options?.pinpointVariant === 'thought_carry_under_q';
      const isThoughtCarryOverQ = options?.pinpointVariant === 'thought_carry_over_q';
      const isThoughtCarryQ = isThoughtCarryUnderQ || isThoughtCarryOverQ;
      const wrongQ = isThoughtCarryOverQ
        ? r.quotientDigit + 1
        : isTensZeroRemTrap
        ? r.quotientDigit
        : r.quotientDigit - 1;
      const wrongProd = isTensZeroRemTrap
        ? Math.floor(divisor / 10) * r.quotientDigit
        : wrongQ * divisor;
      const wrongRem = isThoughtCarryOverQ
        ? undefined
        : isTensZeroRemTrap
        ? Math.floor(dividend / 10) - wrongProd
        : r.workingNumber - wrongProd;

      if (i > 0) {
        steps.push({
          step: stepCounter++,
          kind: 'bring_wait',
          shortTitle: `${colName(r.colIdx)} 내림 ${r.workingNumber}`,
          tipBar: clean413Tips
            ? ''
            : `${stepCounter - 1}단계 · ${colName(r.colIdx)}의 ${r.topDigit}이 내려와 ${r.workingNumber}로 합체!`,
          roundIdx: i,
          completedRounds: i,
        });
      }
      steps.push({
        step: stepCounter++,
        kind: 'under_q_trap',
        shortTitle: isTensZeroRemTrap
          ? `나머지 ${wrongRem}?!`
          : isThoughtCarryQ
          ? `${divisor}×${wrongQ}=${wrongProd}?`
          : `실수 몫${wrongQ}?`,
        tipBar: clean413Tips
          ? isTensZeroRemTrap
            ? '팁 · 0을 지웠어도 실제 나머지는 원래 수에서 빼요!'
            : isThoughtCarryOverQ
            ? `팁 · ${wrongProd}이 ${r.workingNumber}보다 크면 몫을 -1 줄여요!`
            : '팁 · 나머지는 항상 나누는 수보다 작아야 해요!'
          : isTensZeroRemTrap
          ? `${stepCounter - 1}단계 · 0을 지워 ${Math.floor(dividend / 10)}÷${Math.floor(divisor / 10)}=${wrongQ}…${wrongRem}로 풀고 나머지 ${wrongRem}만 쓰면 경보!!`
          : isThoughtCarryOverQ
          ? `팁 · ${wrongProd}이 ${r.workingNumber}보다 커서 뺄 수 없어요!`
          : isThoughtCarryUnderQ
          ? `팁 · 나머지는 항상 나누는 수(${divisor})보다 작아야 해요!`
          : `${stepCounter - 1}단계 · 나머지 ${wrongRem}${digitSubjectParticleGa(wrongRem ?? 0)} 나누는 수 ${divisor}보다 작아야 해!`,
        roundIdx: i,
        completedRounds: i,
        wrongQuotient: wrongQ,
        wrongProduct: wrongProd,
        wrongRemainder: wrongRem,
      });
      steps.push({
        step: stepCounter++,
        kind: 'under_q_siren',
        shortTitle: isTensZeroRemTrap
          ? '0·5 부활!'
          : isThoughtCarryOverQ
          ? `경보 ${wrongProd}>${r.workingNumber}!`
          : `경보 ${wrongRem}≥${divisor}!`,
        tipBar: clean413Tips
          ? isTensZeroRemTrap
            ? `팁 · 0을 되살려 ${dividend} − ${r.product}을 계산해요!`
            : isThoughtCarryOverQ
            ? `팁 · 너무 큰 몫은 꿀밤으로 날리고 -1 작은 몫 ${r.quotientDigit} 카드를 덮어요!`
            : '팁 · 나머지가 더 크면 몫을 +1 키워요!'
          : isTensZeroRemTrap
          ? `${stepCounter - 1}단계 · 경보+꿀밤! 지웠던 0을 되살려 ${divisor}×${r.quotientDigit}=${r.product}, 끝 ${dividend % 10}도 내려!`
          : isThoughtCarryOverQ
          ? `팁 · ${wrongProd}>${r.workingNumber}! ${wrongQ} 위에 1 작은 ${r.quotientDigit} 카드를 덮어요!`
          : `${stepCounter - 1}단계 · ${divisor}${digitSubjectParticleGa(divisor)} ${wrongRem}·${wrongProd}${
              [0, 1, 3, 6, 7, 8].includes(wrongProd % 10) ? '을' : '를'
            } 날리고 졸라맨이 ${wrongQ} 위에 ${r.quotientDigit} 카드 덮기!`,
        roundIdx: i,
        completedRounds: i,
        wrongQuotient: wrongQ,
        wrongProduct: wrongProd,
        wrongRemainder: wrongRem,
      });
      steps.push({
        step: stepCounter++,
        kind: 'true_last_solve',
        shortTitle: isTensZeroRemTrap ? `진짜 나머지 ${r.remainderAfter}` : `바른 ${r.workingNumber}÷${divisor}`,
        tipBar: clean413Tips
          ? ''
          : isTensZeroRemTrap
          ? `${stepCounter - 1}단계 · ${dividend} − ${r.product} = 진짜 나머지 ${r.remainderAfter}! (1 ❌ → ${r.remainderAfter} ⭕)`
          : r.remainderAfter > 0
          ? `${stepCounter - 1}단계 · 바른 몫 ${r.quotientDigit}! 빼고 나머지 ${r.remainderAfter} (< ${divisor}) 완성!`
          : `${stepCounter - 1}단계 · 바른 몫 ${r.quotientDigit}! 나머지 0으로 나누어떨어짐!`,
        roundIdx: i,
        completedRounds: i + 1,
      });
      continue;
    }

    // Normal middle or clean round
    steps.push({
      step: stepCounter++,
      kind: 'round_next',
      shortTitle: `${colName(r.colIdx)} ${r.workingNumber}÷${divisor}`,
      tipBar: clean413Tips
        ? ''
        : r.prevRemainder > 0
        ? `${stepCounter - 1}단계 · ${r.topDigit} 내림→${r.workingNumber}! ${r.workingNumber}÷${divisor}=${r.quotientDigit}, 빼고 ${r.remainderAfter}!`
        : r.remainderAfter > 0
        ? `${stepCounter - 1}단계 · ${r.topDigit} 내려와 ${r.workingNumber}÷${divisor}=${r.quotientDigit}, 빼고 나머지 ${r.remainderAfter}!`
        : `${stepCounter - 1}단계 · ${r.topDigit} 내려와 ${r.workingNumber}÷${divisor}=${r.quotientDigit}! (${divisor}×${r.quotientDigit}=${r.product})`,
      roundIdx: i,
      completedRounds: i + 1,
    });
    }
  }

  // Final Celebration Step (NO verification equation/ment; show exact message only when remainder is 0)
  steps.push({
    step: stepCounter++,
    kind: 'verify_gold',
    shortTitle: remainder === 0 ? '나누어떨어짐!' : '계산 완성!',
    tipBar: clean413Tips
      ? ''
      : remainder > 0
      ? `최종 · ${dividend} ÷ ${divisor} = 몫 ${quotient} … 나머지 ${remainder} 완성! ✓`
      : `최종 · 몫 ${quotient}! 나머지가 0, 나누어 떨어져요! ✓`,
    roundIdx: rounds.length - 1,
    completedRounds: rounds.length,
  });

  return {
    dividend,
    divisor,
    quotient,
    remainder,
    digitsDividend,
    digitsQuotient,
    isThreeDigit,
    leadingSkipped,
    rounds,
    steps,
    trapType,
    mechanics: {
      hasRegroup,
      hasMiddleZero,
      hasEndingZero,
      hasRemainder,
      hasLeadingSkip: leadingSkipped,
    },
  };
}
