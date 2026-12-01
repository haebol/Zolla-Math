import React, { useEffect, useRef, useState } from 'react';

export type HaebolSiteId = 'hub' | 'ko' | 'math' | 'jk' | 'jm';

export interface HaebolFamilySite {
  id: HaebolSiteId;
  name: string;
  href: string;
  accentColor: string;
  activeTextColor: string;
  supportedLangs: readonly string[];
}

export const HAEBOL_FAMILY_SITES: readonly HaebolFamilySite[] = [
  {
    id: 'hub',
    name: 'HAEBOL',
    href: 'https://haebol.com',
    accentColor: '#EAB308',
    activeTextColor: '#0F172A',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'ko',
    name: '해볼한국어',
    href: 'https://ko.haebol.com',
    accentColor: '#15803D',
    activeTextColor: '#15803D',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'math',
    name: '해볼수학',
    href: 'https://math.haebol.com',
    accentColor: '#0F172A',
    activeTextColor: '#0F172A',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jk',
    name: 'J-man한글',
    href: 'https://jk.haebol.com',
    accentColor: '#DC2626',
    activeTextColor: '#DC2626',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
  {
    id: 'jm',
    name: 'J-man수학',
    href: 'https://jm.haebol.com',
    accentColor: '#7C3AED',
    activeTextColor: '#6D28D9',
    supportedLangs: ['ko', 'en', 'vi', 'bn'],
  },
];

export interface HaebolOfficialChannel {
  id: 'youtube' | 'blog';
  name: string;
  href: string;
  subLabel: string;
}

export const HAEBOL_OFFICIAL_CHANNELS: readonly HaebolOfficialChannel[] = [
  {
    id: 'youtube',
    name: '해볼클래스 (유튜브)',
    href: 'https://www.youtube.com/@haebolclass',
    subLabel: '영상으로 배우기',
  },
  {
    id: 'blog',
    name: '해볼의 기록생활 (블로그)',
    href: 'https://blog.naver.com/do_mandu',
    subLabel: '합본 PDF · 자료',
  },
];

interface HaebolFamilyMenuProps {
  currentSiteId: HaebolSiteId;
  lang: string;
  menuLabel?: string;
  homeLabel?: string;
  onItemClick?: () => void;
}

export const HaebolFamilyMenu: React.FC<HaebolFamilyMenuProps> = ({
  currentSiteId,
  lang,
  menuLabel = 'HAEBOL 패밀리 앱',
  homeLabel = '홈',
  onItemClick,
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const currentSite = HAEBOL_FAMILY_SITES.find((site) => site.id === currentSiteId);
  const homeSite = HAEBOL_FAMILY_SITES.find((site) => site.id === 'hub');
  const siblingSites = HAEBOL_FAMILY_SITES.filter(
    (site) => site.id !== 'hub' && site.id !== currentSiteId
  );

  const buildHref = (href: string, supportedLangs: readonly string[]) => {
    const targetLang = supportedLangs.includes(lang) ? lang : 'en';
    return `${href}?lang=${encodeURIComponent(targetLang)}`;
  };

  return (
    <div ref={wrapRef} className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={() => {
          onItemClick?.();
          setOpen((prev) => !prev);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={menuLabel}
        title={menuLabel}
        style={open && currentSite ? { color: currentSite.activeTextColor } : undefined}
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded inline-flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${
          open
            ? 'bg-violet-50 border-2 border-slate-900'
            : 'border border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-100'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17.5" x2="20" y2="17.5" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={menuLabel}
          className="absolute left-0 top-full mt-2 z-50 min-w-[248px] sm:min-w-[272px] bg-white border border-slate-300 shadow-lg p-1.5 flex flex-col gap-0.5"
        >
          {homeSite && homeSite.id !== currentSiteId && (
            <>
              <a
                role="menuitem"
                href={buildHref(homeSite.href, homeSite.supportedLangs)}
                onClick={() => onItemClick?.()}
                className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: homeSite.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{homeSite.name}</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">{homeLabel}</span>
              </a>
              <div className="my-0.5 border-t border-slate-200" aria-hidden="true" />
            </>
          )}

          {siblingSites.map((site) => (
            <a
              key={site.id}
              role="menuitem"
              href={buildHref(site.href, site.supportedLangs)}
              onClick={() => onItemClick?.()}
              className="w-full px-2.5 py-2 text-xs font-bold flex items-center justify-between gap-3 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: site.accentColor }}
                  aria-hidden="true"
                />
                <span>{site.name}</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                {site.href.replace('https://', '')}
              </span>
            </a>
          ))}

          <div className="my-1 border-t border-slate-200" aria-hidden="true" />

          {HAEBOL_OFFICIAL_CHANNELS.map((ch) => (
            <a
              key={ch.id}
              role="menuitem"
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onItemClick?.()}
              className="w-full px-2.5 py-1.5 text-[11.5px] font-medium flex items-center justify-between gap-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span
                  className="w-2 h-2 rounded-full bg-slate-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{ch.name}</span>
              </span>
              <span className="text-[10px] font-normal text-slate-400 whitespace-nowrap">
                {ch.subLabel}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
