import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { SUPPORTED_LANGS, UiLang } from '../utils/i18n';

interface CircularFlagProps {
  lang: UiLang;
  size?: number;
}

const CircularFlag: React.FC<CircularFlagProps> = ({ lang, size = 16 }) => {
  const clipId = useId();

  if (lang === 'ko') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0 rounded-full border border-slate-300"
      >
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <rect width="24" height="24" fill="#FFFFFF" />
          {/* Taegeuk */}
          <path d="M12 7a5 5 0 0 1 0 10a2.5 2.5 0 0 1 0-5a2.5 2.5 0 0 0 0-5Z" fill="#CD2E3A" />
          <path d="M12 17a5 5 0 0 1 0-10a2.5 2.5 0 0 1 0 5a2.5 2.5 0 0 0 0 5Z" fill="#0047A0" />
          <circle cx="12" cy="9.5" r="2.5" fill="#CD2E3A" />
          <circle cx="12" cy="14.5" r="2.5" fill="#0047A0" />
          {/* Simplified 4 trigrams */}
          <g stroke="#111827" strokeWidth="1.15" strokeLinecap="butt">
            <line x1="4.2" y1="7.2" x2="7.2" y2="4.2" />
            <line x1="5.2" y1="8.2" x2="8.2" y2="5.2" />
            <line x1="16.8" y1="4.2" x2="19.8" y2="7.2" />
            <line x1="15.8" y1="5.2" x2="18.8" y2="8.2" />
            <line x1="4.2" y1="16.8" x2="7.2" y2="19.8" />
            <line x1="5.2" y1="15.8" x2="8.2" y2="18.8" />
            <line x1="16.8" y1="19.8" x2="19.8" y2="16.8" />
            <line x1="15.8" y1="18.8" x2="18.8" y2="15.8" />
          </g>
        </g>
      </svg>
    );
  }

  if (lang === 'en') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0 rounded-full border border-slate-300"
      >
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.6" fill="#B22234" />
          <rect y="5.2" width="24" height="2.6" fill="#B22234" />
          <rect y="10.4" width="24" height="2.6" fill="#B22234" />
          <rect y="15.6" width="24" height="2.6" fill="#B22234" />
          <rect y="20.8" width="24" height="3.2" fill="#B22234" />
          <rect width="12.5" height="13" fill="#3C3B6E" />
          <circle cx="3.2" cy="3.2" r="0.9" fill="#FFFFFF" />
          <circle cx="6.4" cy="3.2" r="0.9" fill="#FFFFFF" />
          <circle cx="9.6" cy="3.2" r="0.9" fill="#FFFFFF" />
          <circle cx="4.8" cy="6.2" r="0.9" fill="#FFFFFF" />
          <circle cx="8.0" cy="6.2" r="0.9" fill="#FFFFFF" />
          <circle cx="3.2" cy="9.2" r="0.9" fill="#FFFFFF" />
          <circle cx="6.4" cy="9.2" r="0.9" fill="#FFFFFF" />
          <circle cx="9.6" cy="9.2" r="0.9" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (lang === 'vi') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0 rounded-full border border-slate-300"
      >
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          <rect width="24" height="24" fill="#DA251D" />
          <polygon
            points="12,5.3 13.7,10.3 19,10.3 14.7,13.4 16.3,18.4 12,15.3 7.7,18.4 9.3,13.4 5,10.3 10.3,10.3"
            fill="#FFCD00"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0 rounded-full border border-slate-300"
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="24" fill="#006A4E" />
        <circle cx="10.8" cy="12" r="5.5" fill="#F42A41" />
      </g>
    </svg>
  );
};

interface LanguageSelectorProps {
  lang: UiLang;
  onChangeLang: (next: UiLang) => void;
  ariaLabel: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  lang,
  onChangeLang,
  ariaLabel,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const active =
    SUPPORTED_LANGS.find((item) => item.code === lang) ?? SUPPORTED_LANGS[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className="h-8 px-1.5 sm:px-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <CircularFlag lang={active.code} size={15} />
        <span className="hidden sm:inline">{active.label}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={ariaLabel}
          className="absolute right-0 top-full mt-1.5 z-50 min-w-[148px] bg-white border border-slate-300 shadow-lg p-1 flex flex-col gap-0.5"
        >
          {SUPPORTED_LANGS.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  onChangeLang(item.code);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <CircularFlag lang={item.code} size={16} />
                  <span>{item.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-violet-700 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
