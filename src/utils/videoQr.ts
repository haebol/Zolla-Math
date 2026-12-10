import QRCode from 'qrcode';

/**
 * QR enablement for all video-linked cards:
 * - 3-2-1 곱셈 (1~10차시)
 * - 3-1-4 곱셈 (1~5차시)
 * - 4-2-3 소수의 덧셈과 뺄셈 (10차시)
 * - 5-2-2 분수의 곱셈 (9차시)
 * - 5-2-4 소수의 곱셈 (8차시)
 * - 6-1-1 분수의 나눗셈 (12차시)
 * - 6-1-3 소수의 나눗셈 (9차시)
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
  'decdiv6_1-05': 'dd2',
  'decdiv6_1-06': 'dd3',
  'decdiv6_1-07': 'dd4',
  'decdiv6_1-08': 'dd5',
  'decdiv6_1-09': 'dd6',
  'decdiv6_1-10': 'dd7',
  'decdiv6_1-11': 'dd8',
  'decdiv6_1-12': 'dd9',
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
