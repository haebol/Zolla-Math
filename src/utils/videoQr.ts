import QRCode from 'qrcode';

/**
 * QR enablement for all video-linked cards:
 * - 3-2-1 곱셈 (1~10차시)
 * - 3-1-4 곱셈 (1~5차시)
 * - 4-1-3 곱셈과 나눗셈 (10차시)
 * - 4-2-3 소수의 덧셈과 뺄셈 (10차시)
 * - 5-2-2 분수의 곱셈 (9차시)
 * - 5-2-4 소수의 곱셈 (8차시)
 * - 6-1-1 분수의 나눗셈 (12차시)
 * - 6-1-3 소수의 나눗셈 (6차시)
 * - 6-2-2 소수의 나눗셈 (7차시)
 */
const CARD_QR_SHORT_CODE_MAP: Record<string, string> = {
  'mul3-03': 'm1',
  'mul3-04': 'm2',
  'mul3-05': 'm3',
  'mul3-07': 'm4',
  'mul3-10': 'm5',
  'mul3-08': 'm6',
  'mul3-11': 'm7',
  'mul3-12': 'm8',
  'mul3-13': 'm9',
  'mul3-06': 'm10',
  'mul3_1-02': 'm31_1',
  'mul3_1-05': 'm31_2',
  'mul3_1-07': 'm31_3',
  'mul3_1-08': 'm31_4',
  'mul3_1-10': 'm31_5',
  'muldiv4-02': 'md4_1',
  'muldiv4-06': 'md4_2',
  'muldiv4-03': 'md4_3',
  'muldiv4-04': 'md4_4',
  'muldiv4-05': 'md4_5',
  'muldiv4-07': 'md4_6',
  'muldiv4-09': 'md4_7',
  'muldiv4-10': 'md4_8',
  'muldiv4-12': 'md4_9',
  'muldiv4-13': 'md4_10',
  'decadd-04': 'da1',
  'decadd-05': 'da2',
  'decadd-07': 'da3',
  'decadd-08': 'da4',
  'decadd-09': 'da5',
  'decadd-10': 'da6',
  'decadd-11': 'da7',
  'decadd-12': 'da8',
  'decadd-13': 'da9',
  'decadd-14': 'da10',
  'fracmul-07': 'fm1',
  'fracmul-08': 'fm2',
  'fracmul-09': 'fm3',
  'fracmul-10': 'fm4',
  'fracmul-12': 'fm5',
  'fracmul-13': 'fm6',
  'fracmul-14': 'fm7',
  'fracmul-15': 'fm8',
  'fracmul-16': 'fm9',
  'decmul-04': 'dm1',
  'decmul-05': 'dm2',
  'decmul-06': 'dm3',
  'decmul-07': 'dm4',
  'decmul-twofloor': 'dm5',
  'decmul-10': 'dm6',
  'decmul-11': 'dm7',
  'decmul-12': 'dm8',
  'decdiv6_1-04': 'dd1',
  'decdiv6_1-06': 'dd3',
  'decdiv6_1-08': 'dd5',
  'decdiv6_1-10': 'dd7',
  'decdiv6_1-12': 'dd9',
  'decdiv6_1-13': 'dd10',
  'decdiv-05': 'dd2_1',
  'decdiv-06': 'dd2_2',
  'decdiv-07': 'dd2_3',
  'decdiv-08': 'dd2_4',
  'decdiv-11': 'dd2_5',
  'decdiv-12': 'dd2_6',
  'decdiv-13': 'dd2_7',
  'fracdiv6-1-02': 'fd1',
  'fracdiv6-1-03': 'fd2',
  'fracdiv6-1-04': 'fd3',
  'fracdiv6-1-05': 'fd4',
  'fracdiv6-1-06': 'fd5',
  'fracdiv6-1-07': 'fd6',
  'fracdiv6-1-08': 'fd7',
  'fracdiv6-1-09': 'fd8',
  'fracdiv6-1-10': 'fd9',
  'fracdiv6-1-11': 'fd10',
  'fracdiv6-1-12': 'fd11',
  'fracdiv6-1-13': 'fd12',
  'addsub-05': 'as1',
  'addsub-04': 'as2',
  'addsub-08': 'as3',
  'addsub-07': 'as4',
  'addsub-09': 'as5',
  'addsub-06': 'as6',
  'addsub-10': 'as7',
  'addsub2-05': 'as2_5',
  'addsub2-06': 'as2_6',
  'addsub2-08': 'as2_8',
  'addsub2-09': 'as2_9',
  'addsub3_1-03': 'as3_3',
  'addsub3_1-04': 'as3_4',
  'addsub3_1-05': 'as3_5',
  'addsub3_1-08': 'as3_8',
  'addsub3_1-09': 'as3_9',
  'addsub3_1-10': 'as3_10',
  'addsub1_1-03': 'as11_3',
  'addsub1_1-04': 'as11_4',
  'addsub1_1-06': 'as11_6',
  'addsub1_1-07': 'as11_7',
  'addsub2_1-02': 'as21_2',
  'addsub2_1-03': 'as21_3',
  'addsub2_1-04': 'as21_4',
  'addsub2_1-06': 'as21_6',
  'addsub2_1-07': 'as21_7',
  'addsub2_1-08': 'as21_8',
  'redfrac5-02': 'rf5_2',
  'redfrac5-02b': 'rf5_2b',
  'redfrac5-03': 'rf5_3',
  'redfrac5-05': 'rf5_5',
  'redfrac5-05b': 'rf5_5b',
  'redfrac5-08': 'rf5_8',
  'redfrac5-08b': 'rf5_8b',
  'redfrac5-10': 'rf5_10',
  'redfrac5-12': 'rf5_12',
  'redfrac5-12b': 'rf5_12b',
  'fracadd5-02': 'fa5_2',
  'fracadd5-05': 'fa5_5',
  'fracadd5-08': 'fa5_8',
  'fracadd5-09': 'fa5_9',
  'fracadd5-13': 'fa5_13',
  'fracadd5-14': 'fa5_14',
  'fracadd5-15': 'fa5_15',
  'divmul5-03': 'dm5_3',
  'divmul5-05': 'dm5_5',
  'divmul5-09': 'dm5_9',
  'divmul5-12': 'dm5_12',
  'divmul5-14': 'dm5_14',
  'divmul5-15': 'dm5_15',
  'mixed5-02': 'mx5_2',
  'mixed5-06': 'mx5_6',
  'mixed5-08': 'mx5_8',
  'mixed5-11': 'mx5_11',
  'mixed5-12': 'mx5_12',
  'mixed5-13': 'mx5_13',
  'fracdiv-05': 'fd62_5',
  'fracdiv-06': 'fd62_6',
  'fracdiv-07': 'fd62_7',
  'fracdiv-09': 'fd62_9',
  'fracdiv-10': 'fd62_10',
  'fracdiv-12': 'fd62_12',
  'fracdiv-15': 'fd62_15',
};

export const PILOT_QR_CARD_IDS = new Set<string>(Object.keys(CARD_QR_SHORT_CODE_MAP));

const QR_SHORT_CODE_TO_CARD_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(CARD_QR_SHORT_CODE_MAP).map(([cardId, code]) => [code, cardId])
);

const FALLBACK_PUBLIC_ORIGIN =
  'https://ais-pre-7wcsulllmgtfhtrjdjdatx-1007155345996.asia-east1.run.app';

export function getPublicAppOrigin(): string {
  if (typeof window === 'undefined') {
    return FALLBACK_PUBLIC_ORIGIN;
  }
  const { origin, hostname } = window.location;
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return FALLBACK_PUBLIC_ORIGIN;
  }
  if (hostname.startsWith('ais-dev-')) {
    return origin.replace('://ais-dev-', '://ais-pre-');
  }
  return origin;
}

export function buildCardVideoQrUrl(cardId: string): string {
  const shortCode = CARD_QR_SHORT_CODE_MAP[cardId] ?? cardId;
  return `${getPublicAppOrigin()}/?v=${encodeURIComponent(shortCode)}`;
}

export function resolveCardIdFromVideoQuery(rawCode: string): string {
  const trimmed = rawCode.trim();
  return QR_SHORT_CODE_TO_CARD_MAP[trimmed] ?? trimmed;
}

export interface QrVectorData {
  /** Total viewBox dimension including quiet zone on all 4 sides */
  viewBoxSize: number;
  /** Single combined SVG path string for all dark QR modules */
  path: string;
}

const QR_CACHE = new Map<string, QrVectorData>();

export function buildQrVectorData(url: string, quietZoneModules = 2): QrVectorData {
  const cacheKey = `${quietZoneModules}:${url}`;
  const cached = QR_CACHE.get(cacheKey);
  if (cached) return cached;

  const qr = QRCode.create(url, { errorCorrectionLevel: 'L' });
  const moduleCount = qr.modules.size;
  const data = qr.modules.data;
  const parts: string[] = [];

  for (let row = 0; row < moduleCount; row++) {
    let col = 0;
    while (col < moduleCount) {
      if (data[row * moduleCount + col]) {
        const startCol = col;
        while (col < moduleCount && data[row * moduleCount + col]) {
          col++;
        }
        const runLen = col - startCol;
        const x = startCol + quietZoneModules;
        const y = row + quietZoneModules;
        parts.push(`M${x},${y}h${runLen}v1h-${runLen}z`);
      } else {
        col++;
      }
    }
  }

  const result: QrVectorData = {
    viewBoxSize: moduleCount + quietZoneModules * 2,
    path: parts.join(''),
  };
  QR_CACHE.set(cacheKey, result);
  return result;
}
