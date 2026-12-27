import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, X, Check } from 'lucide-react';
import { UnitId } from '../types/card';
import { CardVideoLink, getVideoLinksForUnit } from '../data/videoCardLinks';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { MulLessonShortsPlayer } from './MulLessonShortsPlayer';
import { MulBibleJollamanStudio } from './MulBibleJollamanStudio';
import { DivBibleJollamanStudio } from './DivBibleJollamanStudio';
import { CleanRecordStage } from './CleanRecordStage';
import { LanguageSelector } from './LanguageSelector';
import { UiLang } from '../utils/i18n';

type AspectMode = '9:16' | '16:9';

interface UploadCopyPack {
  stageTopic: string;
  stageQuestion: string;
  stageQuestionKo: string;
  title: string;
  titleKo: string;
  description: string;
  descriptionKo: string;
  pinnedComment: string;
  pinnedCommentKo: string;
}

const UPLOAD_COPY_BY_CARD_ID: Record<string, UploadCopyPack> = {
  'muldiv4-02': {
    stageTopic: '143 × 20 = ?',
    stageQuestion: 'Drop the 0 First!',
    stageQuestionKo: '세 자리 × 몇십 0 채우기',
    title: '143 × 20 Zero Shortcut in 10 Seconds #MathShorts',
    titleKo: '143 × 20 세 자리×몇십 0 채우기 꿀팁 | 초4-1 #MathShorts',
    description:
      'Stop multiplying by zero! Drop the 0 in the ones place first, then just do 143 × 2.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #Multiplication #MentalMath #4thGradeMath #MathTricks',
    descriptionKo:
      '20의 0을 일의 자리에 먼저 깔고 143 × 2 = 286을 한 칸 왼쪽에 채워 2860 완성!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #곱셈 #MathShorts #세로셈',
    pinnedComment:
      'Try 231 × 30 in your head right now — comment your answer!\nFree printable cards & practice sheets: https://haebol.com',
    pinnedCommentKo:
      '무료 개념카드·1/2 학습지 PDF는 haebol.com에서 바로 출력할 수 있어요!\n143×20처럼 끝에 0이 있는 곱셈은 0부터 먼저 깔아 주세요.',
  },
  'muldiv4-06': {
    stageTopic: '250 × 40 = 1,000?',
    stageQuestion: 'Wait — Count the Zeros!',
    stageQuestionKo: '1000 아님! 0 개수 함정 주의',
    title: '250 × 40 Is NOT 1,000! Count Every Zero #MathShorts',
    titleKo: '250 × 40 끝 0 개수 함정 (1000 아님!) | 초4-1 #MathShorts',
    description:
      '90% of students stop at two zeros! Since 25 × 4 already makes 100, you get 4 zeros total.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #MathTrap #Multiplication #MentalMath #4thGradeMath',
    descriptionKo:
      '25 × 4 = 100에서 0이 두 개 더 생겨서 정답은 10000!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #0함정 #MathShorts #곱셈',
    pinnedComment:
      'Be honest — did you think 1,000 at first? Drop a comment!\nFree printable cards & worksheets: https://haebol.com',
    pinnedCommentKo:
      '1000으로 착각하기 쉬운 시험 단골 함정이에요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-03': {
    stageTopic: '213 × 23 = ?',
    stageQuestion: "Don't Forget the Placeholder 0!",
    stageQuestionKo: '2층 첫 칸 0 벽돌 꼭 깔기!',
    title: '3-Digit × 2-Digit: Why You Need That Zero! #MathShorts',
    titleKo: '213 × 23 세 자리×두 자리 세로셈 기본 | 초4-1 #MathShorts',
    description:
      'Always put a placeholder 0 on the second row before multiplying by the tens digit — watch 213 × 23 line up cleanly.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongMultiplication #4thGradeMath #ElementaryMath #MathTips',
    descriptionKo:
      '1층 639 + 2층 4260(0 벽돌!) = 4899! 올림 없이 자리 맞추는 기본 원리예요.\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #세로셈 #MathShorts #곱셈',
    pinnedComment:
      'The placeholder 0 saves so many points on tests! Try 312 × 21 below.\nFree printable cards & worksheets: https://haebol.com',
    pinnedCommentKo:
      '2층 첫 칸에 0 벽돌만 꼭 깔면 자리 실수가 사라져요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-04': {
    stageTopic: '248 × 37 = ?',
    stageQuestion: 'Cross Out Old Carries!',
    stageQuestionKo: '1층·2층 연속 받아올림 정리법',
    title: 'Stop Mixing Up Carries in 248 × 37 #MathShorts',
    titleKo: '248 × 37 연속 받아올림 안 헷갈리는 법 | 초4-1 #MathShorts',
    description:
      'The #1 mistake in multi-digit multiplication is reusing old carried digits. Cross out row 1 carries before starting row 2!\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongMultiplication #MathTips #4thGradeMath #StudyTips',
    descriptionKo:
      '1층 올림(5·3)과 2층 올림(2·1)을 구분해 계산하면 9176!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #받아올림 #MathShorts #곱셈',
    pinnedComment:
      'Always cross out row 1 carries so your brain stays clean!\nFree printable cards & practice sheets: https://haebol.com',
    pinnedCommentKo:
      '2층 시작 전에 1층 올림수를 빗금으로 지워 보세요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-05': {
    stageTopic: '304 × 26 = ?',
    stageQuestion: "Don't Erase the Carry on 0!",
    stageQuestionKo: '가운데 0에서도 올림 2 살리기',
    title: 'The Middle-Zero Carry Trap (304 × 26) #MathShorts',
    titleKo: '304 × 26 가운데 0 올림 함정 탈출 | 초4-1 #MathShorts',
    description:
      'Even when 0 × 6 = 0, the carried 2 stays alive! Watch why skipping this digit ruins the whole answer.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #MathTrap #Multiplication #4thGradeMath #CommonMistake',
    descriptionKo:
      '0 × 6 = 0이어도 올라온 2는 살아남아요! 1824 + 6080 = 7904.\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #가운데0 #MathShorts #곱셈',
    pinnedComment:
      'Zero × anything is zero — EXCEPT the carry waiting on top!\nFree printable cards & practice sheets: https://haebol.com',
    pinnedCommentKo:
      '가운데 0을 만나도 받아올림 숫자는 꼭 살려야 해요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-09': {
    stageTopic: '53 ÷ 12 = ?',
    stageQuestion: 'Too Big? Step Down by 1!',
    stageQuestionKo: '12→10 어림 후 몫 줄이기',
    title: 'Easy Long Division Trick: Round & Adjust (53 ÷ 12) #MathShorts',
    titleKo: '53 ÷ 12 어림하기 · 큰 몫 줄이기 | 초4-1 #MathShorts',
    description:
      'Round 12 down to 10 to estimate fast. If the product is too big (60 > 53), just drop your guess by 1!\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongDivision #MathTricks #4thGradeMath #MentalMath',
    descriptionKo:
      '12를 10쯤으로 어림해 5를 넣었는데 60 > 53이면 몫을 4로 줄여요!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #나눗셈 #MathShorts #어림하기',
    pinnedComment:
      "Guess, check, adjust by 1 — long division doesn't have to be scary!\nFree printable cards & worksheets: https://haebol.com",
    pinnedCommentKo:
      '곱한 수가 53보다 크면 몫을 1만 줄여 보세요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-07': {
    stageTopic: '461 ÷ 90 = ?',
    stageQuestion: 'Where Does the 5 Go?',
    stageQuestionKo: '몫 5는 백? 십? 일의 자리?',
    title: 'Where Does the Quotient Go? (461 ÷ 90) #MathShorts',
    titleKo: '461 ÷ 90 세 자리÷몇십 몫 자리 찾기 | 초4-1 #MathShorts',
    description:
      "90 doesn't fit into 4 or 46 — so the 5 MUST go right above the ones digit! One place off breaks the answer.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongDivision #PlaceValue #4thGradeMath #MathTips",
    descriptionKo:
      '46 안에 90이 안 들어가니 몫 5는 일의 자리! 461 − 450 = 나머지 11.\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #나눗셈 #MathShorts #몫자리',
    pinnedComment:
      'Does 90 fit in 46? Nope — slide over to the ones place!\nFree printable cards & practice sheets: https://haebol.com',
    pinnedCommentKo:
      '46 안에 90이 안 들어가니 몫 5는 꼭 일의 자리에 써요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-10': {
    stageTopic: '259 ÷ 32 = ?',
    stageQuestion: 'Cover the Ones Digits!',
    stageQuestionKo: '일의 자리 가리고 25÷3 어림!',
    title: 'Fast Division Hack: Cover the Ones Digit (259 ÷ 32) #MathShorts',
    titleKo: '259 ÷ 32 일의 자리 가리기 어림 팁 | 초4-1 #MathShorts',
    description:
      '2-digit divisor stressing you out? Cover the last digits and just think 25 ÷ 3 to nail the quotient instantly!\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongDivision #MathHack #4thGradeMath #ElementaryMath',
    descriptionKo:
      '25 < 32이므로 몫 8은 일의 자리에! 259 − 256 = 나머지 3.\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #나눗셈 #MathShorts #세로셈',
    pinnedComment:
      'Cover the ones digits first — it turns hard division into times tables!\nFree printable cards & worksheets: https://haebol.com',
    pinnedCommentKo:
      '일의 자리를 가리고 25÷3으로 어림하면 훨씬 빨라요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-12': {
    stageTopic: '600 ÷ 25 = ?',
    stageQuestion: 'Split It: 60 ÷ 25 First!',
    stageQuestionKo: '60÷25부터! 몫 두 자리 나눗셈',
    title: 'Why the First Digit Goes in the Tens Place (600 ÷ 25) #MathShorts',
    titleKo: '600 ÷ 25 몫 두 자리 나눗셈 자리 잡기 | 초4-1 #MathShorts',
    description:
      '25 fits into 60 twice, so write 2 above the 0 in 60 — then bring down the last 0 and finish with 100 ÷ 25 = 4!\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #LongDivision #MentalMath #4thGradeMath #MathTips',
    descriptionKo:
      '먼저 60 ÷ 25의 몫 2를 십의 자리에 쓰고, 100 ÷ 25 = 4로 24 완성!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #몫두자리 #MathShorts #나눗셈',
    pinnedComment:
      'Notice 4 quarters = 100? Drop your favorite way to solve 600 ÷ 25!\nFree printable cards & worksheets: https://haebol.com',
    pinnedCommentKo:
      '60÷25의 몫 2는 꼭 십의 자리에 써 주세요!\n무료 개념카드·학습지 PDF: haebol.com',
  },
  'muldiv4-13': {
    stageTopic: '728 ÷ 36 = 2 R8?',
    stageQuestion: 'NOT 2 R8! Fill the Empty Spot',
    stageQuestionKo: '2···8 아님! 일의 자리 0 함정',
    title: "728 ÷ 36 Is NOT 2 R8! Don't Skip the Zero #MathShorts",
    titleKo: '728 ÷ 36 몫 일의 자리 0 함정 탈출 | 초4-1 #MathShorts',
    description:
      "After bringing down 8, 36 can't go in — you MUST write 0 in the ones place! That turns 2 R8 into the real answer: 20 R8.\nFree printable math cards & practice sheets: https://haebol.com\n\n#MathShorts #MathTrap #LongDivision #4thGradeMath #CommonMistake",
    descriptionKo:
      '8을 내렸는데 36으로 못 나눌 땐 일의 자리에 0을 꼭 써야 20…8!\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #0함정 #MathShorts #나눗셈',
    pinnedComment:
      '2 R8 vs 20 R8 — always check by multiplying back (36 × 20 + 8 = 728)!\nFree printable cards & worksheets: https://haebol.com',
    pinnedCommentKo:
      '몫이 2가 아니라 20! 빈 일의 자리에 0을 꼭 채우세요.\n무료 개념카드·학습지 PDF: haebol.com',
  },
};

function getUploadCopy(item: CardVideoLink): UploadCopyPack {
  const mapped = UPLOAD_COPY_BY_CARD_ID[item.cardId];
  if (mapped) return mapped;
  const shortExpr = item.title.split('(')[0].trim();
  return {
    stageTopic: shortExpr,
    stageQuestion: item.badgeText,
    stageQuestionKo: item.badgeText,
    title: `${shortExpr} Quick Visual Trick | ${item.badgeText} #MathShorts`,
    titleKo: `${shortExpr} ${item.badgeText} | 초4-1 #MathShorts`,
    description: `${item.bridgeNote}\nPrintable cards & worksheets: https://haebol.com\n\n#MathShorts #ElementaryMath #초4수학`,
    descriptionKo: `${item.bridgeNote}\n무료 개념카드·학습지 PDF: https://haebol.com\n\n#초4수학 #MathShorts`,
    pinnedComment:
      'Free printable concept cards & 1/2 worksheets are at haebol.com!\n무료 개념카드·학습지 PDF는 haebol.com에서 바로 출력할 수 있어요.',
    pinnedCommentKo:
      '무료 개념카드·학습지 PDF는 haebol.com에서 바로 출력할 수 있어요!\n도움이 되셨다면 좋아요·구독 부탁드려요.',
  };
}

/** Subtle haebolclass brand mark with our signature math J-man (loop hair + purple headband + purple sneakers) */
const HaebolBrandMark: React.FC = () => (
  <div className="inline-flex items-center gap-1 text-slate-400">
    <span className="font-mono-num text-[9.5px] sm:text-[10px] font-medium tracking-tight leading-none">
      haebolclass
    </span>
    <svg
      width="14"
      height="17"
      viewBox="-22 -24 44 84"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Purple headband fluttering tails */}
      <path d="M -13 -5 L -21 -9 M -13 -3 L -20 -1" stroke="#7C3AED" strokeWidth="3.2" strokeLinecap="round" />
      {/* Head */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#141B29" strokeWidth="3.4" />
      {/* Signature single loop hair */}
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke="#141B29" strokeWidth="3" strokeLinecap="round" />
      {/* Purple headband */}
      <rect x="-13" y="-6.5" width="26" height="4.8" rx="1" fill="#7C3AED" />
      {/* Eyes & smile */}
      <circle cx="-4.5" cy="0.5" r="2.2" fill="#141B29" />
      <circle cx="4.5" cy="0.5" r="2.2" fill="#141B29" />
      <path d="M -4 6 Q 0 9.5 4 6" fill="none" stroke="#141B29" strokeWidth="2.2" strokeLinecap="round" />
      {/* Body, arms, legs */}
      <line x1="0" y1="14" x2="0" y2="38" stroke="#141B29" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="0" y1="21" x2="-15" y2="27" stroke="#141B29" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="21" x2="15" y2="14" stroke="#141B29" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="38" x2="-9" y2="54" stroke="#141B29" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="54" stroke="#141B29" strokeWidth="3.8" strokeLinecap="round" />
      {/* Purple sneakers */}
      <ellipse cx="-10" cy="56" rx="6" ry="3.4" fill="#7C3AED" stroke="#141B29" strokeWidth="1.5" />
      <ellipse cx="10" cy="56" rx="6" ry="3.4" fill="#7C3AED" stroke="#141B29" strokeWidth="1.5" />
    </svg>
  </div>
);

interface VideoCardShortsStudioProps {
  unitId?: UnitId;
}

export const VideoCardShortsStudio: React.FC<VideoCardShortsStudioProps> = ({
  unitId = '4-1-3',
}) => {
  // Strictly load video cards for the specified unit only (default: 4-1-3)
  const items = useMemo<CardVideoLink[]>(() => getVideoLinksForUnit(unitId), [unitId]);

  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [aspectMode, setAspectMode] = useState<AspectMode>('9:16');
  const [studioLang, setStudioLang] = useState<UiLang>('en');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(false);
  const [replayToken, setReplayToken] = useState<number>(0);
  const [recordActive, setRecordActive] = useState<boolean>(false);
  const [showCopyModal, setShowCopyModal] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<'title' | 'desc' | 'pin' | null>(null);

  const safeIdx = Math.min(Math.max(0, selectedIdx), Math.max(0, items.length - 1));
  const activeItem = items[safeIdx];
  const copyPack = useMemo(
    () => (activeItem ? getUploadCopy(activeItem) : null),
    [activeItem]
  );
  const activeQuestion = copyPack
    ? studioLang === 'ko'
      ? copyPack.stageQuestionKo
      : copyPack.stageQuestion
    : '';
  const activeTitle = copyPack
    ? studioLang === 'ko'
      ? copyPack.titleKo
      : copyPack.title
    : '';
  const activeDescription = copyPack
    ? studioLang === 'ko'
      ? copyPack.descriptionKo
      : copyPack.description
    : '';
  const activePinnedComment = copyPack
    ? studioLang === 'ko'
      ? copyPack.pinnedCommentKo
      : copyPack.pinnedComment
    : '';

  // Escape exits copy modal or record mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (recordActive) {
        setRecordActive(false);
        setIsPlaying(true);
      } else if (showCopyModal) {
        setShowCopyModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [recordActive, showCopyModal]);

  // Sync optional arcade-marimba loop BGM with playback & mute state
  useEffect(() => {
    if (bgmEnabled && soundEnabled && isPlaying) {
      cartoonAudio.startBgm();
    } else {
      cartoonAudio.stopBgm();
    }
    return () => {
      cartoonAudio.stopBgm();
    };
  }, [bgmEnabled, soundEnabled, isPlaying]);

  const handleStopForRecord = useCallback(() => {
    setIsPlaying(false);
    setReplayToken((n) => n + 1);
  }, []);

  const handleReplayForRecord = useCallback(() => {
    if (soundEnabled) cartoonAudio.unlock();
    setReplayToken((n) => n + 1);
    setIsPlaying(true);
  }, [soundEnabled]);

  const handleCloseRecord = useCallback(() => {
    setRecordActive(false);
    setIsPlaying(true);
  }, []);

  const handleSelectIndex = (nextIdx: number) => {
    if (items.length === 0) return;
    const wrapped = (nextIdx + items.length) % items.length;
    setSelectedIdx(wrapped);
    setReplayToken((n) => n + 1);
    setIsPlaying(true);
  };

  const handlePrevRecordCard = useCallback(() => {
    if (items.length === 0) return;
    setSelectedIdx((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleNextRecordCard = useCallback(() => {
    if (items.length === 0) return;
    setSelectedIdx((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handleCopy = async (key: 'title' | 'desc' | 'pin', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1600);
  };

  const renderVideoStageContent = () => {
    if (!activeItem) return null;
    const { target } = activeItem;
    const noop = () => {};

    const isGlobalEn = studioLang !== 'ko';

    if (target.kind === 'mul_lesson') {
      return (
        <MulLessonShortsPlayer
          lessonId={target.lessonId}
          onClose={noop}
          bareStage
          externalPlaying={isPlaying}
          externalSoundEnabled={soundEnabled}
          holdAtEnd
          replayToken={replayToken}
          globalEnglish={isGlobalEn}
        />
      );
    }
    if (target.kind === 'mul_bible') {
      return (
        <MulBibleJollamanStudio
          initialNumA={target.numA}
          initialNumB={target.numB}
          lockedLessonTitle={target.lockedTitle}
          playbackSpeed={target.playbackSpeed}
          normalSpeedOnCarryBonk={target.normalSpeedOnCarryBonk}
          skipFloor2ShiftTrap={target.skipFloor2ShiftTrap}
          onClose={noop}
          bareStage
          externalPlaying={isPlaying}
          externalSoundEnabled={soundEnabled}
          holdAtEnd
          replayToken={replayToken}
          globalEnglish={isGlobalEn}
        />
      );
    }
    if (target.kind === 'div_bible') {
      return (
        <DivBibleJollamanStudio
          initialDividend={target.dividend}
          initialDivisor={target.divisor}
          lockedLessonTitle={target.lockedTitle}
          suppressUnderQTrap={target.suppressUnderQTrap}
          conceptMode={target.conceptMode}
          idleAtOnes={target.idleAtOnes}
          carryFirstQuotient={target.carryFirstQuotient}
          pinpointVariant={target.pinpointVariant}
          trapMode={target.trapMode}
          onClose={noop}
          bareStage
          externalPlaying={isPlaying}
          externalSoundEnabled={soundEnabled}
          holdAtEnd
          replayToken={replayToken}
          globalEnglish={isGlobalEn}
        />
      );
    }
    return null;
  };

  // Strict mathematically locked 9:16 / 16:9 white frame matching J-man Hangul Shorts layout
  const renderFramedStage = (fullscreen: boolean) => {
    if (!activeItem || !copyPack) return null;

    if (aspectMode === '9:16') {
      // Exact 9:16 container with 89%-wide 3:4 center card (~66.75% height)
      // Top header: ~13.2% | Center 3:4 card: ~66.8% | Bottom safe zone: ~20.0% (1/5)
      const frameStyle: React.CSSProperties = fullscreen
        ? {
            width: 'min(100vw, calc(100dvh * 9 / 16))',
            height: 'min(100dvh, calc(100vw * 16 / 9))',
          }
        : {
            width: 'min(380px, calc((100vw - 24px)), calc((100dvh - 180px) * 9 / 16))',
            aspectRatio: '9 / 16',
          };

      return (
        <div
          style={frameStyle}
          className={`bg-white flex flex-col items-center select-none overflow-hidden ${
            fullscreen ? '' : 'border-2 border-slate-900 shadow-[4px_4px_0px_#141B29]'
          }`}
        >
          {/* Top zone (~13.2%): series tag + signature purple pill + high-contrast hook */}
          <div className="w-full h-[13.2%] shrink-0 px-3 flex flex-col items-center justify-center gap-1 bg-white overflow-hidden">
            <span className="font-mono-num text-[9.5px] font-extrabold tracking-widest uppercase text-violet-700 leading-none">
              {studioLang === 'ko' ? `초4-1 꿀팁 #${safeIdx + 1}` : `MATH TRICK #${safeIdx + 1}`}
            </span>
            <div className="px-4 py-1 rounded-xl bg-[#7C3AED] text-white font-game text-[clamp(14px,2.2dvh,20px)] leading-none tracking-tight whitespace-nowrap max-w-full truncate">
              {copyPack.stageTopic}
            </div>
            <span className="text-[clamp(11px,1.45dvh,13.5px)] font-extrabold text-slate-800 leading-none whitespace-nowrap max-w-full truncate">
              {activeQuestion}
            </span>
          </div>

          {/* Center 3:4 video card — 89% width (~66.8% of 9:16 height), zero vertical crop or bottom edge leak */}
          <div className="w-[89%] aspect-[3/4] shrink-0 overflow-hidden bg-[#0F172A] border-2 border-slate-900">
            {renderVideoStageContent()}
          </div>

          {/* Bottom safe zone (~20.0% = 1/5): haebolclass mark tucked right beneath the card */}
          <div className="w-full flex-1 min-h-0 bg-white flex items-start justify-center pt-2 overflow-hidden">
            <HaebolBrandMark />
          </div>
        </div>
      );
    }

    // 16:9 Main video frame
    const wideStyle: React.CSSProperties = fullscreen
      ? {
          width: 'min(100vw, calc(100dvh * 16 / 9))',
          height: 'min(100dvh, calc(100vw * 9 / 16))',
        }
      : {
          width: 'min(880px, calc(100vw - 24px))',
          aspectRatio: '16 / 9',
        };

    return (
      <div
        style={wideStyle}
        className={`bg-white flex flex-col select-none overflow-hidden ${
          fullscreen ? '' : 'border-2 border-slate-900 shadow-[4px_4px_0px_#141B29]'
        }`}
      >
        {/* Top bar */}
        <div className="w-full h-[12%] shrink-0 px-4 flex items-center justify-between border-b-2 border-slate-900 bg-white">
          <span className="font-mono-num text-[10px] font-extrabold tracking-widest uppercase text-violet-700 whitespace-nowrap">
            {studioLang === 'ko' ? `초4-1 꿀팁 #${safeIdx + 1}` : `MATH TRICK #${safeIdx + 1}`}
          </span>
          <div className="px-4 py-1 rounded-xl bg-[#7C3AED] text-white font-game text-[clamp(14px,2.2dvh,20px)] leading-none whitespace-nowrap">
            {copyPack.stageTopic}
          </div>
          <span className="text-xs font-extrabold text-slate-800 hidden sm:inline whitespace-nowrap">
            {activeQuestion}
          </span>
        </div>

        {/* Center 3:4 video card locked by height */}
        <div className="w-full h-[78%] shrink-0 flex items-center justify-center bg-white py-1">
          <div className="h-full aspect-[3/4] max-w-full overflow-hidden bg-[#0F172A] border-2 border-slate-900">
            {renderVideoStageContent()}
          </div>
        </div>

        {/* Bottom brand */}
        <div className="w-full h-[10%] shrink-0 px-4 border-t-2 border-slate-900 bg-white flex items-center justify-center">
          <HaebolBrandMark />
        </div>
      </div>
    );
  };

  if (!activeItem || !copyPack) {
    return (
      <div className="max-w-2xl mx-auto p-6 text-center text-sm font-body text-slate-600">
        {unitId} 단원에 등록된 영상 카드가 없습니다.
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Crisp 2-row sharp-bordered toolbar styled after J-man Hangul Shorts (math tab colors kept) */}
      <div className="w-full max-w-[960px] bg-white border-2 border-slate-900 p-2 sm:p-2.5 flex flex-col gap-2">
        {/* Row 1 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) cartoonAudio.unlock();
                setIsPlaying(true);
              }}
              className={`h-8 px-3 border-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                isPlaying
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-900 border-slate-900 hover:bg-slate-100'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>재생</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              className={`h-8 px-3 border-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                !isPlaying
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-900 border-slate-900 hover:bg-slate-100'
              }`}
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>일시정지</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  cartoonAudio.unlock();
                  cartoonAudio.playSfx('pop');
                }
              }}
              className={`h-8 px-3 border-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                soundEnabled
                  ? 'bg-violet-600 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-900 hover:bg-slate-100'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>음성</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !bgmEnabled;
                setBgmEnabled(next);
                if (next) {
                  cartoonAudio.unlock();
                  if (!soundEnabled) setSoundEnabled(true);
                }
              }}
              className={`h-8 px-2.5 border-2 text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${
                bgmEnabled && soundEnabled
                  ? 'bg-amber-400 text-slate-900 border-slate-900'
                  : 'bg-white text-slate-700 border-slate-900 hover:bg-slate-100'
              }`}
              title="배경음악 켜기/끄기"
            >
              <Music className="w-3.5 h-3.5" />
              <span>BGM</span>
            </button>

            <LanguageSelector
              lang={studioLang}
              onChangeLang={setStudioLang}
              ariaLabel="영상 카드 쇼츠 언어 선택"
            />

            <div className="hidden md:inline-flex items-center px-2 h-8 text-xs font-bold text-slate-700 whitespace-nowrap">
              <span className="text-rose-600 font-mono-num">{aspectMode}</span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span>{items.length}개</span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="font-mono-num">{copyPack.stageTopic}</span>
              <span className="ml-1.5 text-slate-500 font-mono-num">
                ({safeIdx + 1}/{items.length})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 ml-auto">
            <div className="inline-flex border-2 border-slate-900 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setAspectMode('9:16')}
                className={`h-[30px] px-3 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  aspectMode === '9:16'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-900 hover:bg-slate-100'
                }`}
              >
                9:16 쇼츠
              </button>
              <button
                type="button"
                onClick={() => setAspectMode('16:9')}
                className={`h-[30px] px-3 text-xs font-bold border-l border-slate-900 cursor-pointer whitespace-nowrap transition-colors ${
                  aspectMode === '16:9'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-900 hover:bg-slate-100'
                }`}
              >
                16:9 본편
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowCopyModal(false);
                setRecordActive(true);
              }}
              className="h-8 px-3 border-2 border-slate-900 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              1. 무버튼 녹화
            </button>

            <button
              type="button"
              onClick={() => setShowCopyModal(true)}
              className="h-8 px-3 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              2. 업로드 문구
            </button>
          </div>
        </div>

        {/* Row 2: Card select dropdown + Prev / Next */}
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="shorts-card-select"
            className="text-xs font-bold text-slate-700 shrink-0"
          >
            카드
          </label>
          <select
            id="shorts-card-select"
            value={safeIdx}
            onChange={(e) => handleSelectIndex(Number(e.target.value))}
            className="h-8 px-2.5 flex-1 min-w-[200px] max-w-[380px] text-xs font-bold border-2 border-slate-900 bg-white text-slate-900 focus:outline-none truncate cursor-pointer"
          >
            {items.map((item, idx) => (
              <option key={item.cardId} value={idx}>
                {idx + 1}/{items.length} · [{item.badgeText}] {item.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => handleSelectIndex(safeIdx - 1)}
            className="h-8 px-3 text-xs font-bold border-2 border-slate-300 hover:border-slate-900 bg-white text-slate-800 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            이전 카드
          </button>

          <button
            type="button"
            onClick={() => handleSelectIndex(safeIdx + 1)}
            className="h-8 px-3 text-xs font-bold border-2 border-slate-300 hover:border-slate-900 bg-white text-slate-800 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            다음 카드
          </button>
        </div>
      </div>

      {/* Stage wrapped in CleanRecordStage (normal preview OR fullscreen buttonless recording) */}
      <CleanRecordStage
        active={recordActive}
        isSimpleWhiteShorts={aspectMode === '9:16'}
        cardTitle={activeItem.title}
        cardIndex={safeIdx}
        totalCards={items.length}
        hasPrev={items.length > 1}
        hasNext={items.length > 1}
        onClose={handleCloseRecord}
        onReplay={handleReplayForRecord}
        onStop={handleStopForRecord}
        onPrevCard={handlePrevRecordCard}
        onNextCard={handleNextRecordCard}
        holdEndSec={1.0}
      >
        <div className={recordActive ? 'flex items-center justify-center' : 'w-full flex items-center justify-center py-1'}>
          {renderFramedStage(recordActive)}
        </div>
      </CleanRecordStage>

      {/* 1-Click Upload Copy Modal */}
      {showCopyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="업로드 문구 복사"
          onClick={() => setShowCopyModal(false)}
          className="fixed inset-0 z-[85] bg-slate-950/60 p-3 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] bg-white border-2 border-slate-900 shadow-[6px_6px_0px_#141B29] p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <h3 className="font-game text-base text-slate-900 truncate">
                업로드 문구 · {copyPack.stageTopic}
              </h3>
              <button
                type="button"
                onClick={() => setShowCopyModal(false)}
                aria-label="닫기"
                className="w-7 h-7 border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 text-slate-700" />
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">제목 (1줄 고정)</span>
                <button
                  type="button"
                  onClick={() => handleCopy('title', activeTitle)}
                  className="h-6 px-2.5 text-[11px] font-bold border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'title' ? <Check className="w-3 h-3" /> : null}
                  <span>{copiedKey === 'title' ? '복사됨' : '복사'}</span>
                </button>
              </div>
              <div className="p-2.5 text-xs font-body bg-slate-50 border border-slate-200 text-slate-900 select-all">
                {activeTitle}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">설명</span>
                <button
                  type="button"
                  onClick={() => handleCopy('desc', activeDescription)}
                  className="h-6 px-2.5 text-[11px] font-bold border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'desc' ? <Check className="w-3 h-3" /> : null}
                  <span>{copiedKey === 'desc' ? '복사됨' : '복사'}</span>
                </button>
              </div>
              <pre className="p-2.5 text-xs font-body bg-slate-50 border border-slate-200 text-slate-900 whitespace-pre-wrap select-all">
                {activeDescription}
              </pre>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">고정댓글 (2줄)</span>
                <button
                  type="button"
                  onClick={() => handleCopy('pin', activePinnedComment)}
                  className="h-6 px-2.5 text-[11px] font-bold border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'pin' ? <Check className="w-3 h-3" /> : null}
                  <span>{copiedKey === 'pin' ? '복사됨' : '복사'}</span>
                </button>
              </div>
              <pre className="p-2.5 text-xs font-body bg-slate-50 border border-slate-200 text-slate-900 whitespace-pre-wrap select-all">
                {activePinnedComment}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
