export type MulBibleStepNum = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface MulBibleTierPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  tierTag: string;
}

export const MUL_BIBLE_PRESETS: readonly MulBibleTierPreset[] = [
  { id: 'bible_98_67', label: '98 × 67', a: 98, b: 67, tierTag: '바이블(전 올림)' },
  { id: 'chain_99_99', label: '99 × 99', a: 99, b: 99, tierTag: '연속 덧셈올림' },
  { id: 'double_48_26', label: '48 × 26', a: 48, b: 26, tierTag: '1·2층+덧셈올림' },
  { id: 'zero_34_20', label: '34 × 20', a: 34, b: 20, tierTag: '끝자리 0' },
  { id: 'basic_23_14', label: '23 × 14', a: 23, b: 14, tierTag: '올림 없음' },
  { id: 'sub_27_4', label: '27 × 4', a: 27, b: 4, tierTag: '하위 2×1자리' },
] as const;

export interface MulBibleAddCol {
  colIdx: 0 | 1 | 2 | 3;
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
  a1: number;
  a0: number;
  b1: number;
  b0: number;
  prod1Ones: number;
  carry1: number;
  ones1: number;
  rawTensProd: number;
  tensWithCarry: number;
  floor1: number;
  prod2Ones: number;
  carry2: number;
  ones2: number;
  rawTens2: number;
  floor2TensWithCarry: number;
  floor2Base: number;
  floor2Full: number;
  total: number;
  digitsA: (string | null)[];
  digitsB: (string | null)[];
  digitsF1: (string | null)[];
  digitsF2Correct: (string | null)[];
  digitsTotal: (string | null)[];
  totalColsRtl: number[];
  addCols: [MulBibleAddCol, MulBibleAddCol, MulBibleAddCol, MulBibleAddCol];
  activeSteps: MulBibleStepNum[];
  mechanics: {
    hasCarry1: boolean;
    hasFloor1Hundreds: boolean;
    isFloor1Zero: boolean;
    hasFloor2: boolean;
    hasCarry2: boolean;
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
    a: Math.max(10, Math.min(99, Math.round(a))),
    b: Math.max(1, Math.min(99, Math.round(b))),
  };
}

export function analyzeMulBible(rawA: number, rawB: number): MulBibleAnalysis {
  const { a: numA, b: numB } = clampMulOperands(rawA, rawB);
  const a1 = Math.floor(numA / 10);
  const a0 = numA % 10;
  const b1 = Math.floor(numB / 10);
  const b0 = numB % 10;

  // 1F (numA * b0)
  const prod1Ones = a0 * b0;
  const carry1 = Math.floor(prod1Ones / 10);
  const ones1 = prod1Ones % 10;
  const rawTensProd = a1 * b0;
  const tensWithCarry = rawTensProd + carry1;
  const floor1 = numA * b0;

  // 2F (numA * b1 * 10)
  const prod2Ones = a0 * b1;
  const carry2 = Math.floor(prod2Ones / 10);
  const ones2 = prod2Ones % 10;
  const rawTens2 = a1 * b1;
  const floor2TensWithCarry = rawTens2 + carry2;
  const floor2Base = numA * b1;
  const floor2Full = floor2Base * 10;

  const total = numA * numB;

  const digitsA = splitDigitsRightAligned(numA, 4);
  const digitsB = splitDigitsRightAligned(numB, 4);
  const digitsF1 = splitDigitsRightAligned(floor1, 4);
  const digitsF2Correct = splitDigitsRightAligned(floor2Full, 4);
  const digitsTotal = splitDigitsRightAligned(total, 4);

  const totalColsRtl: number[] = [];
  for (let idx = 3; idx >= 0; idx--) {
    if (digitsTotal[idx] !== null) {
      totalColsRtl.push(idx);
    }
  }

  // Per-column addition carry analysis (from ones col 3 -> thousands col 0)
  const f1Nums = [
    Math.floor(floor1 / 1000) % 10,
    Math.floor(floor1 / 100) % 10,
    Math.floor(floor1 / 10) % 10,
    floor1 % 10,
  ];
  const f2Nums = [
    Math.floor(floor2Full / 1000) % 10,
    Math.floor(floor2Full / 100) % 10,
    Math.floor(floor2Full / 10) % 10,
    floor2Full % 10,
  ];

  const colTemp: MulBibleAddCol[] = Array(4) as MulBibleAddCol[];
  let carry = 0;
  for (let idx = 3; idx >= 0; idx--) {
    const f1Digit = f1Nums[idx];
    const f2Digit = f2Nums[idx];
    const carryIn = carry;
    const sum = f1Digit + f2Digit + carryIn;
    const outDigit = sum % 10;
    const carryOut = Math.floor(sum / 10);
    colTemp[idx] = {
      colIdx: idx as 0 | 1 | 2 | 3,
      f1Digit,
      f2Digit,
      carryIn,
      sum,
      outDigit,
      carryOut,
    };
    carry = carryOut;
  }

  const addCols: [MulBibleAddCol, MulBibleAddCol, MulBibleAddCol, MulBibleAddCol] = [
    colTemp[0],
    colTemp[1],
    colTemp[2],
    colTemp[3],
  ];

  const hasFloor2 = b1 > 0;
  const activeSteps: MulBibleStepNum[] = hasFloor2
    ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    : [0, 1, 2, 3];

  return {
    numA,
    numB,
    a1,
    a0,
    b1,
    b0,
    prod1Ones,
    carry1,
    ones1,
    rawTensProd,
    tensWithCarry,
    floor1,
    prod2Ones,
    carry2,
    ones2,
    rawTens2,
    floor2TensWithCarry,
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
      hasCarry1: carry1 > 0,
      hasFloor1Hundreds: tensWithCarry >= 10,
      isFloor1Zero: b0 === 0,
      hasFloor2,
      hasCarry2: hasFloor2 && carry2 > 0,
      hasFloor2Thousands: hasFloor2 && floor2TensWithCarry >= 10,
      hasAddCarry: hasFloor2 && addCols.some((c) => c.carryOut > 0),
    },
  };
}
