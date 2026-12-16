export type MulBibleStepNum = 0 | 1 | 2 | 3 | 3.5 | 4 | 5 | 6 | 7 | 7.5 | 8 | 9;

export interface MulBibleTierPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  tierTag: string;
}

export const MUL_BIBLE_PRESETS: readonly MulBibleTierPreset[] = [
  { id: 'bible_98_67', label: '98 × 67', a: 98, b: 67, tierTag: '바이블(전 올림)' },
  { id: 'bible_342_26', label: '342 × 26', a: 342, b: 26, tierTag: '세×두 연속올림' },
  { id: 'bible_213_23', label: '213 × 23', a: 213, b: 23, tierTag: '세×두 올림×' },
  { id: 'double_48_26', label: '48 × 26', a: 48, b: 26, tierTag: '1·2층+덧셈올림' },
  { id: 'zero_34_20', label: '34 × 20', a: 34, b: 20, tierTag: '끝자리 0' },
  { id: 'basic_23_14', label: '23 × 14', a: 23, b: 14, tierTag: '올림 없음' },
] as const;

export interface MulBibleAddCol {
  colIdx: number;
  f1Digit: number;
  f2Digit: number;
  carryIn: number;
  sum: number;
  outDigit: number;
  carryOut: number;
}

export interface MulBibleAnalysis {
  numA: number;
  numB: number;
  hasHundredsA: boolean;
  colCount: 4 | 5;
  onesCol: number;
  tensCol: number;
  hundCol: number;
  thouCol: number;
  a2: number;
  a1: number;
  a0: number;
  b1: number;
  b0: number;
  prod1Ones: number;
  carry1: number;
  ones1: number;
  rawTensProd: number;
  tensWithCarry: number;
  carry1H: number;
  tens1Digit: number;
  rawHundProd: number;
  hundWithCarry: number;
  floor1: number;
  prod2Ones: number;
  carry2: number;
  ones2: number;
  rawTens2: number;
  floor2TensWithCarry: number;
  carry2H: number;
  tens2Digit: number;
  rawHund2: number;
  hund2WithCarry: number;
  floor2Base: number;
  floor2Full: number;
  total: number;
  digitsA: (string | null)[];
  digitsB: (string | null)[];
  digitsF1: (string | null)[];
  digitsF2Correct: (string | null)[];
  digitsTotal: (string | null)[];
  totalColsRtl: number[];
  addCols: MulBibleAddCol[];
  activeSteps: MulBibleStepNum[];
  mechanics: {
    hasHundredsA: boolean;
    hasCarry1: boolean;
    hasCarry1H: boolean;
    hasFloor1Hundreds: boolean;
    isFloor1Zero: boolean;
    hasFloor2: boolean;
    hasCarry2: boolean;
    hasCarry2H: boolean;
    hasFloor2Thousands: boolean;
    hasAddCarry: boolean;
  };
}

export function splitDigitsRightAligned(value: number, cols = 4): (string | null)[] {
  const str = String(Math.max(0, value));
  const out: (string | null)[] = Array(cols).fill(null);
  for (let i = 0; i < str.length && i < cols; i++) {
    out[cols - 1 - i] = str[str.length - 1 - i];
  }
  return out;
}

export function clampMulOperands(a: number, b: number): { a: number; b: number } {
  return {
    a: Math.max(10, Math.min(999, Math.round(a))),
    b: Math.max(1, Math.min(99, Math.round(b))),
  };
}

export interface AnalyzeMulBibleOptions {
  skipFloor2ShiftTrap?: boolean;
}

export function analyzeMulBible(
  rawA: number,
  rawB: number,
  options?: AnalyzeMulBibleOptions
): MulBibleAnalysis {
  const { a: numA, b: numB } = clampMulOperands(rawA, rawB);
  const hasHundredsA = numA >= 100;
  const a2 = Math.floor(numA / 100);
  const a1 = Math.floor((numA % 100) / 10);
  const a0 = numA % 10;
  const b1 = Math.floor(numB / 10);
  const b0 = numB % 10;

  // 1F (numA * b0)
  const prod1Ones = a0 * b0;
  const carry1 = Math.floor(prod1Ones / 10);
  const ones1 = prod1Ones % 10;
  const rawTensProd = a1 * b0;
  const tensWithCarry = rawTensProd + carry1;
  const carry1H = hasHundredsA ? Math.floor(tensWithCarry / 10) : 0;
  const tens1Digit = hasHundredsA ? tensWithCarry % 10 : tensWithCarry;
  const rawHundProd = a2 * b0;
  const hundWithCarry = rawHundProd + carry1H;
  const floor1 = numA * b0;

  // 2F (numA * b1 * 10)
  const prod2Ones = a0 * b1;
  const carry2 = Math.floor(prod2Ones / 10);
  const ones2 = prod2Ones % 10;
  const rawTens2 = a1 * b1;
  const floor2TensWithCarry = rawTens2 + carry2;
  const carry2H = hasHundredsA ? Math.floor(floor2TensWithCarry / 10) : 0;
  const tens2Digit = hasHundredsA ? floor2TensWithCarry % 10 : floor2TensWithCarry;
  const rawHund2 = a2 * b1;
  const hund2WithCarry = rawHund2 + carry2H;
  const floor2Base = numA * b1;
  const floor2Full = floor2Base * 10;

  const total = numA * numB;

  const colCount: 4 | 5 =
    total >= 10000 || floor2Full >= 10000 || floor1 >= 10000 ? 5 : 4;
  const onesCol = colCount - 1;
  const tensCol = colCount - 2;
  const hundCol = colCount - 3;
  const thouCol = colCount - 4;

  const digitsA = splitDigitsRightAligned(numA, colCount);
  const digitsB = splitDigitsRightAligned(numB, colCount);
  const digitsF1 = splitDigitsRightAligned(floor1, colCount);
  const digitsF2Correct = splitDigitsRightAligned(floor2Full, colCount);
  const digitsTotal = splitDigitsRightAligned(total, colCount);

  const totalColsRtl: number[] = [];
  for (let idx = colCount - 1; idx >= 0; idx--) {
    if (digitsTotal[idx] !== null) {
      totalColsRtl.push(idx);
    }
  }

  // Per-column addition carry analysis (from onesCol down to 0)
  const f1Nums = Array.from({ length: colCount }, (_, idx) => {
    const pow = Math.pow(10, colCount - 1 - idx);
    return Math.floor(floor1 / pow) % 10;
  });
  const f2Nums = Array.from({ length: colCount }, (_, idx) => {
    const pow = Math.pow(10, colCount - 1 - idx);
    return Math.floor(floor2Full / pow) % 10;
  });

  const addCols: MulBibleAddCol[] = Array(colCount) as MulBibleAddCol[];
  let carry = 0;
  for (let idx = colCount - 1; idx >= 0; idx--) {
    const f1Digit = f1Nums[idx];
    const f2Digit = f2Nums[idx];
    const carryIn = carry;
    const sum = f1Digit + f2Digit + carryIn;
    const outDigit = sum % 10;
    const carryOut = Math.floor(sum / 10);
    addCols[idx] = {
      colIdx: idx,
      f1Digit,
      f2Digit,
      carryIn,
      sum,
      outDigit,
      carryOut,
    };
    carry = carryOut;
  }

  const hasFloor2 = b1 > 0;
  const activeSteps: MulBibleStepNum[] = hasFloor2
    ? hasHundredsA
      ? options?.skipFloor2ShiftTrap
        ? [0, 1, 2, 3, 3.5, 6, 7, 7.5, 8, 9]
        : [0, 1, 2, 3, 3.5, 4, 5, 6, 7, 7.5, 8, 9]
      : options?.skipFloor2ShiftTrap
      ? [0, 1, 2, 3, 6, 7, 8, 9]
      : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    : hasHundredsA
    ? [0, 1, 2, 3, 3.5]
    : [0, 1, 2, 3];

  return {
    numA,
    numB,
    hasHundredsA,
    colCount,
    onesCol,
    tensCol,
    hundCol,
    thouCol,
    a2,
    a1,
    a0,
    b1,
    b0,
    prod1Ones,
    carry1,
    ones1,
    rawTensProd,
    tensWithCarry,
    carry1H,
    tens1Digit,
    rawHundProd,
    hundWithCarry,
    floor1,
    prod2Ones,
    carry2,
    ones2,
    rawTens2,
    floor2TensWithCarry,
    carry2H,
    tens2Digit,
    rawHund2,
    hund2WithCarry,
    floor2Base,
    floor2Full,
    total,
    digitsA,
    digitsB,
    digitsF1,
    digitsF2Correct,
    digitsTotal,
    totalColsRtl,
    addCols,
    activeSteps,
    mechanics: {
      hasHundredsA,
      hasCarry1: carry1 > 0,
      hasCarry1H: carry1H > 0,
      hasFloor1Hundreds: tensWithCarry >= 10 || hasHundredsA,
      isFloor1Zero: b0 === 0,
      hasFloor2,
      hasCarry2: hasFloor2 && carry2 > 0,
      hasCarry2H: hasFloor2 && carry2H > 0,
      hasFloor2Thousands: hasFloor2 && (floor2TensWithCarry >= 10 || hasHundredsA),
      hasAddCarry: hasFloor2 && addCols.some((c) => c.carryOut > 0),
    },
  };
}
