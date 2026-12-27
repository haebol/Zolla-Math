import React, { useCallback, useEffect, useRef, useState } from 'react';

type RecordStageState = 'idle' | 'waiting' | 'starting' | 'playing';

interface CleanRecordStageProps {
  /** 무버튼 녹화 모드 활성화 여부 */
  active: boolean;
  /** 9:16 쇼츠 심플 화이트 여부 */
  isSimpleWhiteShorts?: boolean;
  /** 현재 카드 정보 */
  cardTitle: string;
  cardIndex: number;
  totalCards: number;
  hasPrev?: boolean;
  hasNext?: boolean;
  /** 종료 시 호출 (active -> false) */
  onClose: () => void;
  /** 현재 카드를 0초부터 다시 재생 (리셋 + 재생) */
  onReplay: () => void;
  /** 현재 카드 재생 즉시 정지 */
  onStop: () => void;
  onPrevCard?: () => void;
  onNextCard?: () => void;
  /** 애니메이션 완료 후 마지막 장면 유지 시간(초) 안내용 */
  holdEndSec?: number;
  /** 실제 9:16 / 16:9 영상 카드 무대 */
  children: React.ReactNode;
}

export const CleanRecordStage: React.FC<CleanRecordStageProps> = ({
  active,
  isSimpleWhiteShorts = true,
  cardTitle,
  cardIndex,
  totalCards,
  hasPrev = false,
  hasNext = false,
  onClose,
  onReplay,
  onStop,
  onPrevCard,
  onNextCard,
  holdEndSec = 1.0,
  children,
}) => {
  const [stageState, setStageState] = useState<RecordStageState>('idle');
  const [tapOverlayVisible, setTapOverlayVisible] = useState(false);

  const startTimerRef = useRef<number | null>(null);
  const hideOverlayTimerRef = useRef<number | null>(null);

  const clearStartTimer = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
  }, []);

  const clearHideTimer = useCallback(() => {
    if (hideOverlayTimerRef.current !== null) {
      window.clearTimeout(hideOverlayTimerRef.current);
      hideOverlayTimerRef.current = null;
    }
  }, []);

  // 무버튼 모드 진입 시 무조건 대기 상태(waiting)로 초기화
  useEffect(() => {
    clearStartTimer();
    clearHideTimer();
    setTapOverlayVisible(false);

    if (!active) {
      setStageState('idle');
      return;
    }

    onStop();
    setStageState('waiting');
  }, [active, cardIndex, clearStartTimer, clearHideTimer, onStop]);

  useEffect(() => {
    return () => {
      clearStartTimer();
      clearHideTimer();
    };
  }, [clearStartTimer, clearHideTimer]);

  // 0.35초 딜레이 후 0초부터 재생 시작 (녹화 앱 시작 여유 확보)
  const beginTake = useCallback(() => {
    clearStartTimer();
    clearHideTimer();
    setTapOverlayVisible(false);
    setStageState('starting');

    startTimerRef.current = window.setTimeout(() => {
      startTimerRef.current = null;
      setStageState('playing');
      onReplay();
    }, 350);
  }, [clearStartTimer, clearHideTimer, onReplay]);

  // 화면 탭 핸들러: 대기 중엔 즉시 시작, 재생 중엔 3.5초간만 컨트롤 노출
  const handleStageTap = () => {
    if (!active) return;
    if (stageState === 'waiting') {
      beginTake();
      return;
    }
    if (stageState === 'starting') return;

    clearHideTimer();
    setTapOverlayVisible((prev) => {
      const next = !prev;
      if (next) {
        hideOverlayTimerRef.current = window.setTimeout(() => {
          setTapOverlayVisible(false);
          hideOverlayTimerRef.current = null;
        }, 3500);
      }
      return next;
    });
  };

  if (!active) return <>{children}</>;

  return (
    <div
      onClick={handleStageTap}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center p-0 cursor-pointer select-none overflow-hidden ${
        isSimpleWhiteShorts ? 'bg-white' : 'bg-slate-950'
      }`}
    >
      {/* 실제 영상 카드 무대 */}
      {children}

      {/* 1) 대기 오버레이 (OS 화면 녹화 켠 뒤 탭하면 즉시 사라짐) */}
      {stageState === 'waiting' && (
        <div
          className="fixed inset-0 z-[95] bg-slate-950/65 flex flex-col items-center justify-center px-5 text-center"
          aria-live="polite"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              clearStartTimer();
              clearHideTimer();
              onStop();
              onClose();
            }}
            className="fixed top-4 right-4 px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer shadow-lg"
          >
            나가기
          </button>

          <div className="max-w-[320px] bg-slate-900 border-2 border-amber-400 px-5 py-4 text-white shadow-2xl flex flex-col items-center gap-2">
            <span className="px-2.5 py-0.5 bg-red-600 text-amber-200 text-[11px] font-black">
              전체화면 녹화 대기 ({cardIndex + 1}/{totalCards})
            </span>
            <p className="text-xs font-bold text-amber-300">{cardTitle}</p>
            <p className="text-sm font-black leading-snug">
              화면 녹화를 켠 뒤
              <br />
              화면을 1번 탭하면 시작합니다
            </p>
            <p className="text-[11px] font-bold text-slate-300">
              카드 1회 재생 → 엔딩 {holdEndSec.toFixed(1)}s 정지
            </p>
            <span className="mt-1 inline-block px-3 py-1 bg-amber-400 text-slate-900 text-xs font-black">
              화면 아무 곳이나 탭해서 시작
            </span>
          </div>
        </div>
      )}

      {/* 2) 재생 중 기본 무버튼: 탭했을 때만 3.5초간 컨트롤 표시 */}
      {stageState === 'playing' && tapOverlayVisible && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed top-4 right-4 z-[95] flex items-center gap-1.5 bg-slate-900/95 border border-slate-700 p-1.5 shadow-2xl"
        >
          <button
            type="button"
            onClick={beginTake}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            재촬영
          </button>
          <button
            type="button"
            onClick={() => {
              clearHideTimer();
              setTapOverlayVisible(false);
              onStop();
              setStageState('waiting');
            }}
            className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            대기
          </button>
          {hasPrev && onPrevCard && (
            <button
              type="button"
              onClick={onPrevCard}
              className="px-2.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              이전
            </button>
          )}
          {hasNext && onNextCard && (
            <button
              type="button"
              onClick={onNextCard}
              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              다음 카드
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearHideTimer();
              setTapOverlayVisible(false);
              onStop();
              onClose();
            }}
            className="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            종료
          </button>
        </div>
      )}
    </div>
  );
};
