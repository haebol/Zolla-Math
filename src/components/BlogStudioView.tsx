import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  Copy,
  FileDown,
  Image as ImageIcon,
  Layers,
  Loader2,
  RefreshCw,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ConceptCard, PrintInkMode, UnitId } from '../types/card';
import {
  BLOG_POST_BUNDLES,
  BlogChapterTemplate,
  BlogPostKind,
  generateBlogPostText,
} from '../data/blogTemplates';
import { ConceptPhotocard } from './ConceptPhotocard';
import { exportElementAsPng } from '../utils/exportStudio';
import {
  copyFormattedBlogToClipboard,
  parseBlogBlocks,
} from '../utils/blogFormatter';

interface HeroCustomConfig {
  badge: string;
  title: string;
  subtitle: string;
  cardIds: string[];
  photoUrl?: string;
}

function getDefaultHeroConfig(kind: BlogPostKind, chapterIdx: number): HeroCustomConfig {
  const bundle = BLOG_POST_BUNDLES[kind];
  if (kind === 'intro') {
    return {
      badge: bundle.heroBadge,
      title: bundle.heroTitle,
      subtitle: bundle.heroSubtitle,
      cardIds: ['gugu-01', 'frac-sp1', 'gugu-14'],
    };
  }
  const ch = bundle.chapters[chapterIdx] ?? bundle.chapters[0];
  return {
    badge: ch.heroBadge,
    title: ch.heroTitle,
    subtitle: ch.heroSubtitle,
    cardIds: [...ch.heroCardIds],
    photoUrl: ch.heroPhotoUrl,
  };
}

async function processUploadedHeroPhoto(
  file: File,
  enhance: boolean
): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('파일을 읽지 못했습니다.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('이미지를 불러오지 못했습니다.'));
    el.src = dataUrl;
  });

  const maxSide = 1400;
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  if (enhance) {
    ctx.filter = 'brightness(1.07) contrast(1.08) saturate(1.1)';
  }
  ctx.drawImage(img, 0, 0, w, h);
  ctx.filter = 'none';

  // Light pixel-level unsharp sharpen so text on real-life printed cards stays crisp after PNG export
  if (enhance && w * h <= 2_200_000) {
    const src = ctx.getImageData(0, 0, w, h);
    const out = ctx.createImageData(w, h);
    const s = src.data;
    const d = out.data;
    const amount = 0.28;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          d[idx] = s[idx];
          d[idx + 1] = s[idx + 1];
          d[idx + 2] = s[idx + 2];
          d[idx + 3] = s[idx + 3];
          continue;
        }
        const top = ((y - 1) * w + x) * 4;
        const bot = ((y + 1) * w + x) * 4;
        const lft = (y * w + (x - 1)) * 4;
        const rgt = (y * w + (x + 1)) * 4;
        for (let c = 0; c < 3; c++) {
          const avg = (s[top + c] + s[bot + c] + s[lft + c] + s[rgt + c]) * 0.25;
          const v = s[idx + c] + (s[idx + c] - avg) * amount;
          d[idx + c] = v < 0 ? 0 : v > 255 ? 255 : v;
        }
        d[idx + 3] = s[idx + 3];
      }
    }
    ctx.putImageData(out, 0, 0);
  }

  return canvas.toDataURL('image/jpeg', 0.92);
}

interface BlogHeroBanner1x1Props {
  config: HeroCustomConfig;
  cards: ConceptCard[];
  isLessonPinpoint?: boolean;
}

const BlogHeroBanner1x1: React.FC<BlogHeroBanner1x1Props> = ({
  config,
  cards,
  isLessonPinpoint = false,
}) => {
  const featuredCards = config.cardIds
    .slice(0, 3)
    .map((id) => cards.find((c) => c.id === id))
    .filter((c): c is ConceptCard => Boolean(c));

  const cardCount = featuredCards.length;
  const hasPhoto = Boolean(config.photoUrl);

  const titleLines = config.title
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const longestWeightedLine = Math.max(
    0,
    ...titleLines.map((line) =>
      line
        .split('')
        .reduce((acc, ch) => acc + (/[\u3131-\uD79D]/.test(ch) ? 1 : 0.56), 0)
    )
  );

  const isEpisode4TransformTitle =
    config.title.replace(/\s+/g, '') === '대분수와가분수변환하기';

  const pinpointTitleSizeClass = isEpisode4TransformTitle
    ? 'text-[46px]'
    : titleLines.length >= 2
    ? longestWeightedLine >= 17
      ? 'text-[34px]'
      : longestWeightedLine >= 14.5
      ? 'text-[38px]'
      : longestWeightedLine >= 12.8
      ? 'text-[41px]'
      : longestWeightedLine >= 11.5
      ? 'text-[44px]'
      : longestWeightedLine >= 9.5
      ? 'text-[49px]'
      : 'text-[54px]'
    : longestWeightedLine >= 13.5
    ? 'text-[45px]'
    : longestWeightedLine >= 10.5
    ? 'text-[50px]'
    : 'text-[56px]';

  const maxTitleLineLen = Math.max(
    0,
    ...config.title.split('\n').map((line) => line.trim().length)
  );
  const titleSizeClass = isLessonPinpoint
    ? pinpointTitleSizeClass
    : maxTitleLineLen >= 19
    ? 'text-[34px]'
    : maxTitleLineLen >= 17
    ? 'text-[37px]'
    : 'text-[40px]';

  const gridLineColor = isLessonPinpoint
    ? 'rgba(15, 23, 42, 0.13)'
    : 'rgba(15, 23, 42, 0.05)';

  return (
    <div
      style={{
        width: 640,
        height: 640,
        backgroundColor: '#FFFFFF',
        backgroundImage: [
          `linear-gradient(to right, ${gridLineColor} 1px, transparent 1px)`,
          `linear-gradient(to bottom, ${gridLineColor} 1px, transparent 1px)`,
        ].join(', '),
        backgroundSize: '24px 24px, 24px 24px',
      }}
      className="relative overflow-hidden px-7 py-5 flex flex-col justify-between box-border select-none border-4 border-slate-900"
    >
      {/* Top Brand Header Bar */}
      <div className="relative z-10 pb-3 border-b-[3px] border-slate-900 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="font-game text-[30px] tracking-tight text-slate-900 leading-none">
            J-man수학
          </span>
          <img
            src="/assets/jollaman-logo.png"
            alt="J-man수학"
            className="h-9 w-auto object-contain"
          />
        </div>

        {isLessonPinpoint ? (
          <span className="px-5 py-2.5 bg-violet-600 text-white text-[22px] font-game tracking-wide border-[2.5px] border-slate-900 whitespace-nowrap leading-none shadow-[3px_3px_0px_#0F172A]">
            {config.badge || 'J-man수학 개념포카'}
          </span>
        ) : (
          <span className="px-3.5 py-1.5 bg-violet-600 text-white text-[14px] font-bold border-2 border-slate-900 whitespace-nowrap leading-tight shadow-[2px_2px_0px_#0F172A]">
            {config.badge || 'J-man수학 개념포카'}
          </span>
        )}
      </div>

      {/* High-Readability Headline (1-2 lines bold left-aligned in pinpoint mode; centered otherwise) */}
      {isLessonPinpoint ? (
        <div className="relative z-10 pt-2 pb-1 text-left shrink-0">
          <h2
            className={`font-game ${titleSizeClass} leading-[1.13] text-slate-900 tracking-tight whitespace-pre-line break-keep`}
          >
            {config.title}
          </h2>
        </div>
      ) : (
        <div className="relative z-10 pt-2 pb-1 space-y-1.5 text-center shrink-0">
          <h2
            style={{ textWrap: 'balance' }}
            className={`font-game ${titleSizeClass} leading-[1.18] text-slate-900 tracking-tight whitespace-pre-line break-keep`}
          >
            {config.title}
          </h2>
          {config.subtitle && (
            <p className="font-body text-[17px] font-bold text-slate-700 leading-snug break-keep">
              {config.subtitle}
            </p>
          )}
        </div>
      )}

      {/* Open Center Showcase: Real Photo Frame OR Fanned Photocard Showcase */}
      <div className="relative z-10 flex-1 min-h-0 my-1 flex items-center justify-center overflow-visible">
        {hasPhoto ? (
          <div
            style={{
              boxShadow: '6px 6px 0 #0F172A',
            }}
            className={`relative ${
              isLessonPinpoint ? 'w-[446px] h-[318px]' : 'w-[456px] h-[328px]'
            } bg-white p-1.5 border-[3.5px] border-slate-900 overflow-hidden shrink-0`}
          >
            <img
              src={config.photoUrl}
              alt={config.title.replace(/\n/g, ' ')}
              className="w-full h-full object-cover object-center block"
            />
          </div>
        ) : (
          <>
            {cardCount === 0 && (
              <span className="font-body text-sm font-bold text-slate-400">
                오른쪽에서 대표이미지에 넣을 카드를 선택하거나 실물 사진을 올리세요
              </span>
            )}

            {cardCount === 1 && featuredCards[0] && (
              <div
                style={{
                  boxShadow:
                    '0 18px 36px -8px rgba(15, 23, 42, 0.28), 0 4px 12px -2px rgba(15, 23, 42, 0.12)',
                }}
                className="border-2 border-slate-900"
              >
                <ConceptPhotocard
                  card={featuredCards[0]}
                  widthPx={isLessonPinpoint ? 214 : 212}
                />
              </div>
            )}

            {cardCount === 2 && (
              <div
                className={`flex items-center justify-center ${
                  isLessonPinpoint ? 'gap-5' : 'gap-8'
                }`}
              >
                <div
                  style={{
                    transform: 'rotate(-5deg)',
                    boxShadow:
                      '0 16px 32px -8px rgba(15, 23, 42, 0.25), 0 4px 10px -2px rgba(15, 23, 42, 0.1)',
                  }}
                  className="border-2 border-slate-900"
                >
                  <ConceptPhotocard
                    card={featuredCards[0]}
                    widthPx={isLessonPinpoint ? 196 : 186}
                  />
                </div>
                <div
                  style={{
                    transform: 'rotate(5deg)',
                    boxShadow:
                      '0 16px 32px -8px rgba(15, 23, 42, 0.25), 0 4px 10px -2px rgba(15, 23, 42, 0.1)',
                  }}
                  className="border-2 border-slate-900"
                >
                  <ConceptPhotocard
                    card={featuredCards[1]}
                    widthPx={isLessonPinpoint ? 196 : 186}
                  />
                </div>
              </div>
            )}

            {cardCount >= 3 && (
              <div className="relative w-full h-full flex items-center justify-center">
                <div
                  style={{
                    transform: isLessonPinpoint
                      ? 'rotate(-6deg) translate(-146px, 8px)'
                      : 'rotate(-7deg) translate(-168px, 12px)',
                    boxShadow:
                      '0 16px 30px -8px rgba(15, 23, 42, 0.25), 0 4px 10px -2px rgba(15, 23, 42, 0.1)',
                  }}
                  className="absolute border-2 border-slate-900 z-0"
                >
                  <ConceptPhotocard
                    card={featuredCards[0]}
                    widthPx={isLessonPinpoint ? 196 : 170}
                  />
                </div>
                <div
                  style={{
                    transform: isLessonPinpoint
                      ? 'rotate(6deg) translate(146px, 8px)'
                      : 'rotate(7deg) translate(168px, 12px)',
                    boxShadow:
                      '0 16px 30px -8px rgba(15, 23, 42, 0.25), 0 4px 10px -2px rgba(15, 23, 42, 0.1)',
                  }}
                  className="absolute border-2 border-slate-900 z-0"
                >
                  <ConceptPhotocard
                    card={featuredCards[2]}
                    widthPx={isLessonPinpoint ? 196 : 170}
                  />
                </div>
                <div
                  style={{
                    transform: isLessonPinpoint
                      ? 'translate(0px, -2px)'
                      : 'translate(0px, -4px)',
                    boxShadow:
                      '0 22px 42px -8px rgba(15, 23, 42, 0.34), 0 6px 16px -3px rgba(15, 23, 42, 0.16)',
                  }}
                  className="relative border-2 border-slate-900 z-10"
                >
                  <ConceptPhotocard
                    card={featuredCards[1]}
                    widthPx={isLessonPinpoint ? 212 : 184}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom Footer Bar */}
      {isLessonPinpoint ? (
        <div className="relative z-10 pt-2 flex items-center justify-center gap-9 shrink-0">
          <span
            style={{ boxShadow: '4px 4px 0 #0F172A' }}
            className="px-8 py-3 bg-white text-slate-900 text-[25px] font-game font-bold border-[2.5px] border-slate-900 whitespace-nowrap leading-none tracking-wide"
          >
            수학 개념 포카
          </span>
          <span
            style={{ boxShadow: '4px 4px 0 #0F172A' }}
            className="px-8 py-3 bg-white text-slate-900 text-[25px] font-game font-bold border-[2.5px] border-slate-900 whitespace-nowrap leading-none tracking-wide"
          >
            중철 소책자
          </span>
        </div>
      ) : (
        <div className="relative z-10 pt-2 flex items-center justify-center gap-3 shrink-0">
          <span
            style={{ boxShadow: '2px 3px 0 #0F172A' }}
            className="px-5 py-2 bg-slate-900 text-white text-[14.5px] font-game border-2 border-slate-900 rounded-md whitespace-nowrap leading-none"
          >
            개념카드 · 무료 PDF 공유
          </span>
          <div className="relative inline-flex items-center">
            <span
              style={{ boxShadow: '2px 3px 0 #0F172A' }}
              className="px-5 py-2 bg-[#FFE67C] text-slate-900 text-[14.5px] font-game border-2 border-slate-900 rounded-md whitespace-nowrap leading-none"
            >
              잉크절약 미니북
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className="absolute -top-2.5 -right-3 pointer-events-none"
            >
              <path
                d="M3 11L7 4M7.5 13L14.5 9.5M8 15.5L13.5 15"
                stroke="#EA580C"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

interface ResponsiveSquarePreviewProps {
  children: React.ReactNode;
}

const ResponsiveSquarePreview: React.FC<ResponsiveSquarePreviewProps> = ({
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sizePx, setSizePx] = useState<number>(360);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setSizePx(Math.min(w, 420));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = sizePx / 640;

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <div
        style={{ width: sizePx, height: sizePx }}
        className="relative overflow-hidden bg-white shadow-md shrink-0"
      >
        <div
          style={{
            width: 640,
            height: 640,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

const BLOG_HERO_CONFIGS_STORAGE_KEY = 'jollaman-blog-hero-configs-v1';
const BLOG_STUDIO_UI_STORAGE_KEY = 'jollaman-blog-studio-ui-v1';
const BLOG_CUSTOM_DRAFTS_STORAGE_KEY = 'jollaman-blog-custom-drafts-v1';

function buildDefaultHeroConfigs(): Record<string, HeroCustomConfig> {
  return {
    'intro-0': getDefaultHeroConfig('intro', 0),
    '2-2-2-0': getDefaultHeroConfig('2-2-2', 0),
    '2-2-2-1': getDefaultHeroConfig('2-2-2', 1),
    '2-2-2-2': getDefaultHeroConfig('2-2-2', 2),
    '2-2-2-3': getDefaultHeroConfig('2-2-2', 3),
    '3-1-4-0': getDefaultHeroConfig('3-1-4', 0),
    '3-1-4-1': getDefaultHeroConfig('3-1-4', 1),
    '3-2-1-0': getDefaultHeroConfig('3-2-1', 0),
    '3-2-1-1': getDefaultHeroConfig('3-2-1', 1),
    '3-2-1-2': getDefaultHeroConfig('3-2-1', 2),
    '3-2-2-0': getDefaultHeroConfig('3-2-2', 0),
    '3-2-2-1': getDefaultHeroConfig('3-2-2', 1),
    '3-2-2-2': getDefaultHeroConfig('3-2-2', 2),
    '3-2-2-3': getDefaultHeroConfig('3-2-2', 3),
    '3-2-3-0': getDefaultHeroConfig('3-2-3', 0),
    '3-2-3-1': getDefaultHeroConfig('3-2-3', 1),
    '3-2-3-2': getDefaultHeroConfig('3-2-3', 2),
    '3-2-3-3': getDefaultHeroConfig('3-2-3', 3),
    '3-2-4-0': getDefaultHeroConfig('3-2-4', 0),
    '3-2-4-1': getDefaultHeroConfig('3-2-4', 1),
    '3-2-4-2': getDefaultHeroConfig('3-2-4', 2),
    '3-2-4-3': getDefaultHeroConfig('3-2-4', 3),
    '3-2-4-4': getDefaultHeroConfig('3-2-4', 4),
    '3-2-5-0': getDefaultHeroConfig('3-2-5', 0),
    '3-2-5-1': getDefaultHeroConfig('3-2-5', 1),
    '3-2-5-2': getDefaultHeroConfig('3-2-5', 2),
    '3-2-5-3': getDefaultHeroConfig('3-2-5', 3),
    '4-1-3-0': getDefaultHeroConfig('4-1-3', 0),
    '4-1-3-1': getDefaultHeroConfig('4-1-3', 1),
    '4-1-3-2': getDefaultHeroConfig('4-1-3', 2),
    '5-1-1-0': getDefaultHeroConfig('5-1-1', 0),
    '5-1-1-1': getDefaultHeroConfig('5-1-1', 1),
    '5-1-1-2': getDefaultHeroConfig('5-1-1', 2),
    '5-1-1-3': getDefaultHeroConfig('5-1-1', 3),
    '5-1-2-0': getDefaultHeroConfig('5-1-2', 0),
    '5-1-2-1': getDefaultHeroConfig('5-1-2', 1),
    '5-1-2-2': getDefaultHeroConfig('5-1-2', 2),
    '5-1-2-3': getDefaultHeroConfig('5-1-2', 3),
    '5-1-4-0': getDefaultHeroConfig('5-1-4', 0),
    '5-1-4-1': getDefaultHeroConfig('5-1-4', 1),
    '5-1-4-2': getDefaultHeroConfig('5-1-4', 2),
    '5-1-4-3': getDefaultHeroConfig('5-1-4', 3),
    '5-1-5-0': getDefaultHeroConfig('5-1-5', 0),
    '5-1-5-1': getDefaultHeroConfig('5-1-5', 1),
    '5-1-5-2': getDefaultHeroConfig('5-1-5', 2),
    '5-1-5-3': getDefaultHeroConfig('5-1-5', 3),
    '5-2-2-0': getDefaultHeroConfig('5-2-2', 0),
    '5-2-2-1': getDefaultHeroConfig('5-2-2', 1),
    '5-2-2-2': getDefaultHeroConfig('5-2-2', 2),
    '5-2-2-3': getDefaultHeroConfig('5-2-2', 3),
    '6-1-1-0': getDefaultHeroConfig('6-1-1', 0),
    '6-1-1-1': getDefaultHeroConfig('6-1-1', 1),
    '6-1-1-2': getDefaultHeroConfig('6-1-1', 2),
    '6-1-1-3': getDefaultHeroConfig('6-1-1', 3),
    '6-2-1-0': getDefaultHeroConfig('6-2-1', 0),
    '6-2-1-1': getDefaultHeroConfig('6-2-1', 1),
    '6-2-1-2': getDefaultHeroConfig('6-2-1', 2),
    '6-2-1-3': getDefaultHeroConfig('6-2-1', 3),
    '6-2-4-0': getDefaultHeroConfig('6-2-4', 0),
    '6-2-4-1': getDefaultHeroConfig('6-2-4', 1),
    '6-2-4-2': getDefaultHeroConfig('6-2-4', 2),
    '6-2-4-3': getDefaultHeroConfig('6-2-4', 3),
  };
}

interface BlogStudioViewProps {
  decks: Record<UnitId, ConceptCard[]>;
  activeUnit: UnitId;
  onSelectUnit?: (unit: UnitId) => void;
  onOpenFullPrint: (unit: UnitId) => void;
}

export const BlogStudioView: React.FC<BlogStudioViewProps> = ({
  decks,
  activeUnit,
  onSelectUnit,
  onOpenFullPrint,
}) => {
  const [postKind, setPostKind] = useState<BlogPostKind>(() => {
    try {
      const saved = localStorage.getItem(BLOG_STUDIO_UI_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { postKind?: string };
        if (parsed.postKind && parsed.postKind in BLOG_POST_BUNDLES) {
          return parsed.postKind as BlogPostKind;
        }
      }
    } catch {
      // Fallback
    }
    return activeUnit in BLOG_POST_BUNDLES ? (activeUnit as BlogPostKind) : '2-2-2';
  });
  const [selectedHeroIdx, setSelectedHeroIdx] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BLOG_STUDIO_UI_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { selectedHeroIdx?: unknown };
        if (
          typeof parsed.selectedHeroIdx === 'number' &&
          Number.isInteger(parsed.selectedHeroIdx) &&
          parsed.selectedHeroIdx >= 0
        ) {
          return parsed.selectedHeroIdx;
        }
      }
    } catch {
      // Fallback
    }
    return 0;
  });
  const [cardInkMode, setCardInkMode] = useState<PrintInkMode>(() => {
    try {
      const saved = localStorage.getItem(BLOG_STUDIO_UI_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { cardInkMode?: string };
        if (
          parsed.cardInkMode === 'full' ||
          parsed.cardInkMode === 'ink_saver' ||
          parsed.cardInkMode === 'bw_worksheet'
        ) {
          return parsed.cardInkMode;
        }
      }
    } catch {
      // Fallback
    }
    return 'full';
  });

  const allCards = useMemo(
    () => [
      ...decks['1-2-6'],
      ...decks['2-2-2'],
      ...decks['3-1-4'],
      ...decks['3-2-2'],
      ...decks['3-2-3'],
      ...decks['3-2-4'],
      ...decks['3-2-5'],
      ...decks['4-1-3'],
      ...decks['4-2-1'],
      ...decks['5-1-1'],
      ...decks['5-1-2'],
      ...decks['5-1-4'],
      ...decks['5-1-5'],
      ...decks['5-2-2'],
      ...decks['6-1-1'],
      ...decks['6-2-1'],
      ...decks['6-2-4'],
    ],
    [decks]
  );

  const bundle = BLOG_POST_BUNDLES[postKind];
  const isUnitEpisodeMode = postKind !== 'intro';
  const isPinpointHeroLayout =
    postKind.startsWith('2-2-') ||
    postKind.startsWith('3-1-') ||
    postKind.startsWith('3-2-') ||
    postKind.startsWith('4-1-') ||
    postKind.startsWith('5-1-');

  // Customizable 1:1 Hero Banner configs per (postKind, chapterIndex) — persisted across tab/view navigation
  const [heroConfigs, setHeroConfigs] = useState<Record<string, HeroCustomConfig>>(
    () => {
      const defaults = buildDefaultHeroConfigs();
      const staleDefaultHeroTitles = new Set<string>([
        '외우다 지치는 수학은 끝!\nJ-man수학 개념 포카',
        '덧셈이 45° 돌면 곱셈!\n2·3단 리듬 타기',
        '몇 묶음·몇 배 = 곱셈!\n2단과 3단 리듬 타기',
        '다 외우지 마!\n×5 기준점과 달력 7단',
        '×5 기준점 하나면 충분!\n4단·5단·6단·7단 공략',
        '끝자리 86420 패턴 &\n×0 블랙홀 함정 탈출',
        '1씩 커지고 줄어드는 9단 매직!\n거울 보는 1과 블랙홀 0',
        '6·7=42 마의 구간!\n꿀잼 치트키 & 보스 클리어',
        '나보다 더 어이없는 구구단 아는 사람\n마의 구간 치트키와 보스전!',
        '점프하고 꿀밤 때리는 J-man!\nQR 찍으면 움직이는 세로셈',
        '50×4=200 함정·빈칸 추리!\nQR 영상 포카 PDF 완결판',
        '세×한 도미노 올림부터\n몇십×몇십 0 먼저 깔기!',
        '2층엔 0 벽돌 쿵!\n두 자리×두 자리 세로셈',
        '올림 빗금·최대 곱 퍼즐!\n3-2 곱셈 보스 & PDF 완결',
        '10원 동전 쪼개고\n내림 합체로 세로셈 정복!',
        '나머지 < 나누는 수!\n줄맞춤 & 0 함정 탈출',
        '612÷3=24 아님! 204!\n중간 0 사수 & 검산 마법',
        '중간 0 · 나머지 · 검산!\n나눗셈 최종 보스 클리어',
        '반으로 접으면 지름!\n중심 ㅇ · 반지름 1초 구별',
        '둘로 나누고 가장 길다!\n원의 성질 3가지 공식',
        '컴퍼스로 원 그리기!\n절대 지름만큼 벌리지 마!',
        '꽃잎 모양 작도부터\n원 최종 보스까지!',
        '분자·분모 자리부터\n묶음의 분수까지!',
        '분수로 나타내기 (묶음으로 세기)',
        '똑같이 나누고\n단위분수로 분수만큼!',
        '분수만큼은 얼마 (10의 3/5)',
        '진분수 · 가분수\n1과 같은 분수 · 대분수',
        '진분수 · 가분수 · 대분수 알기',
        '대분수와 가분수 변환하기',
        '대분수와 가분수\n변환하기',
        '분수 크기 비교 · 수직선에 나타내기',
        '크기 비교 · 수직선\n(완결)',
        '1 L = 1000 mL!\n들이 눈금·받아내림 완전 정복',
        '클립 1g · 물 1kg · 트럭 1t!\n저울 함정 & 무게 계산',
        '솜 1kg vs 쇠 1kg?\n단위 변환 · 어림 함정 탈출!',
        '스페셜! 길이 나라 J-man\n& 측정 최종 보스 클리어!',
        '250×40은 0이 4개!\n가운데 0에서도 올림 2 생존',
        '12→10 어림 후 몫 줄이기!\n600÷25는 60÷25부터!',
        '세 자리 ÷ 두 자리\n어림 몫 조절 꿀팁',
        '728÷36=2?! 일의 자리 0 사수!\n4-1 곱셈·나눗셈 14종 PDF 완결',
        '두 자리 수 나눗셈\n끝자리 0 빠짐 함정',
        '소수·분수 비 1초 컷!\n0 곱하기·덧셈 함정 탈출',
        '외항의 곱 = 내항의 곱!\n순서 뒤바뀜 함정 주의보',
        '2:3 배분에 분모 3 쓰면 오답 컷!\n분모는 무조건 둘이 합친 2+3!',
        '둘레 28cm 바로 나누면 땡!\n먼저 ÷2 하고 비례배분 도전!',
      ]);
      try {
        const saved = localStorage.getItem(BLOG_HERO_CONFIGS_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Record<string, Partial<HeroCustomConfig>>;
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            for (const [key, val] of Object.entries(parsed)) {
              if (!val || typeof val !== 'object') continue;
              const base = defaults[key];
              const isStaleTitle =
                typeof val.title === 'string' && staleDefaultHeroTitles.has(val.title);
              const isStaleMuldiv4Hero =
                key === '4-1-3-0' &&
                Array.isArray(val.cardIds) &&
                val.cardIds.includes('muldiv4-01');
              defaults[key] = {
                badge: typeof val.badge === 'string' ? val.badge : base?.badge ?? '',
                title:
                  typeof val.title === 'string' && !isStaleTitle
                    ? val.title
                    : base?.title ?? '',
                subtitle:
                  typeof val.subtitle === 'string' && !isStaleTitle && !isStaleMuldiv4Hero
                    ? val.subtitle
                    : base?.subtitle ?? '',
                cardIds:
                  Array.isArray(val.cardIds) && !isStaleTitle && !isStaleMuldiv4Hero
                    ? val.cardIds.filter((id): id is string => typeof id === 'string')
                    : base?.cardIds ?? [],
                photoUrl:
                  typeof val.photoUrl === 'string' ? val.photoUrl : base?.photoUrl,
              };
            }
          }
        }
      } catch {
        // Fallback to defaults
      }
      return defaults;
    }
  );
  const [enhanceUploadedPhoto, setEnhanceUploadedPhoto] = useState<boolean>(true);
  const photoUploadInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        BLOG_STUDIO_UI_STORAGE_KEY,
        JSON.stringify({ postKind, selectedHeroIdx, cardInkMode })
      );
    } catch {
      // Ignore storage error
    }
  }, [postKind, selectedHeroIdx, cardInkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BLOG_HERO_CONFIGS_STORAGE_KEY,
        JSON.stringify(heroConfigs)
      );
    } catch {
      // Ignore storage error
    }
  }, [heroConfigs]);

  const activeHeroIdx =
    postKind === 'intro'
      ? 0
      : Math.min(selectedHeroIdx, Math.max(0, bundle.chapters.length - 1));
  const activeHeroKey = `${postKind}-${activeHeroIdx}`;
  const activeHeroConfig =
    heroConfigs[activeHeroKey] ?? getDefaultHeroConfig(postKind, activeHeroIdx);

  const updateActiveHeroConfig = (patch: Partial<HeroCustomConfig>) => {
    setHeroConfigs((prev) => ({
      ...prev,
      [activeHeroKey]: {
        ...(prev[activeHeroKey] ?? getDefaultHeroConfig(postKind, activeHeroIdx)),
        ...patch,
      },
    }));
  };

  const toggleHeroCardId = (cardId: string) => {
    const current = activeHeroConfig.cardIds;
    if (current.includes(cardId)) {
      updateActiveHeroConfig({
        cardIds: current.filter((id) => id !== cardId),
      });
    } else if (current.length < 3) {
      updateActiveHeroConfig({ cardIds: [...current, cardId] });
    } else {
      // Replace the oldest selection so user stays cleanly within max 3 cards
      updateActiveHeroConfig({ cardIds: [...current.slice(1), cardId] });
    }
  };

  const resetActiveHeroConfig = () => {
    setHeroConfigs((prev) => ({
      ...prev,
      [activeHeroKey]: getDefaultHeroConfig(postKind, activeHeroIdx),
    }));
  };

  const generatedDraft = useMemo(
    () =>
      generateBlogPostText(
        bundle,
        allCards,
        true,
        isUnitEpisodeMode ? activeHeroIdx : 0
      ),
    [bundle, allCards, isUnitEpisodeMode, activeHeroIdx]
  );

  const [customDrafts, setCustomDrafts] = useState<
    Record<string, { title?: string; body?: string }>
  >(() => {
    try {
      const saved = localStorage.getItem(BLOG_CUSTOM_DRAFTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<
          string,
          { title?: string; body?: string }
        >;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        BLOG_CUSTOM_DRAFTS_STORAGE_KEY,
        JSON.stringify(customDrafts)
      );
    } catch {
      // Ignore storage error
    }
  }, [customDrafts]);

  const savedDraft = customDrafts[activeHeroKey];
  const blogTitle = savedDraft?.title ?? generatedDraft.title;
  const blogBody = savedDraft?.body ?? generatedDraft.body;
  const [copiedTarget, setCopiedTarget] = useState<string>('');
  const [busyLabel, setBusyLabel] = useState<string>('');

  const handleBlogTitleChange = (nextTitle: string) => {
    setCustomDrafts((prev) => ({
      ...prev,
      [activeHeroKey]: {
        ...(prev[activeHeroKey] ?? {}),
        title: nextTitle,
      },
    }));
  };

  const handleBlogBodyChange = (nextBody: string) => {
    setCustomDrafts((prev) => ({
      ...prev,
      [activeHeroKey]: {
        ...(prev[activeHeroKey] ?? {}),
        body: nextBody,
      },
    }));
  };

  const handleResetBlogDraft = () => {
    setCustomDrafts((prev) => {
      if (!(activeHeroKey in prev)) return prev;
      const next = { ...prev };
      delete next[activeHeroKey];
      return next;
    });
  };

  // Off-screen Hero 1:1 PNG staging (supports saving active chapter OR batch-saving all 4 chapters)
  const [heroCaptureJob, setHeroCaptureJob] = useState<HeroCustomConfig | null>(
    null
  );
  const heroCaptureRef = useRef<HTMLDivElement>(null);
  const resolveHeroCaptureRef = useRef<
    ((el: HTMLDivElement | null) => void) | null
  >(null);

  useEffect(() => {
    if (heroCaptureJob && resolveHeroCaptureRef.current) {
      const resolveFn = resolveHeroCaptureRef.current;
      resolveHeroCaptureRef.current = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            resolveFn(heroCaptureRef.current);
          }, 50);
        });
      });
    }
  }, [heroCaptureJob]);

  // Off-screen high-res single card capture state
  const [cardCaptureJob, setCardCaptureJob] = useState<ConceptCard | null>(null);
  const cardCaptureRef = useRef<HTMLDivElement>(null);
  const resolveCardCaptureRef = useRef<
    ((el: HTMLDivElement | null) => void) | null
  >(null);

  useEffect(() => {
    if (cardCaptureJob && resolveCardCaptureRef.current) {
      const resolveFn = resolveCardCaptureRef.current;
      resolveCardCaptureRef.current = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            resolveFn(cardCaptureRef.current);
          }, 40);
        });
      });
    }
  }, [cardCaptureJob]);

  const previewBlocks = useMemo(() => parseBlogBlocks(blogBody), [blogBody]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedTarget(key);
    setTimeout(() => {
      setCopiedTarget((prev) => (prev === key ? '' : prev));
    }, 1800);
  };

  const copyFormattedBlog = async (key: string, rawText: string) => {
    try {
      await copyFormattedBlogToClipboard(rawText);
    } catch {
      await copyText(key, rawText);
      return;
    }
    setCopiedTarget(key);
    setTimeout(() => {
      setCopiedTarget((prev) => (prev === key ? '' : prev));
    }, 1800);
  };

  const renderHeroForCapture = (cfg: HeroCustomConfig) =>
    new Promise<HTMLDivElement | null>((resolve) => {
      resolveHeroCaptureRef.current = resolve;
      setHeroCaptureJob(cfg);
    });

  const getUnitSlugLabel = (kind: BlogPostKind) =>
    kind === '2-2-2'
      ? '2-2곱셈구구'
      : kind === '3-1-4'
      ? '3-1곱셈'
      : kind === '3-2-1'
      ? '3-2곱셈'
      : kind === '3-2-2'
      ? '3-2나눗셈'
      : kind === '3-2-3'
      ? '3-2원'
      : kind === '3-2-5'
      ? '3-2무게와들이'
      : kind === '4-1-3'
      ? '4-1곱셈과나눗셈'
      : kind === '5-1-1'
      ? '5-1자연수의혼합계산'
      : kind === '5-1-2'
      ? '5-1약수와배수'
      : kind === '5-1-4'
      ? '5-1약분과통분'
      : kind === '5-1-5'
      ? '5-1분수의덧셈과뺄셈'
      : kind === '5-2-2'
      ? '5-2분수의곱셈'
      : kind === '6-1-1'
      ? '6-1분수의나눗셈'
      : kind === '6-2-1'
      ? '6-2분수의나눗셈'
      : kind === '6-2-4'
      ? '6-2비례식과비례배분'
      : '3-2분수';

  const handleDownloadActiveHeroPng = async () => {
    if (busyLabel) return;
    setBusyLabel('1:1 대표이미지 PNG 저장 중...');
    try {
      const el = await renderHeroForCapture(activeHeroConfig);
      if (el) {
        const filename =
          postKind === 'intro'
            ? 'J-man수학_소개글_대표이미지_1x1.png'
            : `J-man수학_${getUnitSlugLabel(postKind)}_${activeHeroIdx + 1}편_대표이미지_1x1.png`;
        await exportElementAsPng(el, filename, 3, { width: 600, height: 600 });
      }
    } finally {
      setHeroCaptureJob(null);
      setBusyLabel('');
    }
  };

  const handleDownloadAll4HeroesPng = async () => {
    if (busyLabel || postKind === 'intro') return;
    const unitLabel = getUnitSlugLabel(postKind);
    const totalCount = bundle.chapters.length;
    try {
      for (let i = 0; i < totalCount; i += 1) {
        setBusyLabel(`대표이미지 저장 중 (${i + 1}/${totalCount})...`);
        const cfg =
          heroConfigs[`${postKind}-${i}`] ?? getDefaultHeroConfig(postKind, i);
        const el = await renderHeroForCapture(cfg);
        if (el) {
          await exportElementAsPng(
            el,
            `J-man수학_${unitLabel}_${i + 1}편_대표이미지_1x1.png`,
            3,
            { width: 600, height: 600 }
          );
        }
      }
    } finally {
      setHeroCaptureJob(null);
      setBusyLabel('');
    }
  };

  const handleDownloadCardPreviewPng = async (card: ConceptCard) => {
    if (busyLabel) return;
    setBusyLabel(`${card.cardCode} PNG 저장 중...`);
    try {
      const targetEl = await new Promise<HTMLDivElement | null>((resolve) => {
        resolveCardCaptureRef.current = resolve;
        setCardCaptureJob(card);
      });
      if (targetEl) {
        const inkSuffix =
          cardInkMode === 'full'
            ? '풀컬러'
            : cardInkMode === 'ink_saver'
            ? '잉크절약'
            : '흑백';
        await exportElementAsPng(
          targetEl,
          `${card.cardCode}_${card.badgeLabel}_블로그미리보기_${inkSuffix}.png`,
          3,
          { width: 500 }
        );
      }
    } finally {
      setCardCaptureJob(null);
      setBusyLabel('');
    }
  };

  const formatChapterClipboard = (ch: BlogChapterTemplate) => {
    const chCards = ch.cardIds
      .map((id) => allCards.find((c) => c.id === id))
      .filter((c): c is ConceptCard => Boolean(c));

    if (postKind !== 'intro') {
      const perCardBlocks = chCards
        .map((c, idx) => {
          const rec = ch.cardRecords?.[c.id];
          const cleanTitle = c.title.replace(/\[\[(\d+)\/(\d+)\]\]/g, '$2분의 $1');
          const rawTip = c.easyTipText ? c.easyTipText : c.tipText;
          const cleanTip = rawTip
            .replace(/\[\[(\d+)\|(\d+)\/(\d+)\]\]/g, '$1과 $3분의 $2')
            .replace(/\[\[(\d+)\/(\d+)\]\]/g, '$2분의 $1')
            .replace(/\{\{(.*?)\}\}/g, '$1')
            .replace(/\n+/g, ' ');
          if (rec?.oneLineNote) {
            return [
              `**[${idx + 1}번째 포카 사진 — ${c.cardCode.slice(-2)}번 · ${cleanTitle}]**`,
              `- ${rec.oneLineNote}`,
            ].join('\n');
          }
          return [
            `**[${idx + 1}번째 포카 사진 — ${c.cardCode.slice(-2)}번 · ${cleanTitle}]**`,
            `- 개념 설명: ${rec?.concept ?? cleanTip}`,
            `- 학생의 어려움: ${rec?.difficulty ?? ch.difficultyText}`,
            `- 이렇게 물어봤어요: ${rec?.question ?? ch.tipText}`,
          ].join('\n');
        })
        .join('\n\n');

      return [
        `🌙 ${ch.lessonSubheadings?.records ?? ch.title}`,
        perCardBlocks,
        ch.recordTailNote ?? '',
      ]
        .filter((part) => part.trim().length > 0)
        .join('\n\n');
    }

    const cardLines = chCards
      .map((c) => {
        const cleanTitle = c.title.replace(/\[\[(\d+)\/(\d+)\]\]/g, '$2분의 $1');
        const rawTip = c.easyTipText ? c.easyTipText : c.tipText;
        const cleanTip = rawTip
          .replace(/\[\[(\d+)\|(\d+)\/(\d+)\]\]/g, '$1과 $3분의 $2')
          .replace(/\[\[(\d+)\/(\d+)\]\]/g, '$2분의 $1')
          .replace(/\{\{(.*?)\}\}/g, '$1')
          .replace(/\n+/g, ' ');
        return `  • [${c.cardCode.slice(-2)}번 · ${c.badgeLabel}] ${cleanTitle}\n    → 핵심 한 줄: ${cleanTip}`;
      })
      .join('\n');

    return [
      `📌 ${ch.title}`,
      '',
      cardLines,
      '',
      `😓 ${ch.difficultyTitle}`,
      ch.difficultyText,
      '',
      `💡 ${ch.tipTitle}`,
      ch.tipText,
    ].join('\n');
  };

  const selectableDeckCards =
    postKind === 'intro' ? allCards : decks[postKind as UnitId];
  const targetUnitForPrint: UnitId =
    postKind === 'intro' ? activeUnit : (postKind as UnitId);

  const postTabOptions: { id: BlogPostKind; label: string }[] = [
    { id: 'intro', label: '소개글 (대표 1장)' },
    { id: '2-2-2', label: '2-2 곱셈구구 (4챕터)' },
    { id: '3-1-4', label: '3-1 곱셈 (2챕터)' },
    { id: '3-2-1', label: '3-2 곱셈 (3챕터)' },
    { id: '3-2-2', label: '3-2 나눗셈 (4챕터)' },
    { id: '3-2-3', label: '3-2 원 (4챕터)' },
    { id: '3-2-4', label: '3-2 분수 (5챕터)' },
    { id: '3-2-5', label: '3-2 무게·들이 (4챕터)' },
    { id: '4-1-3', label: '4-1 곱셈과 나눗셈 (3챕터)' },
    { id: '5-1-1', label: '5-1 혼합 계산 (4챕터)' },
    { id: '5-1-2', label: '5-1 약수와 배수 (4챕터)' },
    { id: '5-1-4', label: '5-1 약분과 통분 (4챕터)' },
    { id: '5-1-5', label: '5-1 분수 덧·뺄셈 (4챕터)' },
    { id: '5-2-2', label: '5-2 분수의 곱셈 (4챕터)' },
    { id: '6-1-1', label: '6-1 분수의 나눗셈 (4챕터)' },
    { id: '6-2-1', label: '6-2 분수의 나눗셈 (4챕터)' },
    { id: '6-2-4', label: '6-2 비례·배분 (4챕터)' },
  ];

  return (
    <div className="space-y-3 sm:space-y-5">
      {/* Compact Top Post Selector + Status */}
      <div className="bg-white border-2 border-slate-900 p-2.5 sm:p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-game text-base sm:text-xl text-slate-900 tracking-tight truncate">
              네이버 블로그 홍보 스튜디오
            </h2>
            <p className="hidden sm:block text-xs font-body text-slate-600 mt-0.5">
              1:1 대표이미지(흰색·검정·보라 강조)와 챕터별 글 · 카드 미리보기
              PNG를 커스텀해 바로 저장·복사하세요.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {busyLabel && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 px-2 py-1 bg-violet-50 border border-violet-300">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span className="hidden sm:inline">{busyLabel}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpenFullPrint(targetUnitForPrint)}
              className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">PDF·인쇄</span>
              <span className="hidden sm:inline">무료 PDF 받기 (인쇄·학습지 이동)</span>
            </button>
          </div>
        </div>

        {/* Mobile: Single Compact Dropdown (36px) */}
        <div className="sm:hidden">
          <select
            aria-label="블로그 글 단원 선택"
            value={postKind}
            onChange={(e) => {
              const nextKind = e.target.value as BlogPostKind;
              setPostKind(nextKind);
              setSelectedHeroIdx(0);
              if (nextKind !== 'intro') {
                onSelectUnit?.(nextKind);
              }
            }}
            className="w-full h-9 px-2.5 border-2 border-slate-900 bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            {postTabOptions.map((tab) => (
              <option key={tab.id} value={tab.id} className="bg-white text-slate-900">
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tablet/PC: Compact Horizontal Grid */}
        <div className="hidden sm:grid sm:grid-cols-4 lg:grid-cols-6 border-2 border-slate-900 bg-white">
          {postTabOptions.map((tab, idx) => {
            const active = postKind === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setPostKind(tab.id);
                  setSelectedHeroIdx(0);
                  if (tab.id !== 'intro') {
                    onSelectUnit?.(tab.id);
                  }
                }}
                className={`px-2 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer border-slate-900 ${
                  idx >= 6 ? 'sm:border-t lg:border-t' : idx >= 4 ? 'sm:border-t lg:border-t-0' : ''
                } ${idx % 4 !== 0 ? 'sm:border-l' : 'sm:border-l-0'} ${
                  idx % 6 !== 0 ? 'lg:border-l' : 'lg:border-l-0'
                } ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. 1:1 Naver Blog Representative Image Studio (White/Black/Violet + 4 Chapters + Customizer) */}
      <section className="bg-white border-2 border-slate-900 p-3 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-game text-base sm:text-lg text-slate-900">
              1. 1:1 대표이미지 ({postKind === 'intro' ? '1장' : `${bundle.chapters.length}장`})
            </h3>
            <p className="hidden sm:block text-xs font-body text-slate-600">
              따뜻한 모눈종이 감성(미색·검정·보라 강조)의 600×600 정사각형 PNG!
              문구와 노출 카드를 자유롭게 바꿀 수 있습니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={Boolean(busyLabel)}
              onClick={handleDownloadActiveHeroPng}
              className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>
                {postKind === 'intro'
                  ? '1:1 PNG 저장'
                  : `${activeHeroIdx + 1}편 PNG 저장`}
              </span>
            </button>

            {postKind !== 'intro' && (
              <button
                type="button"
                disabled={Boolean(busyLabel)}
                onClick={handleDownloadAll4HeroesPng}
                className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-2 border-slate-900 bg-violet-600 hover:bg-violet-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{bundle.chapters.length}장 모두 PNG</span>
              </button>
            )}
          </div>
        </div>

        {/* Chapter Hero Image Selector Strip for Units */}
        {postKind !== 'intro' && (
          <div
            className={`grid grid-cols-2 ${
              bundle.chapters.length === 6
                ? 'sm:grid-cols-3 lg:grid-cols-6'
                : bundle.chapters.length === 5
                ? 'sm:grid-cols-3 lg:grid-cols-5'
                : bundle.chapters.length === 3
                ? 'sm:grid-cols-3 lg:grid-cols-3'
                : bundle.chapters.length === 2
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-4'
            } border-2 border-slate-900 bg-slate-900 gap-[1px]`}
          >
            {bundle.chapters.map((ch, idx) => {
              const active = activeHeroIdx === idx;
              const cfg = heroConfigs[`${postKind}-${idx}`] ?? getDefaultHeroConfig(postKind, idx);
              return (
                <button
                  key={ch.chapterNumber}
                  type="button"
                  onClick={() => setSelectedHeroIdx(idx)}
                  className={`p-1.5 sm:p-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-[10.5px] sm:text-[11px] font-bold opacity-90 whitespace-nowrap">
                    {idx + 1}편 (CH {ch.chapterNumber})
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold truncate mt-0.5">
                    {cfg.title.replace(/\n/g, ' ')}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 2-Column 1:1 Live Preview + Customizer */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_1fr] gap-5 items-start">
          {/* Left: Scaled 1:1 Preview */}
          <div className="bg-slate-100 border border-slate-300 p-3 flex flex-col items-center gap-2">
            <ResponsiveSquarePreview>
              <BlogHeroBanner1x1
                config={activeHeroConfig}
                cards={allCards}
                isLessonPinpoint={isPinpointHeroLayout}
              />
            </ResponsiveSquarePreview>
            <span className="text-[11px] font-body text-slate-500">
              1:1 정사각형 미리보기 (저장 시 600×600px PNG)
            </span>
          </div>

          {/* Right: Live Text & Card Picker Customizer */}
          <div className="bg-slate-50 border-2 border-slate-900 p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-900">
                {postKind === 'intro'
                  ? '소개글 대표이미지 커스텀'
                  : `${activeHeroIdx + 1}편 대표이미지 문구 · 카드 커스텀`}
              </span>
              <button
                type="button"
                onClick={resetActiveHeroConfig}
                className="px-2.5 py-1 border border-slate-900 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>자동추천 복원</span>
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700">
                  우측 상단 보라 배지
                </label>
                <input
                  type="text"
                  value={activeHeroConfig.badge}
                  onChange={(e) => updateActiveHeroConfig({ badge: e.target.value })}
                  className="w-full h-10 px-3 py-2 border border-slate-900 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>

              {!isPinpointHeroLayout && (
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700">
                    부제목
                  </label>
                  <textarea
                    rows={2}
                    value={activeHeroConfig.subtitle}
                    onChange={(e) =>
                      updateActiveHeroConfig({ subtitle: e.target.value })
                    }
                    className="w-full min-h-[72px] px-3 py-2.5 border border-slate-900 bg-white text-xs sm:text-sm font-body leading-relaxed text-slate-900 focus:outline-none focus:border-violet-600 resize-y"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700">
                  썸네일 제목 (2줄 유지: 1줄 핵심 내용 / 2줄 꿀팁·함정)
                </label>
                <textarea
                  rows={isPinpointHeroLayout ? 2 : 4}
                  value={activeHeroConfig.title}
                  onChange={(e) => updateActiveHeroConfig({ title: e.target.value })}
                  className={`w-full ${
                    isPinpointHeroLayout ? 'min-h-[68px]' : 'min-h-[116px]'
                  } px-3 py-2.5 border border-slate-900 bg-white text-sm sm:text-[15px] font-bold leading-relaxed text-slate-900 focus:outline-none focus:border-violet-600 resize-y`}
                />
              </div>
            </div>

            {/* Real Photo Upload / Replacement Box */}
            <div className="p-2.5 border border-slate-300 bg-white space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-800">
                  중앙 실물 사진 넣기 (완결·실물 인증용)
                </span>
                <label className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={enhanceUploadedPhoto}
                    onChange={(e) => setEnhanceUploadedPhoto(e.target.checked)}
                    className="accent-violet-600 w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>밝기·선명 자동보정</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={photoUploadInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    try {
                      const processedUrl = await processUploadedHeroPhoto(
                        file,
                        enhanceUploadedPhoto
                      );
                      updateActiveHeroConfig({ photoUrl: processedUrl });
                    } catch {
                      // Ignore malformed image
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => photoUploadInputRef.current?.click()}
                  className="px-2.5 py-1.5 border border-slate-900 bg-violet-50 hover:bg-violet-100 text-[11px] font-bold text-violet-800 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>
                    {activeHeroConfig.photoUrl ? '실물 사진 교체' : '실물 사진 올리기'}
                  </span>
                </button>

                {activeHeroConfig.photoUrl && (
                  <button
                    type="button"
                    onClick={() => updateActiveHeroConfig({ photoUrl: undefined })}
                    className="px-2.5 py-1.5 border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                    <span>사진 빼기 (카드 3장 보기)</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-700">
                  대표이미지 카드 선택 (1~3장 선택됨: {activeHeroConfig.cardIds.length}/3)
                </span>
                <span className="text-slate-500">
                  {activeHeroConfig.photoUrl
                    ? '사진 해제 시 카드 3장이 보입니다'
                    : '클릭해서 추가/해제'}
                </span>
              </div>

              <div className="max-h-[168px] overflow-y-auto border border-slate-300 bg-white p-2 flex flex-wrap gap-1.5">
                {selectableDeckCards.map((c) => {
                  const orderIdx = activeHeroConfig.cardIds.indexOf(c.id);
                  const selected = orderIdx >= 0;
                  const cleanTitle = c.title.replace(
                    /\[\[(\d+)\/(\d+)\]\]/g,
                    '$2분의 $1'
                  );
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleHeroCardId(c.id)}
                      className={`px-2 py-1 text-[11px] font-bold border inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-violet-600 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-900'
                      }`}
                    >
                      {selected && (
                        <span className="px-1 bg-slate-900 text-white text-[10px]">
                          {orderIdx + 1}
                        </span>
                      )}
                      <span>
                        {c.cardCode.slice(-2)}·{c.badgeLabel} {cleanTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Copy-Paste Blog Title & Full Body Editor */}
      <section className="bg-white border-2 border-slate-900 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-game text-lg text-slate-900">
              2. 복사용 블로그 글 (제목 + 본문)
              {isUnitEpisodeMode ? ` — ${activeHeroIdx + 1}편` : ''}
            </h3>
            <p className="text-xs font-body text-slate-600">
              {isUnitEpisodeMode
                ? `1편(첫 수업) → 중간편 → ${bundle.chapters.length}편(완결 PDF 합본) 순서로 편별 수업 기록 원고가 자동 구성됩니다.`
                : '소개글 원고를 바로 복사해 네이버 블로그에 붙여넣으세요.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleResetBlogDraft}
              className="px-3 py-1.5 border border-slate-900 bg-white hover:bg-slate-50 text-xs font-bold text-slate-900 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>원고 새로고침</span>
            </button>
          </div>
        </div>

        {/* Episode Selector Strip for all curriculum units (adapts to 4, 5, or N chapters) */}
        {isUnitEpisodeMode && (
          <div
            className={`grid grid-cols-2 ${
                bundle.chapters.length === 5
                  ? 'sm:grid-cols-3 lg:grid-cols-5'
                  : bundle.chapters.length === 3
                  ? 'sm:grid-cols-3 lg:grid-cols-3'
                  : bundle.chapters.length === 2
                  ? 'sm:grid-cols-2 lg:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-4'
            } border-2 border-slate-900 bg-slate-900 gap-[1px]`}
          >
            {bundle.chapters.map((ch, idx) => {
              const active = activeHeroIdx === idx;
              return (
                <button
                  key={ch.chapterNumber}
                  type="button"
                  onClick={() => setSelectedHeroIdx(idx)}
                  className={`p-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-[11px] font-bold opacity-85 whitespace-nowrap">
                    {idx + 1}편 블로그 글
                    {idx === 0 ? ' (첫 글)' : idx === bundle.chapters.length - 1 ? ' (완결)' : ''}
                  </div>
                  <div className="text-xs font-bold truncate mt-0.5">
                    {ch.title.replace(/^\d+편(?:\(완결\))?\.\s*|^CHAPTER \d+\.\s*/, '')}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Title Row */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="blog-title-input"
              className="text-xs font-bold text-slate-700"
            >
              블로그 제목
            </label>
            <button
              type="button"
              onClick={() => copyText('title', blogTitle)}
              className="px-3 py-1 border border-slate-900 bg-white hover:bg-slate-50 text-xs font-bold text-slate-900 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              {copiedTarget === 'title' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">제목 복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>제목 복사</span>
                </>
              )}
            </button>
          </div>
          <textarea
            id="blog-title-input"
            rows={2}
            value={blogTitle}
            onChange={(e) => handleBlogTitleChange(e.target.value)}
            className="w-full min-h-[64px] px-3.5 py-2.5 border-2 border-slate-900 bg-white text-sm font-bold leading-relaxed text-slate-900 focus:outline-none focus:border-violet-600 resize-y"
          />
        </div>

        {/* Full Body Textarea + Formatted Naver Blog Live Preview */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="blog-body-textarea"
              className="text-xs font-bold text-slate-700"
            >
              블로그 본문 (소제목 19px·굵게 / 소소제목·강조 16px·굵게 / 본문 16px / 문단 2줄 · 소제목 1줄 간격)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyFormattedBlog('body', blogBody)}
                className="px-3 py-1 border border-slate-900 bg-white hover:bg-slate-50 text-xs font-bold text-slate-900 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                {copiedTarget === 'body' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">본문 복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>본문복사</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  copyFormattedBlog('all', `### ${blogTitle.trim()}\n\n${blogBody}`)
                }
                className="px-3 py-1 border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                {copiedTarget === 'all' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>전체 복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>제목+본문 한번에 복사</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-slate-500">
                원고 편집 (### 소제목, **강조** 입력 가능)
              </span>
              <textarea
                id="blog-body-textarea"
                rows={16}
                value={blogBody}
                onChange={(e) => handleBlogBodyChange(e.target.value)}
                className="w-full h-[420px] p-3.5 border-2 border-slate-900 bg-white text-xs sm:text-sm font-body leading-relaxed text-slate-900 focus:outline-none focus:border-violet-600 resize-y"
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-bold text-violet-700">
                네이버 블로그 붙여넣기 미리보기 (19px 소제목 · 16px 본문 · 1줄/2줄 간격)
              </span>
              <div
                aria-label="블로그 본문 미리보기"
                className="w-full h-[420px] p-4 border-2 border-slate-900 bg-white text-slate-900 overflow-y-auto font-body"
              >
                {previewBlocks.map((block, bIdx) => {
                  const isLast = bIdx === previewBlocks.length - 1;
                  if (block.kind === 'subheading') {
                    return (
                      <React.Fragment key={`sub-${bIdx}`}>
                        <p
                          style={{
                            fontSize: '19px',
                            fontWeight: 700,
                            lineHeight: '26px',
                            margin: 0,
                          }}
                        >
                          <b>
                            {block.lines.map((line, lIdx) => (
                              <React.Fragment key={lIdx}>
                                {lIdx > 0 && <br />}
                                {line.map((seg) => seg.text).join('')}
                              </React.Fragment>
                            ))}
                          </b>
                        </p>
                        {!isLast && (
                          <div style={{ height: '26px' }} aria-hidden="true" />
                        )}
                      </React.Fragment>
                    );
                  }

                  return (
                    <React.Fragment key={`body-${bIdx}`}>
                      <p
                        style={{
                          fontSize: '16px',
                          lineHeight: '26px',
                          margin: 0,
                        }}
                      >
                        {block.lines.map((line, lIdx) => (
                          <React.Fragment key={lIdx}>
                            {lIdx > 0 && <br />}
                            {line.map((seg, sIdx) =>
                              seg.bold ? (
                                <b key={sIdx}>{seg.text}</b>
                              ) : (
                                <React.Fragment key={sIdx}>
                                  {seg.text}
                                </React.Fragment>
                              )
                            )}
                          </React.Fragment>
                        ))}
                      </p>
                      {!isLast && (
                        <div style={{ height: '52px' }} aria-hidden="true" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Chapter-by-Chapter Preview PNGs + Difficulty & Coaching Tips */}
      <section className="space-y-4">
        <div className="bg-white border-2 border-slate-900 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-game text-lg text-slate-900">
              3. 챕터별 개념포카 미리보기 PNG &amp; 지도 가이드 ({bundle.chapters.length}챕터)
            </h3>
            <p className="text-xs font-body text-slate-600">
              {bundle.chapters.length}편으로 나누어 포스팅할 때 각 편에 맞는 챕터 글과 카드 PNG를 바로
              저장·복사하세요.
            </p>
          </div>

          <div className="inline-grid grid-cols-3 border-2 border-slate-900 bg-white">
            {[
              { id: 'full', label: '풀컬러 PNG' },
              { id: 'ink_saver', label: '절약 PNG' },
              { id: 'bw_worksheet', label: '흑백 PNG' },
            ].map((opt, idx) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCardInkMode(opt.id as PrintInkMode)}
                className={`px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  idx > 0 ? 'border-l border-slate-900' : ''
                } ${
                  cardInkMode === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {bundle.chapters.map((ch, idx) => {
            const chCards = ch.cardIds
              .map((id) => allCards.find((c) => c.id === id))
              .filter((c): c is ConceptCard => Boolean(c));
            const copyKey = `ch-${ch.chapterNumber}`;

            return (
              <article
                key={ch.chapterNumber}
                className="bg-white border-2 border-slate-900 p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-violet-600 text-white text-xs font-bold border border-slate-900 whitespace-nowrap">
                      CH {ch.chapterNumber}
                    </span>
                    <h4 className="font-game text-base sm:text-lg text-slate-900">
                      {ch.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {postKind !== 'intro' && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedHeroIdx(idx);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-2.5 py-1.5 border border-violet-600 bg-violet-50 hover:bg-violet-100 text-xs font-bold text-violet-700 whitespace-nowrap cursor-pointer"
                      >
                        {idx + 1}편 대표이미지 편집
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        copyFormattedBlog(copyKey, formatChapterClipboard(ch))
                      }
                      className="px-3 py-1.5 border border-slate-900 bg-white hover:bg-slate-50 text-xs font-bold text-slate-900 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      {copiedTarget === copyKey ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">챕터 글 복사됨</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>이 챕터 글 복사</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Difficulty & Teacher Coaching Tip Boxes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-amber-50/70 border border-slate-900 p-3.5 space-y-1">
                    <div className="text-xs font-bold text-slate-900">
                      {isUnitEpisodeMode ? `☆ ${ch.difficultyTitle}` : ch.difficultyTitle}
                    </div>
                    <p className="text-xs font-body leading-relaxed text-slate-800">
                      {ch.difficultyText}
                    </p>
                  </div>

                  <div className="bg-violet-50/70 border border-slate-900 p-3.5 space-y-1">
                    <div className="text-xs font-bold text-violet-900 flex items-center gap-1.5">
                      {!isUnitEpisodeMode && <BookOpen className="w-3.5 h-3.5 shrink-0" />}
                      <span>{ch.tipTitle}</span>
                    </div>
                    <p className="text-xs font-body leading-relaxed text-slate-800">
                      {ch.tipText}
                    </p>
                  </div>
                </div>

                {/* Photocard Previews with Individual PNG Download */}
                <div className="flex flex-wrap items-start gap-4 pt-1">
                  {chCards.map((card) => (
                    <div
                      key={card.id}
                      className="flex flex-col items-center gap-2 p-3 bg-slate-50 border border-slate-300"
                    >
                      <ConceptPhotocard
                        card={card}
                        widthPx={195}
                        inkMode={cardInkMode}
                        showVideoQr
                      />
                      <button
                        type="button"
                        disabled={Boolean(busyLabel)}
                        onClick={() => handleDownloadCardPreviewPng(card)}
                        className="w-full px-2.5 py-1.5 border border-slate-900 bg-white hover:bg-slate-900 hover:text-white text-slate-900 text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                      >
                        <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{card.cardCode.slice(-2)}번 미리보기 PNG 저장</span>
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Off-screen Fixed 640x640 (1:1) Hero Capture Source */}
      {heroCaptureJob && (
        <div
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 pointer-events-none bg-white"
        >
          <div ref={heroCaptureRef}>
            <BlogHeroBanner1x1
              config={heroCaptureJob}
              cards={allCards}
              isLessonPinpoint={isPinpointHeroLayout}
            />
          </div>
        </div>
      )}

      {/* Off-screen Crisp High-Res Card Preview PNG Capture Source */}
      {cardCaptureJob && (
        <div
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 pointer-events-none bg-white"
        >
          <div ref={cardCaptureRef}>
            <ConceptPhotocard
              card={cardCaptureJob}
              widthPx={440}
              inkMode={cardInkMode}
              showVideoQr
            />
          </div>
        </div>
      )}
    </div>
  );
};
