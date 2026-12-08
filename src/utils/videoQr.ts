import QRCode from 'qrcode';

/**
 * QR enablement for all video-linked multiplication cards:
 * - 3-2-1 곱셈 (1~10차시)
 * - 3-1-4 곱셈 (1~5차시)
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
  'decmul-04': 'dm1',
  'decmul-05': 'dm2',
  'decmul-06': 'dm3',
  'decmul-07': 'dm4',
  'decmul-twofloor': 'dm5',
  'decmul-10': 'dm6',
  'decmul-11': 'dm7',
  'decmul-12': 'dm8',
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
