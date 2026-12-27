import React from 'react';
import { CardThemeColor, ConceptCard, PrintInkMode } from '../types/card';
import { JollamanComicScene } from './JollamanComicScene';
import { RichFractionText } from './RichFractionText';
import { getVideoLinkForCard } from '../data/videoCardLinks';
import {
  buildCardVideoQrUrl,
  buildQrVectorData,
  PILOT_QR_CARD_IDS,
} from '../utils/videoQr';

interface ThemePalette {
  outerBg: string;
  outerPattern: string;
  outerPatternSize: string;
  border: string;
  panelBorder: string;
  headerBg: string;
  headerText: string;
  badgeBg: string;
  badgeText: string;
  statusBarBg: string;
  statusCodeText: string;
  statusMemeText: string;
  statusRarityText: string;
  tipTagBg: string;
  tipTagText: string;
  tipTagLabel: string;
  tipBoxBg: string;
  tipBoxText: string;
  shadowColor: string;
  inkSaverAccent: string;
  inkSaverOuterBorder: string;
}

const THEME_PALETTES: Record<CardThemeColor, ThemePalette> = {
  comic: {
    outerBg: '#F8FAFC',
    outerPattern:
      'linear-gradient(to right, rgba(20,27,41,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,27,41,0.08) 1px, transparent 1px)',
    outerPatternSize: '12px 12px',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#1E293B',
    headerText: '#FFFFFF',
    badgeBg: '#FACC15',
    badgeText: '#141B29',
    statusBarBg: '#FFFFFF',
    statusCodeText: '#334155',
    statusMemeText: '#B45309',
    statusRarityText: '#141B29',
    tipTagBg: '#1E293B',
    tipTagText: '#FACC15',
    tipTagLabel: '도감',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#334155',
    inkSaverOuterBorder: '#CBD5E1',
  },
  blue: {
    outerBg: '#DBEAFE',
    outerPattern: 'radial-gradient(rgba(37,99,235,0.28) 1.7px, transparent 1.7px)',
    outerPatternSize: '8px 8px',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#2563EB',
    headerText: '#FFFFFF',
    badgeBg: '#FEF08A',
    badgeText: '#141B29',
    statusBarBg: '#FFFFFF',
    statusCodeText: '#1E3A8A',
    statusMemeText: '#EA580C',
    statusRarityText: '#141B29',
    tipTagBg: '#2563EB',
    tipTagText: '#FFFFFF',
    tipTagLabel: 'TIP!',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#2563EB',
    inkSaverOuterBorder: '#93C5FD',
  },
  emerald: {
    outerBg: '#D1FAE5',
    outerPattern:
      'repeating-linear-gradient(-45deg, rgba(5,150,105,0.16) 0px, rgba(5,150,105,0.16) 4px, transparent 4px, transparent 10px)',
    outerPatternSize: 'auto',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#059669',
    headerText: '#FFFFFF',
    badgeBg: '#A7F3D0',
    badgeText: '#064E3B',
    statusBarBg: '#FFFFFF',
    statusCodeText: '#065F46',
    statusMemeText: '#B45309',
    statusRarityText: '#141B29',
    tipTagBg: '#059669',
    tipTagText: '#FFFFFF',
    tipTagLabel: '필살',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#059669',
    inkSaverOuterBorder: '#6EE7B7',
  },
  gold: {
    outerBg: '#FEF08A',
    outerPattern:
      'repeating-linear-gradient(45deg, rgba(217,119,6,0.18) 0px, rgba(217,119,6,0.18) 5px, transparent 5px, transparent 11px)',
    outerPatternSize: 'auto',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#D97706',
    headerText: '#FFFFFF',
    badgeBg: '#141B29',
    badgeText: '#FACC15',
    statusBarBg: '#FFFBEB',
    statusCodeText: '#92400E',
    statusMemeText: '#DC2626',
    statusRarityText: '#B45309',
    tipTagBg: '#D97706',
    tipTagText: '#FFFFFF',
    tipTagLabel: '핵심',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#B45309',
    inkSaverOuterBorder: '#FCD34D',
  },
  hazard: {
    outerBg: '#FB923C',
    outerPattern:
      'repeating-linear-gradient(-45deg, #F97316 0px, #F97316 8px, #1E293B 8px, #1E293B 14px)',
    outerPatternSize: 'auto',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#EA580C',
    headerText: '#FFFFFF',
    badgeBg: '#FACC15',
    badgeText: '#141B29',
    statusBarBg: '#FFF7ED',
    statusCodeText: '#7C2D12',
    statusMemeText: '#DC2626',
    statusRarityText: '#141B29',
    tipTagBg: '#DC2626',
    tipTagText: '#FEF08A',
    tipTagLabel: '주의!',
    tipBoxBg: '#FFFBEB',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#EA580C',
    inkSaverOuterBorder: '#FDBA74',
  },
  violet: {
    outerBg: '#DDD6FE',
    outerPattern:
      'repeating-linear-gradient(45deg, rgba(124,58,237,0.18) 0px, rgba(124,58,237,0.18) 4px, transparent 4px, transparent 10px)',
    outerPatternSize: 'auto',
    border: '#141B29',
    panelBorder: '#141B29',
    headerBg: '#7C3AED',
    headerText: '#FFFFFF',
    badgeBg: '#FEF08A',
    badgeText: '#4C1D95',
    statusBarBg: '#FFFFFF',
    statusCodeText: '#4C1D95',
    statusMemeText: '#EA580C',
    statusRarityText: '#141B29',
    tipTagBg: '#7C3AED',
    tipTagText: '#FFFFFF',
    tipTagLabel: '도전',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#141B29',
    inkSaverAccent: '#7C3AED',
    inkSaverOuterBorder: '#C4B5FD',
  },
  boss: {
    outerBg: '#0F172A',
    outerPattern:
      'repeating-linear-gradient(-45deg, rgba(250,204,21,0.16) 0px, rgba(250,204,21,0.16) 4px, transparent 4px, transparent 12px)',
    outerPatternSize: 'auto',
    border: '#FACC15',
    panelBorder: '#FACC15',
    headerBg: '#1E293B',
    headerText: '#FACC15',
    badgeBg: '#EF4444',
    badgeText: '#FFFFFF',
    statusBarBg: '#1E293B',
    statusCodeText: '#E2E8F0',
    statusMemeText: '#FACC15',
    statusRarityText: '#FDE047',
    tipTagBg: '#FACC15',
    tipTagText: '#0F172A',
    tipTagLabel: '공략!',
    tipBoxBg: '#FFFBEB',
    tipBoxText: '#0F172A',
    shadowColor: '#FACC15',
    inkSaverAccent: '#B45309',
    inkSaverOuterBorder: '#94A3B8',
  },
  vacation: {
    outerBg: '#E6EFF9',
    outerPattern:
      'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px), radial-gradient(rgba(186,230,253,0.45) 1.2px, transparent 1.2px), linear-gradient(180deg, #0D2545 0%, #1B3D68 22%, #90AFCE 45%, #DCE8F5 70%, #F5F9FE 100%)',
    outerPatternSize: '24px 24px, 37px 37px, 100% 100%',
    border: '#0F2948',
    panelBorder: '#1E3A5F',
    headerBg: '#133158',
    headerText: '#FFFFFF',
    badgeBg: '#F0F6FC',
    badgeText: '#0F2948',
    statusBarBg: '#F8FBFF',
    statusCodeText: '#1E3A5F',
    statusMemeText: '#0F3D75',
    statusRarityText: '#0F2948',
    tipTagBg: '#133158',
    tipTagText: '#FFFFFF',
    tipTagLabel: '방학',
    tipBoxBg: '#FFFFFF',
    tipBoxText: '#0F172A',
    shadowColor: '#0F2948',
    inkSaverAccent: '#133158',
    inkSaverOuterBorder: '#93B4D8',
  },
};

interface ConceptPhotocardProps {
  card: ConceptCard;
  widthPx?: number;
  widthMm?: number;
  heightMm?: number;
  showCornerGuide?: boolean;
  inkMode?: PrintInkMode;
  tipMode?: 'easy' | 'detail';
  showVideoQr?: boolean;
  onVideoQrClick?: (cardId: string, qrUrl: string) => void;
  onVideoButtonClick?: () => void;
}

const VIRTUAL_W = 275;
const VIRTUAL_H = 425;
const MM_TO_PX = 3.7795275591;

export const ConceptPhotocard: React.FC<ConceptPhotocardProps> = ({
  card,
  widthPx,
  widthMm,
  heightMm,
  showCornerGuide = false,
  inkMode = 'full',
  tipMode = 'easy',
  showVideoQr = false,
  onVideoQrClick,
  onVideoButtonClick,
}) => {
  const palette = THEME_PALETTES[card.themeColor] ?? THEME_PALETTES.blue;
  const isBoss = card.themeColor === 'boss';
  const isVacation = card.themeColor === 'vacation';
  const isInkSaver = inkMode === 'ink_saver';
  const isBw = inkMode === 'bw_worksheet';
  const isLightPrint = inkMode !== 'full';
  const useEasyTip = tipMode === 'easy' && Boolean(card.easyTipText);
  const displayTipText = useEasyTip && card.easyTipText ? card.easyTipText : card.tipText;
  const plainTipLen = displayTipText.replace(/\[\[|\]\]|\{\{|\}\}/g, '').length;
  const plainTitleLen = card.title.replace(/\[\[|\]\]/g, '').length;
  const badgeLen = card.badgeLabel.length;
  const badgeSizeClass =
    badgeLen >= 6
      ? 'text-[8.2px] px-[4px] py-[2.5px] tracking-tight'
      : badgeLen >= 5
      ? 'text-[9px] px-[4.5px] py-[2.5px] tracking-tight'
      : badgeLen >= 4
      ? 'text-[9.6px] px-[5px] py-[2.5px] tracking-tight'
      : 'text-[11px] px-[6px] py-[2.5px]';
  const titleSizeClass =
    plainTitleLen >= 27
      ? 'text-[10.8px] leading-[1.15]'
      : plainTitleLen >= 16
      ? 'text-[12.2px] leading-[1.15]'
      : plainTitleLen >= 12
      ? 'text-[14.2px] leading-[1.12]'
      : 'text-[17px] leading-[1.08]';

  let containerStyle: React.CSSProperties;
  let scaleX: number;
  let scaleY: number;

  if (widthMm !== undefined && heightMm !== undefined) {
    containerStyle = {
      width: `${widthMm}mm`,
      height: `${heightMm}mm`,
    };
    scaleX = (widthMm * MM_TO_PX) / VIRTUAL_W;
    scaleY = (heightMm * MM_TO_PX) / VIRTUAL_H;
  } else {
    const targetW = widthPx ?? VIRTUAL_W;
    const targetH = Math.round((targetW * VIRTUAL_H) / VIRTUAL_W);
    containerStyle = {
      width: `${targetW}px`,
      height: `${targetH}px`,
    };
    scaleX = targetW / VIRTUAL_W;
    scaleY = targetH / VIRTUAL_H;
  }

  const customHw = card.customHandwriting;
  const hasCustomHandwriting = Boolean(customHw?.imageDataUrl);
  const showTipBox =
    !card.hideTipBox &&
    (!hasCustomHandwriting || (!customHw?.hideTipBox && displayTipText.trim().length > 0));
  const qrLink =
    showVideoQr && !hasCustomHandwriting && PILOT_QR_CARD_IDS.has(card.id)
      ? getVideoLinkForCard(card.id)
      : null;
  const hasVideoButton = !qrLink && !hasCustomHandwriting && Boolean(onVideoButtonClick);
  const hasQrSlot = Boolean(qrLink);

  const resolvedOuterBg = isLightPrint ? '#FFFFFF' : palette.outerBg;
  const resolvedOuterPattern = isLightPrint ? 'none' : palette.outerPattern;
  const resolvedOuterBorder = isBw
    ? '#475569'
    : isInkSaver
    ? palette.inkSaverOuterBorder
    : isBoss || isVacation
    ? palette.border
    : '#334155';
  const resolvedPanelBorder = isBw
    ? '#334155'
    : isInkSaver
    ? palette.inkSaverAccent
    : isBoss || isVacation
    ? palette.panelBorder
    : '#334155';
  const resolvedHeaderBg = isLightPrint ? '#FFFFFF' : palette.headerBg;
  const resolvedHeaderText = isBw
    ? '#0F172A'
    : isInkSaver
    ? palette.inkSaverAccent
    : palette.headerText;
  const resolvedBadgeBg = isBw
    ? '#F1F5F9'
    : isInkSaver
    ? '#FFFFFF'
    : palette.badgeBg;
  const resolvedBadgeText = isBw
    ? '#0F172A'
    : isInkSaver
    ? palette.inkSaverAccent
    : palette.badgeText;
  const resolvedBadgeBorder = isBw
    ? '#334155'
    : isInkSaver
    ? palette.inkSaverAccent
    : isBoss
    ? '#FACC15'
    : isVacation
    ? '#0B1F3A'
    : '#141B29';
  const resolvedStatusBg = isLightPrint ? '#FFFFFF' : palette.statusBarBg;
  const resolvedCodeText = isBw
    ? '#334155'
    : isInkSaver
    ? palette.inkSaverAccent
    : palette.statusCodeText;
  const resolvedMemeText = isBw
    ? '#0F172A'
    : isInkSaver
    ? palette.statusMemeText
    : palette.statusMemeText;
  const resolvedRarityText = isBw
    ? '#0F172A'
    : isInkSaver
    ? palette.inkSaverAccent
    : palette.statusRarityText;
  const resolvedTipTagBg = isLightPrint ? '#FFFFFF' : palette.tipTagBg;
  const resolvedTipTagText = isBw
    ? '#0F172A'
    : isInkSaver
    ? palette.inkSaverAccent
    : palette.tipTagText;
  const resolvedTipTagBorder = isBw
    ? '#334155'
    : isInkSaver
    ? palette.inkSaverAccent
    : '#141B29';
  const resolvedTipBoxBg = isLightPrint ? '#FFFFFF' : palette.tipBoxBg;

  const resolvedTipTagLabel = useEasyTip ? (card.easyTipLabel ?? '쉬운말') : palette.tipTagLabel;

  return (
    <div
      style={containerStyle}
      className={`relative overflow-hidden select-none shrink-0 bg-white ${
        isBw ? 'grayscale contrast-105' : ''
      }`}
    >
      <div
        style={{
          width: `${VIRTUAL_W}px`,
          height: `${VIRTUAL_H}px`,
          transform: `scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'top left',
          backgroundColor: resolvedOuterBg,
          borderColor: resolvedOuterBorder,
          backgroundImage: resolvedOuterPattern,
          backgroundSize: palette.outerPatternSize,
        }}
        className={`relative flex flex-col gap-[5px] p-[8px] ${
          isLightPrint ? 'border-[1.5px]' : 'border-[2px]'
        } ${showCornerGuide ? 'rounded-[12px]' : 'rounded-[3px]'} box-border`}
      >
        {/* 0. 상단 TCG 스탯 바: 좌측 코드 / 중앙 한줄 상태 / 우측 등급 */}
        <div
          style={{
            backgroundColor: resolvedStatusBg,
            borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
          }}
          className="flex items-center justify-between px-[6px] h-[18px] border-[1.2px] rounded-[2px] shrink-0 leading-none"
        >
          <span
            style={{ color: resolvedCodeText }}
            className="font-mono-num font-bold text-[8.8px] tracking-tight"
          >
            {card.cardCode}
          </span>
          {card.memeStat && (
            <span
              style={{ color: resolvedMemeText }}
              className="font-game text-[9.8px] tracking-tight truncate px-1"
            >
              [{card.memeStat}]
            </span>
          )}
          <span
            style={{ color: resolvedRarityText }}
            className="font-mono-num font-bold text-[8.8px] tracking-tight"
          >
            {card.rarityLabel}
          </span>
        </div>

        {/* 1 & 2. 각진 코믹 제목 바 + 기울어진 역할 스탬프 */}
        <div
          style={{
            backgroundColor: resolvedHeaderBg,
            borderColor: resolvedPanelBorder,
            boxShadow: 'none',
          }}
          className="h-[42px] w-full rounded-[2px] border-[1.6px] px-[6px] flex items-center gap-[6px] shrink-0 overflow-hidden"
        >
          <span
            style={{
              backgroundColor: resolvedBadgeBg,
              color: resolvedBadgeText,
              borderColor: resolvedBadgeBorder,
            }}
            className={`font-game ${badgeSizeClass} rounded-[2px] ${
              isLightPrint ? 'border-[1.4px]' : 'border-[1.6px]'
            } leading-none shrink-0 whitespace-nowrap -skew-x-10`}
          >
            <span className="inline-block skew-x-10">{card.badgeLabel}</span>
          </span>
          <h2
            style={{
              color: resolvedHeaderText,
              textShadow: isLightPrint
                ? 'none'
                : isBoss
                ? '1.5px 1.5px 0px #000000'
                : '1.5px 1.5px 0px rgba(20,27,41,0.55)',
            }}
            className={`font-game flex-1 min-w-0 ${titleSizeClass} tracking-tight break-keep line-clamp-2`}
          >
            <RichFractionText
              text={card.title}
              small={plainTitleLen >= 16}
              onDarkHeader={!isLightPrint}
            />
          </h2>
        </div>

        {/* 3. 메인 만화 컷 (각진 코믹 패널) */}
        <div
          style={{
            borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
            boxShadow: 'none',
          }}
          className="relative flex-1 w-full rounded-[2px] border-[1.6px] bg-white overflow-hidden flex items-center justify-center"
        >
          {hasCustomHandwriting && customHw ? (
            <div className="w-full h-full flex items-center justify-center p-2.5 overflow-hidden bg-white">
              <img
                src={customHw.imageDataUrl}
                alt={`${card.title} 손필기 이미지`}
                style={{
                  transform: `translate(${customHw.offsetX}px, ${customHw.offsetY}px) scale(${customHw.scale}) rotate(${customHw.rotation}deg)`,
                }}
                className="max-w-full max-h-full object-contain mix-blend-multiply"
              />
            </div>
          ) : (
            <JollamanComicScene
              sceneType={card.sceneType}
              denominator={card.denominator}
              numerator={card.numerator}
              whole={card.whole}
              inkMode={inkMode}
            />
          )}
          {!showTipBox && (
            <span
              style={{ color: '#94A3B8' }}
              className="absolute bottom-[2.5px] right-[6px] font-mono-num text-[7px] font-normal leading-none tracking-tight pointer-events-none select-none"
            >
              J-man수학 | haebol.com
            </span>
          )}
        </div>

        {/* 4. 하단 만화 코멘트 창 */}
        {showTipBox && (
          <div
            style={{
              backgroundColor: resolvedTipBoxBg,
              borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
              boxShadow: 'none',
            }}
            className={`relative h-[86px] w-full rounded-[2px] border-[1.6px] ${
              hasQrSlot
                ? 'px-[7px] py-[4px] flex items-center justify-between gap-[6px]'
                : hasVideoButton
                ? 'px-[7px] pt-[5px] pb-[22px] flex items-center'
                : 'px-[9px] pt-[5px] pb-[12px] flex items-center'
            } shrink-0 overflow-hidden`}
          >
            <div className={`flex-1 min-w-0 flex items-start ${hasQrSlot || hasVideoButton ? 'gap-[5px]' : 'gap-[7px]'}`}>
              <span
                style={{
                  backgroundColor: resolvedTipTagBg,
                  color: resolvedTipTagText,
                  borderColor: resolvedTipTagBorder,
                }}
                className="font-game text-[9.8px] px-[6px] py-[2.5px] rounded-[2px] border-[1.5px] -skew-x-10 shrink-0 mt-[2px] leading-none tracking-wide"
              >
                <span className="inline-block skew-x-10">{resolvedTipTagLabel}</span>
              </span>
              <p
                style={{ color: palette.tipBoxText }}
                className={`flex-1 min-w-0 font-body font-bold ${
                  hasQrSlot
                    ? plainTipLen >= 52
                      ? 'text-[9.4px] leading-[1.36]'
                      : plainTipLen >= 34
                      ? 'text-[10.1px] leading-[1.38]'
                      : 'text-[10.6px] leading-[1.42]'
                    : hasVideoButton
                    ? plainTipLen >= 56
                      ? 'text-[9.4px] leading-[1.36]'
                      : plainTipLen >= 34
                      ? 'text-[10.2px] leading-[1.4]'
                      : 'text-[10.8px] leading-[1.44]'
                    : plainTipLen >= 60
                    ? 'text-[9.6px] leading-[1.36]'
                    : plainTipLen >= 42
                    ? 'text-[10.3px] leading-[1.4]'
                    : 'text-[10.8px] leading-[1.46]'
                } break-keep whitespace-pre-line`}
              >
                <RichFractionText
                  text={displayTipText}
                  small
                  highlightStyle={useEasyTip && resolvedTipTagLabel !== '교과서' ? 'easy' : 'textbook'}
                />
              </p>
            </div>

            {qrLink ? (
              (() => {
                const qrUrl = buildCardVideoQrUrl(card.id);
                const qrData = buildQrVectorData(qrUrl, 0);
                const qrContent = (
                  <>
                    <svg
                      width={40}
                      height={40}
                      viewBox={`0 0 ${qrData.viewBoxSize} ${qrData.viewBoxSize}`}
                      shapeRendering="crispEdges"
                      aria-hidden="true"
                    >
                      <rect
                        x={0}
                        y={0}
                        width={qrData.viewBoxSize}
                        height={qrData.viewBoxSize}
                        fill="#FFFFFF"
                      />
                      <path d={qrData.path} fill="#000000" />
                    </svg>
                    <span className="font-game text-[6px] leading-none text-[#141B29] pt-[1px] tracking-tight whitespace-nowrap">
                      ▶ 영상 QR
                    </span>
                  </>
                );

                if (onVideoQrClick) {
                  return (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onVideoQrClick(card.id, qrUrl);
                      }}
                      title="클릭하여 스마트폰 QR 영상 페이지 열기"
                      aria-label="영상 QR 페이지 열기"
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#141B29',
                      }}
                      className="self-end shrink-0 border-[1px] rounded-[2px] p-[2px] flex flex-col items-center pointer-events-auto cursor-pointer hover:ring-2 hover:ring-violet-500 transition-shadow"
                    >
                      {qrContent}
                    </button>
                  );
                }

                return (
                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#141B29',
                    }}
                    className="self-end shrink-0 border-[1px] rounded-[2px] p-[2px] flex flex-col items-center pointer-events-none"
                  >
                    {qrContent}
                  </div>
                );
              })()
            ) : hasVideoButton && onVideoButtonClick ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onVideoButtonClick();
                }}
                title="개념 영상 보기"
                aria-label="개념 영상 보기"
                style={{
                  boxShadow: '1.5px 1.5px 0px #141B29',
                }}
                className="absolute bottom-[4px] right-[6px] border-[1.5px] border-[#141B29] bg-[#FCD34D] hover:bg-[#FBBF24] text-[#141B29] rounded-[2px] px-[7px] py-[4px] inline-flex items-center gap-[3px] font-game text-[9.8px] leading-none cursor-pointer pointer-events-auto transition-colors whitespace-nowrap"
              >
                <span className="text-[8.2px]" aria-hidden="true">▶</span>
                <span>영상</span>
              </button>
            ) : (
              <span
                style={{ color: '#94A3B8' }}
                className="absolute bottom-[2.5px] right-[6px] font-mono-num text-[7px] font-normal leading-none tracking-tight pointer-events-none select-none"
              >
                J-man수학 | haebol.com
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

