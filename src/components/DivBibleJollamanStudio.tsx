import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import {
  analyzeDivBible,
  clampDivOperands,
  DIV_BIBLE_PRESETS,
  DivBibleStep,
  DivRoundTone,
} from '../utils/divBibleEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface DivBibleJollamanStudioProps {
  initialDividend?: number;
  initialDivisor?: number;
  lockedLessonTitle?: string;
  lessonBadge?: string;
  suppressUnderQTrap?: boolean;
  trapMode?:
    | 'auto'
    | 'none'
    | 'order_right_first'
    | 'leading_skip'
    | 'leading_skip_move'
    | 'skip_subtract_bring';
  conceptMode?: 'remainder_intro' | 'mid_zero_trap' | 'end_zero_trap' | 'tens_zero_rem_trap';
  idleAtOnes?: boolean;
  carryFirstQuotient?: boolean;
  pinpointVariant?:
    | 'col_shift_8'
    | 'col_shift_tens'
    | 'thought_carry_under_q'
    | 'thought_carry_over_q'
    | 'bonk_blast_under_q'
    | 'tens_place_shift_two_digits'
    | 'end_zero_dark_alert';
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  bareStage?: boolean;
  externalPlaying?: boolean;
  externalSoundEnabled?: boolean;
  holdAtEnd?: boolean;
  onAnimationEnd?: () => void;
  replayToken?: number;
  globalEnglish?: boolean;
}

const INK = '#141B29';
const GOLD_SUM = '#FACC15';
const RED_WARN = '#DC2626';

const TONE_COLOR: Record<DivRoundTone, string> = {
  blue: '#2563EB',
  emerald: '#059669',
  red: '#DC2626',
};

// Grid columns: divisor at x=74, bracket curve at x=108, [백, 십, 일] at [152, 212, 272]
const DIVISOR_X = 74;
const COL_X = [152, 212, 272] as const;
const COL_STEP = 60;

// Visual vertical slots (product Y, subtraction line Y, next working/remainder Y)
const SLOT_Y = [
  { prodY: 172, lineY: 182, remY: 218 },
  { prodY: 258, lineY: 268, remY: 304 },
  { prodY: 344, lineY: 354, remY: 390 },
] as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

interface RoundLayout {
  roundIdx: number;
  subSlot: number;
  isSkipSub: boolean;
  prodY: number;
  lineY: number;
  remY: number;
  incomingRemY: number;
}

export const DivBibleJollamanStudio: React.FC<DivBibleJollamanStudioProps> = ({
  initialDividend = 857,
  initialDivisor = 3,
  lockedLessonTitle,
  lessonBadge,
  suppressUnderQTrap = false,
  trapMode = 'auto',
  conceptMode,
  idleAtOnes = false,
  carryFirstQuotient = false,
  pinpointVariant,
  onClose,
  closeLabel = '목록',
  isModal = false,
  bareStage = false,
  externalPlaying,
  externalSoundEnabled,
  holdAtEnd = false,
  onAnimationEnd,
  replayToken = 0,
  globalEnglish = false,
}) => {
  const [dividend, setDividend] = useState<number>(
    () => clampDivOperands(initialDividend, initialDivisor).dividend
  );
  const [divisor, setDivisor] = useState<number>(
    () => clampDivOperands(initialDividend, initialDivisor).divisor
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const effectivePlaying = externalPlaying !== undefined ? externalPlaying : isPlaying;
  const effectiveSound = externalSoundEnabled !== undefined ? externalSoundEnabled : soundEnabled;

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');
  const onAnimationEndRef = useRef<(() => void) | undefined>(onAnimationEnd);
  onAnimationEndRef.current = onAnimationEnd;
  const endedFiredRef = useRef<boolean>(false);

  useEffect(() => {
    const clamped = clampDivOperands(initialDividend, initialDivisor);
    setDividend(clamped.dividend);
    setDivisor(clamped.divisor);
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    animAudioCueRef.current.clear();
    endedFiredRef.current = false;
    setStepIdx(0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [initialDividend, initialDivisor, trapMode, conceptMode, idleAtOnes, carryFirstQuotient, pinpointVariant, replayToken]);

  const math = useMemo(
    () =>
      analyzeDivBible(dividend, divisor, {
        suppressUnderQTrap,
        trapMode,
        includeHorizontalSetup: conceptMode === 'remainder_intro',
        conceptMode,
        idleAtOnes,
        pinpointVariant,
      }),
    [dividend, divisor, suppressUnderQTrap, trapMode, conceptMode, idleAtOnes, pinpointVariant]
  );
  const isThoughtCarryUnderQ = pinpointVariant === 'thought_carry_under_q';
  const isThoughtCarryOverQ = pinpointVariant === 'thought_carry_over_q';
  const isThoughtCarryQ = isThoughtCarryUnderQ || isThoughtCarryOverQ;
  const isBonkBlastUnderQ = pinpointVariant === 'bonk_blast_under_q';
  const isUnifiedBlastUnderQ = isThoughtCarryQ || isBonkBlastUnderQ;
  const isDirectTensShift = pinpointVariant === 'col_shift_tens';
  const isTensShiftTwoDigits = pinpointVariant === 'tens_place_shift_two_digits';
  const isEndZeroDarkAlert = pinpointVariant === 'end_zero_dark_alert';
  const isTensZeroRemTrap =
    conceptMode === 'tens_zero_rem_trap' &&
    math.divisor % 10 === 0 &&
    math.rounds.length === 1 &&
    math.dividend % 10 > 0;

  // Compute compact visual slots (middle-zero rounds skip '- 0' row so next digit joins on same remY!)
  const { roundLayouts, maxSubSlot } = useMemo(() => {
    const layouts: RoundLayout[] = [];
    let nextSlot = 0;
    let lastRemY = 132;
    let highestSlotUsed = 0;

    for (let i = 0; i < math.rounds.length; i++) {
      const r = math.rounds[i];
      if (r.isMiddleZero || r.isEndingZero) {
        layouts.push({
          roundIdx: i,
          subSlot: Math.max(0, nextSlot - 1),
          isSkipSub: true,
          prodY: SLOT_Y[Math.max(0, nextSlot - 1)].prodY,
          lineY: SLOT_Y[Math.max(0, nextSlot - 1)].lineY,
          remY: lastRemY,
          incomingRemY: lastRemY,
        });
      } else {
        const slotIdx = Math.min(2, nextSlot);
        highestSlotUsed = Math.max(highestSlotUsed, slotIdx);
        const slot = SLOT_Y[slotIdx];
        layouts.push({
          roundIdx: i,
          subSlot: slotIdx,
          isSkipSub: false,
          prodY: slot.prodY,
          lineY: slot.lineY,
          remY: slot.remY,
          incomingRemY: i === 0 ? 132 : lastRemY,
        });
        lastRemY = slot.remY;
        nextSlot += 1;
      }
    }
    return { roundLayouts: layouts, maxSubSlot: highestSlotUsed };
  }, [math.rounds]);

  // Keep stepIdx valid if preset switches to fewer steps
  useEffect(() => {
    if (stepIdx >= math.steps.length) {
      setStepIdx(0);
    }
  }, [math.steps.length, stepIdx]);

  const currentStep: DivBibleStep = math.steps[stepIdx] ?? math.steps[0];
  const isSirenStep =
    currentStep.kind === 'middle_zero_siren' ||
    currentStep.kind === 'ending_zero_siren' ||
    currentStep.kind === 'under_q_siren' ||
    currentStep.kind === 'order_trap' ||
    currentStep.kind === 'leading_skip_trap' ||
    currentStep.kind === 'leading_skip_move_trap' ||
    currentStep.kind === 'skip_sub_trap';
  const isChampion = currentStep.kind === 'verify_gold';

  // Unlock Web Audio on interaction
  useEffect(() => {
    if (!effectiveSound) return;
    const unlockHandler = () => cartoonAudio.unlock();
    window.addEventListener('pointerdown', unlockHandler, { once: true, passive: true });
    window.addEventListener('keydown', unlockHandler, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockHandler);
      window.removeEventListener('keydown', unlockHandler);
    };
  }, [effectiveSound]);

  // Blink clock for siren & gold verification highlights
  useEffect(() => {
    if (
      !(
        isSirenStep ||
        currentStep.kind === 'under_q_trap' ||
        currentStep.kind === 'col_shift_hund_trap' ||
        currentStep.kind === 'col_shift_tens_trap' ||
        currentStep.kind === 'col_shift_ones_to_tens_trap' ||
        isChampion
      )
    )
      return;
    const id = window.setInterval(() => setBlinkOn((prev) => !prev), 230);
    return () => window.clearInterval(id);
  }, [isSirenStep, currentStep.kind, isChampion]);

  // Unified continuous rAF + auto-advance loop supporting true pause/resume & full-timeline scrubbing
  useEffect(() => {
    const animKey = `${dividend}:${divisor}:${suppressUnderQTrap ? 1 : 0}:${trapMode}:${conceptMode ?? ''}:${idleAtOnes ? 1 : 0}:${carryFirstQuotient ? 1 : 0}:${pinpointVariant ?? ''}:${stepIdx}`;
    const stepChanged = lastAnimStepKeyRef.current !== animKey;
    if (stepChanged) {
      lastAnimStepKeyRef.current = animKey;
      animAudioCueRef.current.clear();
    }

    let startProg = 0;
    if (pendingSeekProgressRef.current !== null) {
      startProg = clamp01(pendingSeekProgressRef.current);
      pendingSeekProgressRef.current = null;
    } else if (!stepChanged) {
      startProg = clamp01(animProgressRef.current);
    }

    animProgressRef.current = startProg;
    setAnimProgress(startProg);

    if (!effectivePlaying) return;

    const k = currentStep.kind;
    const baseMs =
      k === 'idle'
        ? 1400
        : k === 'setup_from_horizontal'
        ? 4400
        : k === 'verify_gold'
        ? isEndZeroDarkAlert
          ? 5600
          : 4000
        : k === 'col_shift_hund_trap'
        ? 3800
        : k === 'col_shift_tens_trap'
        ? isDirectTensShift
          ? 5400
          : 4600
        : k === 'col_shift_ones_to_tens_trap'
        ? 6000
        : k === 'calm_solve'
        ? 2600
        : k === 'leading_skip_move_trap'
        ? 5400
        : k === 'skip_sub_trap'
        ? 4800
        : k === 'true_last_solve'
        ? isThoughtCarryOverQ
          ? 5400
          : isUnifiedBlastUnderQ
          ? 2800
          : 3400
        : k === 'under_q_siren'
        ? isUnifiedBlastUnderQ
          ? 4200
          : 4600
        : k === 'order_trap' || k === 'leading_skip_trap'
        ? 3800
        : k.endsWith('_siren')
        ? 3600
        : k === 'under_q_trap'
        ? isThoughtCarryUnderQ
          ? 6400
          : isThoughtCarryOverQ
          ? 7600
          : isBonkBlastUnderQ
          ? 4800
          : 4200
        : k.endsWith('_trap')
        ? 3100
        : k === 'bring_wait'
        ? 2800
        : k === 'round_next'
        ? isTensShiftTwoDigits
          ? 5600
          : 3800
        : isTensShiftTwoDigits
        ? 3000
        : 3400;
    const durationMs = slowMode ? baseMs * 1.8 : baseMs;
    const isFinalStep = stepIdx >= math.steps.length - 1;
    const baseHoldMs =
      k === 'idle'
        ? 200
        : k === 'verify_gold'
        ? slowMode
          ? 1800
          : 1000
        : slowMode
        ? 900
        : 450;
    const holdMs = isFinalStep && holdAtEnd ? Math.max(baseHoldMs, 1000) : baseHoldMs;

    let rafId = 0;
    let holdTimer: number | null = null;
    let startTime: number | null = null;
    const startOffsetMs = startProg * durationMs;

    const fireOnce = (key: string, cue: Parameters<typeof cartoonAudio.playSfx>[0], minProg = 0) => {
      if (startProg > minProg + 0.04) {
        animAudioCueRef.current.add(key);
        return;
      }
      if (!animAudioCueRef.current.has(key)) {
        animAudioCueRef.current.add(key);
        cartoonAudio.playSfx(cue);
      }
    };

    const scheduleAdvance = () => {
      if (isFinalStep && holdAtEnd) {
        if (!endedFiredRef.current) {
          holdTimer = window.setTimeout(() => {
            endedFiredRef.current = true;
            onAnimationEndRef.current?.();
          }, holdMs);
        }
        return;
      }
      holdTimer = window.setTimeout(() => {
        pendingSeekProgressRef.current = 0;
        animProgressRef.current = 0;
        setAnimProgress(0);
        setStepIdx((prev) => (prev + 1 < math.steps.length ? prev + 1 : 0));
      }, holdMs);
    };

    if (startProg >= 1) {
      scheduleAdvance();
      return () => {
        if (holdTimer !== null) window.clearTimeout(holdTimer);
      };
    }

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = startOffsetMs + (now - startTime);
      const prog = clamp01(elapsed / durationMs);
      animProgressRef.current = prog;
      setAnimProgress(prog);

      if (effectiveSound) {
        if (k === 'idle') {
          if (prog >= 0.02) fireOnce(`d_idle_${stepIdx}`, 'boing', 0.02);
        } else if (k === 'setup_from_horizontal') {
          if (prog >= 0.04) fireOnce(`d_set_j1_${stepIdx}`, 'jump', 0.04);
          if (prog >= 0.16) fireOnce(`d_set_p1_${stepIdx}`, 'pop', 0.16);
          if (prog >= 0.22) fireOnce(`d_set_w1_${stepIdx}`, 'whoosh', 0.22);
          if (prog >= 0.44) fireOnce(`d_set_t1_${stepIdx}`, 'thud', 0.44);
          if (prog >= 0.48) fireOnce(`d_set_j2_${stepIdx}`, 'jump', 0.48);
          if (prog >= 0.56) fireOnce(`d_set_p2_${stepIdx}`, 'pop', 0.56);
          if (prog >= 0.62) fireOnce(`d_set_w2_${stepIdx}`, 'whoosh', 0.62);
          if (prog >= 0.84) fireOnce(`d_set_d2_${stepIdx}`, 'ding', 0.84);
        } else if (k === 'round_first') {
          if (trapMode === 'skip_subtract_bring') {
            if (prog >= 0.25) {
              fireOnce(`d_sub_skip_whoosh_${stepIdx}`, 'whoosh', 0.25);
              fireOnce(`d_sub_skip_coin_${stepIdx}`, 'coin', 0.25);
            }
            if (prog >= 0.62) fireOnce(`d_sub_skip_ding_${stepIdx}`, 'ding', 0.62);
          } else if (trapMode === 'leading_skip_move') {
            if (prog >= 0.03) fireOnce(`d_jump_${stepIdx}`, 'jump', 0.03);
            if (prog >= 0.56) {
              fireOnce(`d_drop_${stepIdx}`, 'whoosh', 0.56);
              fireOnce(`d_subgold_${stepIdx}`, 'coin', 0.56);
            }
            if (prog >= 0.8) fireOnce(`d_sub_${stepIdx}`, 'ding', 0.8);
          } else if (isTensShiftTwoDigits) {
            if (prog >= 0.28) {
              fireOnce(`d_drop_${stepIdx}`, 'whoosh', 0.28);
              fireOnce(`d_subgold_${stepIdx}`, 'coin', 0.28);
            }
            if (prog >= 0.64) fireOnce(`d_sub_${stepIdx}`, 'ding', 0.64);
          } else if (carryFirstQuotient && !math.rounds[0]?.includesSkippedLeading) {
            if (prog >= 0.03) fireOnce(`d_jump_${stepIdx}`, 'jump', 0.03);
            if (prog >= 0.22) fireOnce(`d_qpop_${stepIdx}`, 'pop', 0.22);
            if (prog >= 0.56) {
              fireOnce(`d_drop_${stepIdx}`, 'whoosh', 0.56);
              fireOnce(`d_subgold_${stepIdx}`, 'coin', 0.56);
            }
            if (prog >= 0.8) fireOnce(`d_sub_${stepIdx}`, 'ding', 0.8);
          } else {
            if (prog >= 0.03) fireOnce(`d_jump_${stepIdx}`, 'jump', 0.03);
            if (prog >= 0.2) fireOnce(`d_bonk_${stepIdx}`, 'bonk', 0.2);
            if (prog >= 0.36) fireOnce(`d_qpop_${stepIdx}`, 'pop', 0.36);
            if (prog >= 0.56) {
              fireOnce(`d_drop_${stepIdx}`, 'whoosh', 0.56);
              fireOnce(`d_subgold_${stepIdx}`, 'coin', 0.56);
            }
            if (prog >= 0.8) fireOnce(`d_sub_${stepIdx}`, 'ding', 0.8);
          }
        } else if (k === 'leading_skip_move_trap') {
          if (prog >= 0.02) fireOnce(`d_lsm_j1_${stepIdx}`, 'jump', 0.02);
          if (prog >= 0.13) fireOnce(`d_lsm_p1_${stepIdx}`, 'pop', 0.13);
          if (prog >= 0.26) fireOnce(`d_lsm_sir_${stepIdx}`, 'siren', 0.26);
          if (prog >= 0.42) fireOnce(`d_lsm_bonk_${stepIdx}`, 'bonk', 0.42);
          if (prog >= 0.55) fireOnce(`d_lsm_j2_${stepIdx}`, 'jump', 0.55);
          if (prog >= 0.68) fireOnce(`d_lsm_mv_${stepIdx}`, 'whoosh', 0.68);
          if (prog >= 0.85) fireOnce(`d_lsm_ok_${stepIdx}`, 'ding', 0.85);
        } else if (k === 'skip_sub_trap') {
          if (prog >= 0.02) fireOnce(`d_ss_j1_${stepIdx}`, 'jump', 0.02);
          if (prog >= 0.14) fireOnce(`d_ss_p1_${stepIdx}`, 'pop', 0.14);
          if (prog >= 0.28) fireOnce(`d_ss_pull_${stepIdx}`, 'whoosh', 0.28);
          if (prog >= 0.5) fireOnce(`d_ss_sir_${stepIdx}`, 'siren', 0.5);
          if (prog >= 0.6) fireOnce(`d_ss_bonk_${stepIdx}`, 'bonk', 0.6);
          if (prog >= 0.72) fireOnce(`d_ss_boing_${stepIdx}`, 'boing', 0.72);
        } else if (k === 'order_trap' || k === 'leading_skip_trap') {
          if (prog >= 0.03) fireOnce(`d_ot_jump_${stepIdx}`, 'jump', 0.03);
          if (prog >= 0.22) fireOnce(`d_ot_pop_${stepIdx}`, 'pop', 0.22);
          if (prog >= 0.3) fireOnce(`d_ot_sir_${stepIdx}`, 'siren', 0.3);
          if (prog >= 0.56) fireOnce(`d_ot_bonk_${stepIdx}`, 'bonk', 0.56);
          if (prog >= 0.62) fireOnce(`d_ot_shat_${stepIdx}`, 'shatter', 0.62);
          if (prog >= 0.78) fireOnce(`d_ot_hop_${stepIdx}`, 'whoosh', 0.78);
        } else if (k === 'true_last_solve') {
          if (isThoughtCarryOverQ) {
            if (prog >= 0.14) {
              fireOnce(`d_tdrop_${stepIdx}`, 'whoosh', 0.14);
              fireOnce(`d_tsubgold_${stepIdx}`, 'coin', 0.14);
            }
            if (prog >= 0.54) fireOnce(`d_tminus_${stepIdx}`, 'pop', 0.54);
            if (prog >= 0.72) fireOnce(`d_tsub_${stepIdx}`, 'ding', 0.72);
          } else if (isUnifiedBlastUnderQ) {
            if (prog >= 0.18) {
              fireOnce(`d_tdrop_${stepIdx}`, 'whoosh', 0.18);
              fireOnce(`d_tsubgold_${stepIdx}`, 'coin', 0.18);
            }
            if (prog >= 0.56) fireOnce(`d_tsub_${stepIdx}`, 'ding', 0.56);
          } else {
            if (prog >= 0.04) fireOnce(`d_tjump_${stepIdx}`, 'jump', 0.04);
            if (prog >= 0.12) fireOnce(`d_tpop_${stepIdx}`, 'pop', 0.12);
            if (prog >= 0.42) {
              fireOnce(`d_tdrop_${stepIdx}`, 'whoosh', 0.42);
              fireOnce(`d_tsubgold_${stepIdx}`, 'coin', 0.42);
            }
            if (prog >= 0.72) fireOnce(`d_tsub_${stepIdx}`, 'ding', 0.72);
          }
        } else if (k === 'round_next') {
          if (isTensShiftTwoDigits) {
            if (prog >= 0.02) fireOnce(`d_climb_${stepIdx}`, 'jump', 0.02);
            if (prog >= 0.12) fireOnce(`d_grab_${stepIdx}`, 'pop', 0.12);
            if (prog >= 0.14) fireOnce(`d_elev_${stepIdx}`, 'whoosh', 0.14);
            if (prog >= 0.34) fireOnce(`d_merge_${stepIdx}`, 'thud', 0.34);
            if (prog >= 0.36) fireOnce(`d_bub100_${stepIdx}`, 'pop', 0.36);
            if (prog >= 0.68) fireOnce(`d_qpop2_${stepIdx}`, 'pop', 0.68);
            if (prog >= 0.78) fireOnce(`d_subgold2_${stepIdx}`, 'coin', 0.78);
            if (prog >= 0.9) fireOnce(`d_sub2_${stepIdx}`, 'ding', 0.9);
          } else {
            if (prog >= 0.03) fireOnce(`d_climb_${stepIdx}`, 'jump', 0.03);
            if (prog >= 0.14) fireOnce(`d_grab_${stepIdx}`, 'pop', 0.14);
            if (prog >= 0.18) fireOnce(`d_elev_${stepIdx}`, 'whoosh', 0.18);
            if (prog >= 0.44) fireOnce(`d_merge_${stepIdx}`, 'thud', 0.44);
            if (prog >= 0.58) fireOnce(`d_qpop2_${stepIdx}`, 'pop', 0.58);
            if (prog >= 0.72) fireOnce(`d_subgold2_${stepIdx}`, 'coin', 0.72);
            if (prog >= 0.86) fireOnce(`d_sub2_${stepIdx}`, 'ding', 0.86);
          }
        } else if (k === 'bring_wait') {
          if (prog >= 0.03) fireOnce(`d_bw_climb_${stepIdx}`, 'jump', 0.03);
          if (prog >= 0.22) fireOnce(`d_bw_grab_${stepIdx}`, 'pop', 0.22);
          if (prog >= 0.26) fireOnce(`d_bw_fly_${stepIdx}`, 'whoosh', 0.26);
          if (prog >= 0.68) fireOnce(`d_bw_land_${stepIdx}`, 'thud', 0.68);
        } else if (k === 'col_shift_hund_trap') {
          if (prog >= 0.02) fireOnce(`d_csh_j1_${stepIdx}`, 'jump', 0.02);
          if (prog >= 0.22) fireOnce(`d_csh_p1_${stepIdx}`, 'pop', 0.22);
          if (prog >= 0.28) fireOnce(`d_csh_sir_${stepIdx}`, 'siren', 0.28);
          if (prog >= 0.44) fireOnce(`d_csh_boing_${stepIdx}`, 'boing', 0.44);
          if (prog >= 0.64) fireOnce(`d_csh_j2_${stepIdx}`, 'jump', 0.64);
          if (prog >= 0.78) fireOnce(`d_csh_mv_${stepIdx}`, 'whoosh', 0.78);
        } else if (k === 'col_shift_tens_trap') {
          if (isDirectTensShift) {
            if (prog >= 0.02) fireOnce(`d_cst_j1_${stepIdx}`, 'jump', 0.02);
            if (prog >= 0.22) fireOnce(`d_cst_p1_${stepIdx}`, 'pop', 0.22);
            if (prog >= 0.28) fireOnce(`d_cst_sir_${stepIdx}`, 'siren', 0.28);
            if (prog >= 0.34) fireOnce(`d_cst_boing_${stepIdx}`, 'boing', 0.34);
            if (prog >= 0.62) fireOnce(`d_cst_j2_${stepIdx}`, 'jump', 0.62);
            if (prog >= 0.72) fireOnce(`d_cst_mv_${stepIdx}`, 'whoosh', 0.72);
            if (prog >= 0.86) fireOnce(`d_cst_ok_${stepIdx}`, 'ding', 0.86);
          } else {
            if (prog >= 0.08) fireOnce(`d_cst_sir_${stepIdx}`, 'siren', 0.08);
            if (prog >= 0.14) fireOnce(`d_cst_bub_${stepIdx}`, 'pop', 0.14);
            if (prog >= 0.22) fireOnce(`d_cst_boing_${stepIdx}`, 'boing', 0.22);
            if (prog >= 0.44) fireOnce(`d_cst_j_${stepIdx}`, 'jump', 0.44);
            if (prog >= 0.56) fireOnce(`d_cst_mv_${stepIdx}`, 'whoosh', 0.56);
            if (prog >= 0.78) fireOnce(`d_cst_ok_${stepIdx}`, 'ding', 0.78);
          }
        } else if (k === 'col_shift_ones_to_tens_trap') {
          if (prog >= 0.02) fireOnce(`d_csot_j1_${stepIdx}`, 'jump', 0.02);
          if (prog >= 0.18) fireOnce(`d_csot_p1_${stepIdx}`, 'pop', 0.18);
          if (prog >= 0.28) fireOnce(`d_csot_sir_${stepIdx}`, 'siren', 0.28);
          if (prog >= 0.34) fireOnce(`d_csot_boing_${stepIdx}`, 'boing', 0.34);
          if (prog >= 0.58) fireOnce(`d_csot_j2_${stepIdx}`, 'jump', 0.58);
          if (prog >= 0.7) fireOnce(`d_csot_mv_${stepIdx}`, 'whoosh', 0.7);
          if (prog >= 0.84) fireOnce(`d_csot_ok_${stepIdx}`, 'ding', 0.84);
        } else if (k === 'calm_solve') {
          if (prog >= 0.15) {
            fireOnce(`d_calm_wh_${stepIdx}`, 'whoosh', 0.15);
            fireOnce(`d_calm_cn_${stepIdx}`, 'coin', 0.15);
          }
          if (prog >= 0.62) fireOnce(`d_calm_dn_${stepIdx}`, 'ding', 0.62);
        } else if (k === 'under_q_trap') {
          if (isThoughtCarryUnderQ) {
            if (prog >= 0.04) fireOnce(`d_uqt_th_${stepIdx}`, 'pop', 0.04);
            if (prog >= 0.24) fireOnce(`d_uqt_jp_${stepIdx}`, 'jump', 0.24);
            if (prog >= 0.38) fireOnce(`d_uqt_q_${stepIdx}`, 'pop', 0.38);
            if (prog >= 0.48) fireOnce(`d_uqt_sub_${stepIdx}`, 'coin', 0.48);
            if (prog >= 0.66) fireOnce(`d_uqt_rem_${stepIdx}`, 'boing', 0.66);
            if (prog >= 0.8) fireOnce(`d_uqt_sir_${stepIdx}`, 'siren', 0.8);
          } else if (isThoughtCarryOverQ) {
            if (prog >= 0.04) fireOnce(`d_uqt_th_${stepIdx}`, 'pop', 0.04);
            if (prog >= 0.24) fireOnce(`d_uqt_jp_${stepIdx}`, 'jump', 0.24);
            if (prog >= 0.38) fireOnce(`d_uqt_q_${stepIdx}`, 'pop', 0.38);
            if (prog >= 0.46) {
              fireOnce(`d_uqt_wh_${stepIdx}`, 'whoosh', 0.46);
              fireOnce(`d_uqt_sub_${stepIdx}`, 'coin', 0.46);
            }
            if (prog >= 0.72) fireOnce(`d_uqt_sir_${stepIdx}`, 'siren', 0.72);
          } else if (isBonkBlastUnderQ) {
            if (prog >= 0.16) fireOnce(`d_uqt_q_${stepIdx}`, 'pop', 0.16);
            if (prog >= 0.3) fireOnce(`d_uqt_sub_${stepIdx}`, 'coin', 0.3);
            if (prog >= 0.54) fireOnce(`d_uqt_rem_${stepIdx}`, 'boing', 0.54);
            if (prog >= 0.74) fireOnce(`d_uqt_sir_${stepIdx}`, 'siren', 0.74);
          } else {
            if (prog >= 0.16) fireOnce(`d_uqt_q_${stepIdx}`, 'pop', 0.16);
            if (prog >= 0.3) fireOnce(`d_uqt_sub_${stepIdx}`, 'coin', 0.3);
            if (prog >= 0.48) fireOnce(`d_uqt_rem_${stepIdx}`, 'boing', 0.48);
            if (prog >= 0.55) fireOnce(`d_uqt_sir_${stepIdx}`, 'siren', 0.55);
          }
        } else if (k === 'middle_zero_trap' || k === 'ending_zero_trap') {
          if (prog >= 0.04) fireOnce(`d_tr_jump_${stepIdx}`, 'jump', 0.04);
          if (prog >= 0.35) fireOnce(`d_tr_pop_${stepIdx}`, 'pop', 0.35);
          if (prog >= 0.78) fireOnce(`d_tr_boing_${stepIdx}`, 'boing', 0.78);
        } else if (k === 'under_q_siren') {
          if (isUnifiedBlastUnderQ) {
            if (prog >= 0.1) fireOnce(`d_uq_bonk_${stepIdx}`, 'bonk', 0.1);
            if (prog >= 0.22) fireOnce(`d_blast_all_${stepIdx}`, 'shatter', 0.22);
            if (prog >= 0.46) fireOnce(`d_cardjump_${stepIdx}`, 'jump', 0.46);
            if (prog >= 0.76) {
              fireOnce(`d_cardslap_${stepIdx}`, 'thud', 0.76);
              fireOnce(`d_carddone_${stepIdx}`, 'ding', 0.76);
            }
          } else {
            if (prog >= 0.06) fireOnce(`d_uq_bonk_${stepIdx}`, 'bonk', 0.06);
            if (prog >= 0.16) fireOnce(`d_blast5_${stepIdx}`, 'shatter', 0.16);
            if (prog >= 0.35) fireOnce(`d_blast12_${stepIdx}`, 'shatter', 0.35);
            if (prog >= 0.52) fireOnce(`d_cardjump_${stepIdx}`, 'jump', 0.52);
            if (prog >= 0.78) {
              fireOnce(`d_cardslap_${stepIdx}`, 'thud', 0.78);
              fireOnce(`d_carddone_${stepIdx}`, 'ding', 0.78);
            }
          }
        } else if (k === 'middle_zero_siren' || k === 'ending_zero_siren') {
          if (prog >= 0.02) fireOnce(`d_sir_${stepIdx}`, 'siren', 0.02);
          if (prog >= 0.36) fireOnce(`d_bonk_z_${stepIdx}`, 'bonk', 0.36);
          if (prog >= 0.42) fireOnce(`d_shat_${stepIdx}`, 'shatter', 0.42);
          if (prog >= 0.72) fireOnce(`d_zbrick_${stepIdx}`, 'ding', 0.72);
        } else if (k === 'verify_gold') {
          if (isEndZeroDarkAlert) {
            if (prog >= 0.02) fireOnce(`d_ezd_siren_${stepIdx}`, 'siren', 0.02);
            if (prog >= 0.44) fireOnce(`d_ezd_jump_${stepIdx}`, 'jump', 0.44);
            if (prog >= 0.68) {
              fireOnce(`d_ezd_thud_${stepIdx}`, 'thud', 0.68);
              fireOnce(`d_ezd_ding_${stepIdx}`, 'ding', 0.68);
            }
            if (prog >= 0.8) fireOnce(`d_ezd_fanfare_${stepIdx}`, 'fanfare', 0.8);
          } else {
            if (prog >= 0.05) fireOnce('d_gold_coin', 'coin', 0.05);
            if (prog >= 0.42) fireOnce('d_gold_whoosh', 'whoosh', 0.42);
            if (prog >= 0.76) fireOnce('d_gold_fanfare', 'fanfare', 0.76);
          }
        }
      }

      if (prog < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        scheduleAdvance();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
    };
  }, [
    dividend,
    divisor,
    suppressUnderQTrap,
    trapMode,
    conceptMode,
    idleAtOnes,
    carryFirstQuotient,
    pinpointVariant,
    isThoughtCarryUnderQ,
    isThoughtCarryOverQ,
    isBonkBlastUnderQ,
    isUnifiedBlastUnderQ,
    isTensShiftTwoDigits,
    isEndZeroDarkAlert,
    stepIdx,
    currentStep.kind,
    math.steps.length,
    math.rounds,
    effectivePlaying,
    slowMode,
    effectiveSound,
    holdAtEnd,
    replayToken,
  ]);

  const totalStepsCount = Math.max(1, math.steps.length);
  const globalProgress01 = clamp01((stepIdx + animProgress) / totalStepsCount);

  const handleToggleStagePlay = () => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying((prev) => !prev);
  };

  const handleSeekGlobal01 = (val01: number) => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying(false);
    const clamped = clamp01(val01);
    const scaled = clamped * totalStepsCount;
    const targetIdx = Math.min(totalStepsCount - 1, Math.floor(scaled));
    const targetProg = clamped >= 0.999 ? 1 : clamp01(scaled - targetIdx);
    animProgressRef.current = targetProg;
    if (targetIdx !== stepIdx) {
      pendingSeekProgressRef.current = targetProg;
      setAnimProgress(targetProg);
      setStepIdx(targetIdx);
    } else {
      setAnimProgress(targetProg);
    }
  };

  const selectPreset = (divd: number, divr: number) => {
    cartoonAudio.unlock();
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    setDividend(divd);
    setDivisor(divr);
    setStepIdx(0);
    setAnimProgress(0);
    setIsPlaying(true);
  };

  const p = currentStep.kind === 'idle' ? 0 : animProgress;
  const activeRound = math.rounds[currentStep.roundIdx] ?? math.rounds[0];
  const activeLayout = roundLayouts[currentStep.roundIdx] ?? roundLayouts[0];

  const isPullingDigitNow =
    !isChampion &&
    ((currentStep.kind === 'round_next' && p < (isTensShiftTwoDigits ? 0.34 : 0.44)) ||
      (currentStep.kind === 'bring_wait' && p < 0.68) ||
      (currentStep.kind === 'middle_zero_trap' && p < 0.42));

  const underQAlertAt = isThoughtCarryUnderQ
    ? 0.8
    : isThoughtCarryOverQ
    ? 0.72
    : isBonkBlastUnderQ
    ? 0.74
    : 0.54;
  const underQSirenEnd = isUnifiedBlastUnderQ ? 0.42 : 0.48;
  const isTrapAlertOn =
    (currentStep.kind === 'under_q_trap' && p >= underQAlertAt) ||
    (currentStep.kind === 'under_q_siren' && p < underQSirenEnd) ||
    (currentStep.kind === 'col_shift_hund_trap' && p >= 0.28 && p < 0.68) ||
    (currentStep.kind === 'col_shift_tens_trap' &&
      (isDirectTensShift ? p >= 0.28 && p < 0.62 : p >= 0.08 && p < 0.56)) ||
    (currentStep.kind === 'col_shift_ones_to_tens_trap' && p >= 0.28 && p < 0.7) ||
    (currentStep.kind === 'leading_skip_move_trap' && p >= 0.26 && p < 0.62) ||
    (currentStep.kind === 'skip_sub_trap' && p >= 0.5 && p < 0.88) ||
    (currentStep.kind === 'verify_gold' && isEndZeroDarkAlert && p < 0.44) ||
    ((currentStep.kind === 'order_trap' || currentStep.kind === 'leading_skip_trap') &&
      p >= 0.3 &&
      p < 0.88);

  const showSirenVisual =
    currentStep.kind === 'middle_zero_siren' ||
    currentStep.kind === 'ending_zero_siren' ||
    isTrapAlertOn;

  const trapAlertScale = useMemo(() => {
    if (currentStep.kind === 'under_q_trap' && p >= underQAlertAt) {
      const growT = easeOutCubic((p - underQAlertAt) / 0.14);
      const pulseAt = isThoughtCarryUnderQ
        ? 0.9
        : isThoughtCarryOverQ
        ? 0.84
        : isBonkBlastUnderQ
        ? 0.86
        : 0.7;
      const pulse = p >= pulseAt ? Math.sin(((p - pulseAt) / (1 - pulseAt)) * Math.PI * 3) * 0.06 : 0;
      return lerp(1, 1.4, growT) + pulse;
    }
    if (currentStep.kind === 'under_q_siren' && p < underQSirenEnd) {
      return 1.38;
    }
    return 1;
  }, [currentStep.kind, p, underQAlertAt, underQSirenEnd, isThoughtCarryUnderQ, isThoughtCarryOverQ, isBonkBlastUnderQ]);

  const activeWorkFlash = useMemo(() => {
    const roundNextFlashStart = isTensShiftTwoDigits ? 0.34 : 0.44;
    const roundNextFlashEnd = isTensShiftTwoDigits ? 0.48 : 0.58;
    if (currentStep.kind === 'round_next' && p >= roundNextFlashStart && p < roundNextFlashEnd) {
      const ft = (p - roundNextFlashStart) / 0.14;
      return { active: true, scale: 1 + Math.abs(Math.sin(ft * Math.PI * 2)) * 0.22 };
    }
    if (currentStep.kind === 'bring_wait' && p >= 0.68) {
      const ft = (p - 0.68) / 0.32;
      return { active: true, scale: 1 + Math.abs(Math.sin(ft * Math.PI * 2)) * 0.22 };
    }
    return { active: false, scale: 1 };
  }, [currentStep.kind, p, isTensShiftTwoDigits]);

  // Determine Jollaman position, pose & custom arm pointing dynamically from current step
  const jollaState = useMemo(() => {
    let x = COL_X[activeRound.colIdx] + 24;
    let y = 394;
    let rotate = 0;
    let scaleX = 0.72;
    let scaleY = 0.72;
    let armLeftX: number | undefined;
    let armLeftY: number | undefined;
    let armRightX: number | undefined;
    let armRightY: number | undefined;

    const k = currentStep.kind;
    const targetColX = COL_X[activeRound.colIdx];

    if (k === 'idle') {
      const startColX = idleAtOnes ? COL_X[2] : math.isThreeDigit ? COL_X[0] : COL_X[1];
      x = startColX;
      y = 396;
      scaleX = 0.8;
      scaleY = 0.62;
    } else if (k === 'col_shift_hund_trap') {
      if (p < 0.22) {
        const t = easeOutCubic(p / 0.22);
        x = lerp(COL_X[2], COL_X[0], t);
        y = lerp(396, 108, t) - Math.sin(t * Math.PI) * 32;
        rotate = -10 * Math.sin(t * Math.PI);
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else if (p < 0.36) {
        const t = easeInOutCubic((p - 0.22) / 0.14);
        x = COL_X[0];
        y = lerp(108, 394, t);
      } else if (p < 0.64) {
        x = COL_X[0];
        y = 394;
      } else if (p < 0.78) {
        const t = easeOutCubic((p - 0.64) / 0.14);
        x = COL_X[0];
        y = lerp(394, 108, t);
        rotate = -8 * t;
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else {
        const t = easeInOutCubic((p - 0.78) / 0.22);
        x = lerp(COL_X[0], COL_X[1], t);
        y = 108;
        rotate = 6;
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      }
    } else if (k === 'col_shift_tens_trap') {
      if (isDirectTensShift) {
        if (p < 0.22) {
          const t = easeOutCubic(p / 0.22);
          x = lerp(COL_X[2], COL_X[1], t);
          y = lerp(396, 108, t) - Math.sin(t * Math.PI) * 28;
          rotate = -10 * Math.sin(t * Math.PI);
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else if (p < 0.34) {
          const t = easeInOutCubic((p - 0.22) / 0.12);
          x = COL_X[1];
          y = lerp(108, 394, t);
        } else if (p < 0.62) {
          x = COL_X[1];
          y = 394;
        } else if (p < 0.72) {
          const t = easeOutCubic((p - 0.62) / 0.1);
          x = COL_X[1];
          y = lerp(394, 108, t);
          rotate = -8 * t;
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else if (p < 0.86) {
          const t = easeInOutCubic((p - 0.72) / 0.14);
          x = lerp(COL_X[1], COL_X[2], t);
          y = 108;
          rotate = 6;
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else {
          const t = easeInOutCubic((p - 0.86) / 0.14);
          x = lerp(COL_X[2], COL_X[2] + 24, t);
          y = lerp(108, 394, t);
        }
      } else {
        if (p < 0.14) {
          const t = easeInOutCubic(p / 0.14);
          x = COL_X[1];
          y = lerp(108, 394, t);
        } else if (p < 0.44) {
          x = COL_X[1];
          y = 394;
        } else if (p < 0.56) {
          const t = easeOutCubic((p - 0.44) / 0.12);
          x = COL_X[1];
          y = lerp(394, 108, t);
          rotate = -8 * t;
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else if (p < 0.78) {
          const t = easeInOutCubic((p - 0.56) / 0.22);
          x = lerp(COL_X[1], COL_X[2], t);
          y = 108;
          rotate = 6;
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else {
          const t = easeInOutCubic((p - 0.78) / 0.22);
          x = lerp(COL_X[2], COL_X[2] + 24, t);
          y = lerp(108, 394, t);
        }
      }
    } else if (k === 'col_shift_ones_to_tens_trap') {
      if (p < 0.18) {
        const t = easeOutCubic(p / 0.18);
        x = COL_X[2];
        y = lerp(396, 108, t);
        rotate = -10 * Math.sin(t * Math.PI);
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else if (p < 0.28) {
        const t = easeInOutCubic((p - 0.18) / 0.1);
        x = COL_X[2];
        y = lerp(108, 394, t);
      } else if (p < 0.58) {
        x = COL_X[2];
        y = 394;
      } else if (p < 0.7) {
        const t = easeOutCubic((p - 0.58) / 0.12);
        x = COL_X[2];
        y = lerp(394, 108, t);
        rotate = 8 * t;
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else if (p < 0.84) {
        const t = easeInOutCubic((p - 0.7) / 0.14);
        x = lerp(COL_X[2], COL_X[1], t);
        y = 108;
        rotate = -6;
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else {
        const t = easeInOutCubic((p - 0.84) / 0.16);
        x = lerp(COL_X[1], COL_X[1] + 24, t);
        y = lerp(108, 394, t);
      }
    } else if (k === 'calm_solve') {
      x = COL_X[2] + 24;
      y = 394;
    } else if (k === 'setup_from_horizontal') {
      const divX = math.isThreeDigit ? DIVISOR_X : DIVISOR_X + 60;
      const midBracketX = math.isThreeDigit ? COL_X[1] : (COL_X[1] + COL_X[2]) / 2;
      if (p < 0.16) {
        const t = easeOutCubic(p / 0.16);
        x = lerp(COL_X[1], 68, t);
        y = lerp(394, 52, t);
        rotate = -12 * (1 - t);
        armLeftX = -20;
        armLeftY = -4;
      } else if (p < 0.44) {
        const t = easeInOutCubic((p - 0.16) / 0.28);
        x = lerp(56, midBracketX, t) + 14;
        y = lerp(43, 132, t) - 6;
        rotate = -6;
        armLeftX = -20;
        armLeftY = 4;
      } else if (p < 0.56) {
        const t = easeInOutCubic((p - 0.44) / 0.12);
        x = lerp(midBracketX + 14, 132, t);
        y = lerp(126, 50, t) - Math.sin(t * Math.PI) * 24;
        rotate = -8 * Math.sin(t * Math.PI);
        armLeftX = -18;
        armLeftY = -2;
      } else if (p < 0.84) {
        const t = easeInOutCubic((p - 0.56) / 0.28);
        x = lerp(120, divX, t) - 18;
        y = lerp(43, 132, t) - 6;
        rotate = 6;
        armRightX = 20;
        armRightY = 4;
      } else {
        const t = easeInOutCubic((p - 0.84) / 0.16);
        x = lerp(divX - 18, targetColX - 24, t);
        y = lerp(126, 394, t) - Math.sin(t * Math.PI) * 40;
      }
    } else if (k === 'order_trap') {
      const startColX = math.isThreeDigit ? COL_X[0] : COL_X[1];
      const onesX = COL_X[2];
      if (p < 0.22) {
        const t = clamp01(p / 0.22);
        x = lerp(startColX, onesX, easeOutCubic(t));
        y = 394 - Math.sin(t * Math.PI) * 230;
        rotate = 12 * Math.sin(t * Math.PI);
      } else if (p < 0.42) {
        x = onesX;
        y = 394;
      } else if (p < 0.6) {
        const t = easeOutCubic((p - 0.42) / 0.18);
        x = lerp(onesX, onesX + 10, t);
        y = lerp(394, 152, t);
        rotate = -14 * t;
        armLeftX = -26;
        armLeftY = -12;
      } else if (p < 0.78) {
        const t = easeInOutCubic((p - 0.6) / 0.18);
        x = onesX + 10;
        y = lerp(152, 394, t);
        rotate = lerp(-14, 0, t);
      } else {
        const t = easeInOutCubic((p - 0.78) / 0.22);
        x = lerp(onesX + 10, targetColX, t);
        y = 394 - Math.sin(t * Math.PI) * 180;
        rotate = -10 * Math.sin(t * Math.PI);
      }
    } else if (k === 'leading_skip_trap') {
      const leadX = COL_X[0];
      if (p < 0.22) {
        const t = clamp01(p / 0.22);
        x = leadX;
        y = 394 - Math.sin(t * Math.PI) * 230;
        rotate = -12 * Math.sin(t * Math.PI);
      } else if (p < 0.42) {
        x = leadX;
        y = 394;
      } else if (p < 0.6) {
        const t = easeOutCubic((p - 0.42) / 0.18);
        x = lerp(leadX, leadX + 12, t);
        y = lerp(394, 152, t);
        rotate = -14 * t;
        armLeftX = -26;
        armLeftY = -12;
      } else if (p < 0.78) {
        const t = easeInOutCubic((p - 0.6) / 0.18);
        x = leadX + 12;
        y = lerp(152, 394, t);
        rotate = lerp(-14, 0, t);
      } else {
        const t = easeInOutCubic((p - 0.78) / 0.22);
        x = lerp(leadX + 12, targetColX, t);
        y = 394 - Math.sin(t * Math.PI) * 180;
        rotate = 10 * Math.sin(t * Math.PI);
      }
    } else if (k === 'leading_skip_move_trap') {
      const skipColX = math.divisor >= 10 ? COL_X[1] : math.isThreeDigit ? COL_X[0] : COL_X[1];
      if (p < 0.13) {
        // Jump up smoothly to tens place at 07 pace (~700ms)
        const t = easeOutCubic(p / 0.13);
        x = skipColX;
        y = lerp(394, 154, t);
        rotate = -12 * t;
      } else if (p < 0.26) {
        // Land smoothly back on grass (~700ms)
        const t = easeInOutCubic((p - 0.13) / 0.13);
        x = skipColX;
        y = lerp(154, 394, t);
        rotate = lerp(-12, 0, t);
      } else if (p < 0.54) {
        x = skipColX;
        y = 394;
      } else if (p < 0.67) {
        // Jump up smoothly (~700ms) to grab wrong quotient '3'
        const t = easeOutCubic((p - 0.54) / 0.13);
        x = skipColX;
        y = lerp(394, 108, t);
        rotate = -8 * t;
        armLeftX = -14;
        armLeftY = -12;
      } else if (p < 0.86) {
        // Slide horizontally carrying '3' to the ones column
        const t = easeInOutCubic((p - 0.67) / 0.19);
        x = lerp(skipColX, targetColX, t);
        y = 108;
        rotate = 6;
        armLeftX = -10;
        armLeftY = -16;
        armRightX = 12;
        armRightY = -14;
      } else {
        // Descend smoothly onto the grass (~750ms)
        const t = easeInOutCubic((p - 0.86) / 0.14);
        x = targetColX;
        y = lerp(108, 394, t);
        rotate = 0;
      }
    } else if (k === 'skip_sub_trap') {
      const firstColX = COL_X[activeRound.colIdx];
      const nextColX = COL_X[Math.min(2, activeRound.colIdx + 1)];
      if (p < 0.16) {
        const t = easeOutCubic(p / 0.16);
        x = firstColX;
        y = lerp(394, 174, t);
        rotate = -10 * t;
      } else if (p < 0.28) {
        // Skip subtraction and move straight over to climb next digit ('4')
        const t = easeInOutCubic((p - 0.16) / 0.12);
        x = lerp(firstColX, nextColX + 16, t);
        y = lerp(174, 126, t);
        rotate = 8;
        armLeftX = -20;
        armLeftY = 4;
      } else if (p < 0.5) {
        // Pull '4' straight down to remY without subtracting 7-6
        const t = easeInOutCubic((p - 0.28) / 0.22);
        const digitY = lerp(132, activeLayout.remY, t);
        x = nextColX + 16;
        y = digitY - 8;
        rotate = 6;
        armLeftX = -22;
        armLeftY = 12;
      } else if (p < 0.6) {
        const t = easeInOutCubic((p - 0.5) / 0.1);
        x = lerp(nextColX + 16, nextColX + 28, t);
        y = lerp(activeLayout.remY - 8, 394, t);
      } else {
        x = lerp(nextColX + 28, firstColX + 16, clamp01((p - 0.86) / 0.14));
        y = 394;
      }
    } else if (k === 'round_first') {
      if (trapMode === 'skip_subtract_bring') {
        x = targetColX - 28;
        y = 394;
        if (p >= 0.4) {
          armRightX = 18;
          armRightY = -4;
        }
      } else if (activeRound.includesSkippedLeading && trapMode === 'leading_skip_move') {
        // Speed matched to 07 (~612ms up, ~612ms down)
        x = targetColX;
        if (p < 0.18) {
          y = lerp(394, 174, easeOutCubic(p / 0.18));
          rotate = -10;
        } else if (p < 0.36) {
          y = lerp(174, 394, easeInOutCubic((p - 0.18) / 0.18));
          rotate = 0;
        } else {
          y = 394;
        }
      } else if (activeRound.includesSkippedLeading) {
        const skipColX = math.isThreeDigit ? COL_X[0] : COL_X[1];
        if (p < 0.2) {
          const t = p / 0.2;
          x = skipColX;
          y = 394 - Math.sin(t * Math.PI) * 232;
          rotate = -14 * Math.sin(t * Math.PI);
        } else if (p < 0.42) {
          const t = easeInOutCubic((p - 0.2) / 0.22);
          x = lerp(skipColX, targetColX, t);
          y = 394 - Math.sin(t * Math.PI) * 115;
        } else {
          x = targetColX;
          y = p < 0.65 ? 394 - Math.sin(((p - 0.42) / 0.23) * Math.PI) * 230 : 394;
        }
      } else if (isTensShiftTwoDigits) {
        x = targetColX + 24;
        y = 394;
        if (p >= 0.64) {
          armRightX = 18;
          armRightY = 2;
        }
      } else if (carryFirstQuotient) {
        const startX = idleAtOnes ? COL_X[2] : targetColX - 24;
        if (p < 0.22) {
          const t = easeOutCubic(p / 0.22);
          x = lerp(startX, targetColX, t);
          y = lerp(396, 108, t) - Math.sin(t * Math.PI) * 24;
          rotate = -10 * Math.sin(t * Math.PI);
          armLeftX = -10;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else if (p < 0.36) {
          const t = easeInOutCubic((p - 0.22) / 0.14);
          x = lerp(targetColX, targetColX + 18, t);
          y = lerp(108, 394, t);
          rotate = 0;
        } else {
          x = targetColX + 18;
          y = 394;
        }
      } else {
        x = lerp(targetColX - 24, targetColX, Math.min(1, p / 0.16));
        if (p < 0.18) {
          y = lerp(394, 174, easeOutCubic(p / 0.18));
          rotate = -12;
        } else if (p < 0.36) {
          y = lerp(174, 394, easeInOutCubic((p - 0.18) / 0.18));
          rotate = 0;
        } else {
          y = 394;
        }
      }
    } else if (k === 'round_next') {
      if (isTensShiftTwoDigits) {
        if (p < 0.12) {
          const t = easeOutCubic(p / 0.12);
          x = lerp(COL_X[1] + 24, targetColX + 16, t);
          y = lerp(394, 126, t);
          rotate = -8;
          armLeftX = -20;
          armLeftY = 4;
        } else if (p < 0.34) {
          const pullT = easeInOutCubic((p - 0.12) / 0.22);
          const digitY = lerp(132, activeLayout.incomingRemY, pullT);
          x = targetColX + 16;
          y = digitY - 8;
          rotate = 6;
          armLeftX = -22;
          armLeftY = 12;
        } else if (p < 0.44) {
          const t = easeInOutCubic((p - 0.34) / 0.1);
          x = lerp(targetColX + 16, targetColX + 24, t);
          y = lerp(activeLayout.incomingRemY - 8, 394, t);
        } else {
          x = targetColX + 24;
          y = 394;
        }
      } else if (p < 0.14) {
        // Climb up straight to top digit to grab it
        const t = easeOutCubic(p / 0.14);
        x = lerp(targetColX + 18, targetColX + 16, t);
        y = lerp(394, 126, t);
        rotate = -8;
        armLeftX = -20;
        armLeftY = 4;
      } else if (p < 0.44) {
        // Ride & pull digit smoothly down to incomingRemY
        const pullT = easeInOutCubic((p - 0.14) / 0.3);
        const digitY = lerp(132, activeLayout.incomingRemY, pullT);
        x = targetColX + 16;
        y = digitY - 8;
        rotate = 6;
        armLeftX = -22;
        armLeftY = 12;
      } else if (p < 0.54) {
        // Hop onto grass and stay still
        const t = easeInOutCubic((p - 0.44) / 0.1);
        x = lerp(targetColX + 16, targetColX + 24, t);
        y = lerp(activeLayout.incomingRemY - 8, 394, t);
      } else {
        x = targetColX + 24;
        y = 394;
      }
    } else if (k === 'bring_wait') {
      if (p < 0.22) {
        // Climb up to grab top ones digit (e.g. '7')
        const t = easeOutCubic(p / 0.22);
        x = lerp(targetColX + 18, targetColX + 16, t);
        y = lerp(394, 126, t);
        rotate = -8;
        armLeftX = -20;
        armLeftY = 4;
      } else if (p < 0.68) {
        // Pull top digit all the way down to incomingRemY
        const pullT = easeInOutCubic((p - 0.22) / 0.46);
        const digitY = lerp(132, activeLayout.incomingRemY, pullT);
        x = targetColX + 16;
        y = digitY - 8;
        rotate = 6;
        armLeftX = -22;
        armLeftY = 12;
      } else if (p < 0.84) {
        const t = easeInOutCubic((p - 0.68) / 0.16);
        x = lerp(targetColX + 16, targetColX + 24, t);
        y = lerp(activeLayout.incomingRemY - 8, 394, t);
      } else {
        x = targetColX + 24;
        y = 394;
      }
    } else if (k === 'middle_zero_trap' || k === 'ending_zero_trap') {
      x = targetColX + (p < 0.6 ? lerp(-24, 36, p / 0.6) : 36);
      y = 394 - Math.sin(clamp01(p / 0.6) * Math.PI) * 236;
      rotate = p < 0.6 ? -10 * Math.sin((p / 0.6) * Math.PI) : 14;
    } else if (k === 'middle_zero_siren' || k === 'ending_zero_siren') {
      if (p < 0.14) {
        const t = easeOutCubic(p / 0.14);
        x = lerp(304, targetColX + 22, t);
        y = 396;
        scaleX = 0.78;
        scaleY = 0.64;
      } else if (p < 0.38) {
        const t = easeOutCubic((p - 0.14) / 0.24);
        x = targetColX + 20;
        y = lerp(396, 152, t);
        rotate = -12 * t;
        armLeftX = -26;
        armLeftY = -14;
      } else if (p < 0.58) {
        const t = easeInOutCubic((p - 0.38) / 0.2);
        x = lerp(targetColX + 20, 304, t);
        y = lerp(152, 394, t);
        rotate = lerp(-12, 0, t);
      } else {
        x = 304;
        y = 394;
      }
    } else if (k === 'under_q_trap') {
      if (isThoughtCarryQ) {
        if (p < 0.24) {
          x = targetColX + 24;
          y = 394;
        } else if (p < 0.38) {
          const t = easeOutCubic((p - 0.24) / 0.14);
          x = lerp(targetColX + 24, targetColX + 12, t);
          y = lerp(394, 108, t);
          rotate = -10 * t;
          armLeftX = -12;
          armLeftY = -16;
          armRightX = 12;
          armRightY = -14;
        } else if (p < 0.52) {
          const t = easeInOutCubic((p - 0.38) / 0.14);
          x = lerp(targetColX + 12, targetColX + 24, t);
          y = lerp(108, 394, t);
          rotate = lerp(-10, 0, t);
        } else {
          x = targetColX + 24;
          y = 394;
        }
      } else {
        // Jollaman stays still on the grass while siren turns on & wrong remainder enlarges in red
        x = (isTensZeroRemTrap ? COL_X[Math.max(0, activeRound.colIdx - 1)] : targetColX) + 24;
        y = 394;
      }
    } else if (k === 'under_q_siren') {
      const trapX = isTensZeroRemTrap ? COL_X[Math.max(0, activeRound.colIdx - 1)] : targetColX;
      if (isUnifiedBlastUnderQ) {
        // 07 & 09 Pinpoint: Jollaman does NOT jump to bonk — stays on grass with stretchy fist, then carries card
        if (p < 0.46) {
          x = targetColX + 24;
          y = 394;
        } else if (p < 0.62) {
          const t = easeOutCubic((p - 0.46) / 0.16);
          x = lerp(targetColX + 24, targetColX + 54, t);
          y = lerp(394, 42, t);
          rotate = -10 * t;
          armLeftX = -24;
          armLeftY = 2;
        } else if (p < 0.78) {
          const t = easeInOutCubic((p - 0.62) / 0.16);
          x = lerp(targetColX + 54, targetColX + 30, t);
          y = lerp(42, 68, t);
          rotate = lerp(-12, 0, t);
          armLeftX = -28;
          armLeftY = 6;
        } else {
          const t = easeInOutCubic((p - 0.78) / 0.22);
          x = lerp(targetColX + 30, targetColX + 24, t);
          y = lerp(68, 394, t);
        }
      } else if (p < 0.11) {
        // High leap up to bonk the oversized wrong remainder!
        const t = easeOutCubic(p / 0.11);
        x = trapX + 24;
        y = lerp(394, Math.max(158, activeLayout.remY - 40), t);
        rotate = -12 * t;
        armLeftX = -26;
        armLeftY = -12;
      } else if (p < 0.22) {
        const t = easeInOutCubic((p - 0.11) / 0.11);
        x = trapX + 24;
        y = lerp(Math.max(158, activeLayout.remY - 40), 394, t);
        rotate = lerp(-12, 0, t);
      } else if (p < 0.5) {
        // Stay on grass while divisor blasts wrong remainder first, then wrong product!
        x = trapX + 24;
        y = 394;
      } else if (isTensZeroRemTrap) {
        // Hop up to restore 0 of divisor and 5 of dividend
        if (p < 0.68) {
          const t = easeOutCubic((p - 0.5) / 0.18);
          x = lerp(trapX + 24, 150, t);
          y = lerp(394, 168, t);
          rotate = -8 * t;
          armLeftX = -22;
          armLeftY = -6;
          armRightX = 22;
          armRightY = -6;
        } else {
          const t = easeInOutCubic((p - 0.68) / 0.32);
          x = lerp(150, targetColX + 24, t);
          y = lerp(168, 394, t);
          rotate = lerp(-8, 0, t);
        }
      } else if (p < 0.64) {
        // Leap up to upper-right diagonal above quotient holding the correct paper card
        const t = easeOutCubic((p - 0.5) / 0.14);
        x = lerp(targetColX + 24, targetColX + 54, t);
        y = lerp(394, 42, t);
        rotate = -10 * t;
        armLeftX = -24;
        armLeftY = 2;
      } else if (p < 0.8) {
        // Swoop diagonally downward-left to slap the card onto wrong quotient
        const t = easeInOutCubic((p - 0.64) / 0.16);
        x = lerp(targetColX + 54, targetColX + 30, t);
        y = lerp(42, 68, t);
        rotate = lerp(-12, 0, t);
        armLeftX = -28;
        armLeftY = 6;
      } else {
        // Hop smoothly back onto the grass
        const t = easeInOutCubic((p - 0.8) / 0.2);
        x = lerp(targetColX + 30, targetColX + 24, t);
        y = lerp(68, 394, t);
      }
    } else if (k === 'true_last_solve') {
      if (isUnifiedBlastUnderQ) {
        x = targetColX + 24;
        y = 394;
        rotate = 0;
        if (p >= 0.56) {
          armRightX = 18;
          armRightY = 2;
        }
      } else {
        x = targetColX + 24;
        y = p < 0.38 ? 394 - Math.sin((p / 0.38) * Math.PI) * 210 : 394;
        rotate = p < 0.38 ? -10 * Math.sin((p / 0.38) * Math.PI) : 0;
        if (p >= 0.72) {
          armRightX = 18;
          armRightY = 2;
        }
      }
    } else if (k === 'verify_gold') {
      if (isEndZeroDarkAlert) {
        scaleX = 0.78;
        scaleY = 0.78;
        if (p < 0.44) {
          x = 310;
          y = 376;
          armLeftX = -18;
          armLeftY = 8;
          armRightX = 18;
          armRightY = 8;
        } else if (p < 0.56) {
          const t = easeOutCubic((p - 0.44) / 0.12);
          x = lerp(310, COL_X[2] + 34, t);
          y = lerp(376, 44, t);
          rotate = -10 * t;
          armLeftX = -24;
          armLeftY = 2;
        } else if (p < 0.68) {
          const t = easeInOutCubic((p - 0.56) / 0.12);
          x = lerp(COL_X[2] + 34, COL_X[2] + 24, t);
          y = lerp(44, 68, t);
          rotate = lerp(-12, 0, t);
          armLeftX = -28;
          armLeftY = 6;
        } else if (p < 0.8) {
          const t = easeInOutCubic((p - 0.68) / 0.12);
          x = lerp(COL_X[2] + 24, 310, t);
          y = lerp(68, 376, t);
        } else {
          x = 310;
          y = 376 - Math.abs(Math.sin(((p - 0.8) / 0.2) * Math.PI * 2)) * 18;
        }
      } else {
        x = 310;
        y = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 18;
        scaleX = 0.78;
        scaleY = 0.78;
      }
    }

    return {
      x,
      y,
      rotate,
      scaleX,
      scaleY,
      armLeftX,
      armLeftY,
      armRightX,
      armRightY,
    };
  }, [activeRound, activeLayout.incomingRemY, activeLayout.remY, currentStep.kind, math.isThreeDigit, math.divisor, p, trapMode, idleAtOnes, carryFirstQuotient, isThoughtCarryQ, isUnifiedBlastUnderQ, isTensShiftTwoDigits, isEndZeroDarkAlert]);

  // Bracket geometry: spans active digits cleanly
  const bracketLeftX = math.isThreeDigit ? 112 : 172;
  const bracketRightX = 304;

  // Finale celebration badge Y placement (shown only when remainder === 0)
  const goldCardY = maxSubSlot >= 2 ? 404 : maxSubSlot === 1 ? 338 : 264;
  const cameraPanY =
    currentStep.kind === 'verify_gold' && math.remainder === 0 && maxSubSlot >= 2
      ? lerp(0, -22, easeOutCubic(Math.min(1, p / 0.25)))
      : 0;

  // Divisor lunge offset: disabled for 07/09 unified blast where divisor stays completely still
  const divisorBlastTransform = useMemo(() => {
    if (currentStep.kind !== 'under_q_siren' || isUnifiedBlastUnderQ) return { dx: 0, dy: 0, scale: 1 };
    const isTwoDigitDiv = math.divisor >= 10;
    const divX = math.isThreeDigit
      ? isTwoDigitDiv
        ? 70
        : DIVISOR_X
      : isTwoDigitDiv
      ? 128
      : DIVISOR_X + 60;
    const trapCol = isTensZeroRemTrap ? Math.max(0, activeRound.colIdx - 1) : activeRound.colIdx;
    const hit1Dx = COL_X[trapCol] - (isTwoDigitDiv ? 42 : 28) - divX;
    const hit1Dy = activeLayout.remY - 14 - 122;
    const hit2Dx = COL_X[trapCol] - (isTwoDigitDiv ? 52 : 42) - divX;
    const hit2Dy = activeLayout.prodY - 14 - 122;

    if (p < 0.06) {
      const t = easeOutCubic(p / 0.06);
      return { dx: lerp(0, -12, t), dy: 0, scale: 1.38 };
    }
    if (p < 0.16) {
      // Strike #1: smash wrong remainder
      const t = easeOutCubic((p - 0.06) / 0.1);
      return { dx: lerp(-12, hit1Dx, t), dy: lerp(0, hit1Dy, t), scale: 1.38 };
    }
    if (p < 0.25) {
      // Windup slightly between remainder and product
      const t = easeInOutCubic((p - 0.16) / 0.09);
      return { dx: lerp(hit1Dx, hit2Dx - 32, t), dy: lerp(hit1Dy, hit2Dy - 8, t), scale: 1.32 };
    }
    if (p < 0.35) {
      // Strike #2: smash wrong product
      const t = easeOutCubic((p - 0.25) / 0.1);
      return { dx: lerp(hit2Dx - 32, hit2Dx, t), dy: lerp(hit2Dy - 8, hit2Dy, t), scale: 1.32 };
    }
    if (p < 0.5) {
      // Return home cleanly
      const t = easeInOutCubic((p - 0.35) / 0.15);
      return { dx: lerp(hit2Dx, 0, t), dy: lerp(hit2Dy, 0, t), scale: lerp(1.32, 1, t) };
    }
    return { dx: 0, dy: 0, scale: 1 };
  }, [currentStep.kind, p, math.isThreeDigit, math.divisor, activeRound.colIdx, activeLayout.remY, activeLayout.prodY, isUnifiedBlastUnderQ, isTensZeroRemTrap]);

  // Shatter shards for Siren steps
  const sirenShards = useMemo(() => {
    if (!isSirenStep) return [];
    const dirs = [
      { vx: 58, vy: -44, rot: 160 },
      { vx: 92, vy: -28, rot: 210 },
      { vx: 44, vy: 28, rot: 140 },
      { vx: 78, vy: 18, rot: 240 },
      { vx: 18, vy: -58, rot: 120 },
      { vx: 32, vy: 42, rot: -110 },
    ];
    const originX =
      currentStep.kind === 'order_trap'
        ? COL_X[2]
        : currentStep.kind === 'leading_skip_trap'
        ? COL_X[0]
        : isTensZeroRemTrap
        ? COL_X[Math.max(0, activeRound.colIdx - 1)]
        : COL_X[activeRound.colIdx];

    if (currentStep.kind === 'under_q_siren') {
      const shards: { id: string; x: number; y: number; rot: number; opacity: number }[] = [];
      if (isUnifiedBlastUnderQ) {
        if (p >= 0.22 && p < 0.56) {
          const t = clamp01((p - 0.22) / 0.32);
          dirs.forEach((d, idx) => {
            if (!isThoughtCarryOverQ) {
              shards.push({
                id: `s5-${idx}`,
                x: originX + d.vx * t,
                y: activeLayout.remY - 12 + d.vy * t + 36 * t * t,
                rot: d.rot * t,
                opacity: 1 - t,
              });
            }
            shards.push({
              id: `s12-${idx}`,
              x: originX - 18 + d.vx * t,
              y: activeLayout.prodY - 12 + d.vy * t + 36 * t * t,
              rot: d.rot * t,
              opacity: 1 - t,
            });
          });
        }
        return shards;
      }
      if (p >= 0.16 && p < 0.5) {
        const t = clamp01((p - 0.16) / 0.32);
        dirs.forEach((d, idx) =>
          shards.push({
            id: `s5-${idx}`,
            x: originX + d.vx * t,
            y: activeLayout.remY - 12 + d.vy * t + 36 * t * t,
            rot: d.rot * t,
            opacity: 1 - t,
          })
        );
      }
      if (p >= 0.35 && p < 0.68) {
        const t = clamp01((p - 0.35) / 0.32);
        dirs.forEach((d, idx) =>
          shards.push({
            id: `s12-${idx}`,
            x: originX - 18 + d.vx * t,
            y: activeLayout.prodY - 12 + d.vy * t + 36 * t * t,
            rot: d.rot * t,
            opacity: 1 - t,
          })
        );
      }
      return shards;
    }

    if (currentStep.kind === 'leading_skip_move_trap') {
      return [];
    }

    if (currentStep.kind === 'skip_sub_trap') {
      if (p < 0.62 || p > 0.9) return [];
      const t = clamp01((p - 0.62) / 0.28);
      const nextColX = COL_X[Math.min(2, activeRound.colIdx + 1)];
      return dirs.map((d, idx) => ({
        id: `ss-${idx}`,
        x: nextColX + d.vx * 0.65 * t,
        y: activeLayout.remY - 12 + d.vy * 0.65 * t + 28 * t * t,
        rot: d.rot * t,
        opacity: 1 - t,
      }));
    }

    if (currentStep.kind === 'order_trap' || currentStep.kind === 'leading_skip_trap') {
      if (p < 0.6 || p > 0.94) return [];
      const t = clamp01((p - 0.6) / 0.34);
      return dirs.map((d, idx) => ({
        id: `ot-${idx}`,
        x: originX + d.vx * t,
        y: 76 + d.vy * t + 38 * t * t,
        rot: d.rot * t,
        opacity: 1 - t,
      }));
    }

    if (p < 0.42) return [];
    const t = clamp01((p - 0.42) / 0.45);
    return dirs.map((d, idx) => ({
      id: `sz-${idx}`,
      x: originX + d.vx * t,
      y: 76 + d.vy * t + 38 * t * t,
      rot: d.rot * t,
      opacity: 1 - t,
    }));
  }, [isSirenStep, p, activeRound.colIdx, currentStep.kind, activeLayout.remY, activeLayout.prodY]);

  // Stretchy Bonk Fist + Impact Star visual (꿀밤 액션) across every trap video except 01
  const bonkVisual = useMemo(() => {
    const k = currentStep.kind;
    let startP = 0;
    let endP = 0;
    let tx = COL_X[activeRound.colIdx];
    let ty = 74;

    if (k === 'order_trap') {
      startP = 0.5;
      endP = 0.72;
      tx = COL_X[2];
      ty = 78;
    } else if (k === 'leading_skip_trap') {
      startP = 0.5;
      endP = 0.72;
      tx = COL_X[0];
      ty = 78;
    } else if (k === 'leading_skip_move_trap') {
      startP = 0.34;
      endP = 0.52;
      tx = math.divisor >= 10 ? COL_X[1] : math.isThreeDigit ? COL_X[0] : COL_X[1];
      ty = 78;
    } else if (k === 'skip_sub_trap') {
      startP = 0.56;
      endP = 0.74;
      tx = COL_X[Math.min(2, activeRound.colIdx + 1)];
      ty = activeLayout.remY - 10;
    } else if (k === 'under_q_siren') {
      startP = isUnifiedBlastUnderQ ? 0.08 : 0.04;
      endP = isUnifiedBlastUnderQ ? 0.3 : 0.22;
      tx = COL_X[isTensZeroRemTrap ? Math.max(0, activeRound.colIdx - 1) : activeRound.colIdx];
      ty = isThoughtCarryOverQ ? activeLayout.prodY - 10 : activeLayout.remY - 10;
    } else if (k === 'middle_zero_siren' || k === 'ending_zero_siren') {
      startP = 0.24;
      endP = 0.48;
      tx = COL_X[activeRound.colIdx];
      ty = 74;
    } else {
      return null;
    }

    if (p < startP || p > endP) return null;
    const localT = clamp01((p - startP) / (endP - startP));
    const punchCurve = Math.sin(localT * Math.PI);
    const armOriginX = jollaState.x - 10;
    const armOriginY = jollaState.y - 6;
    const fistX = lerp(armOriginX, tx, Math.min(1, punchCurve * 1.25));
    const fistY = lerp(armOriginY, ty, Math.min(1, punchCurve * 1.25));
    const impactScale = localT >= 0.35 && localT <= 0.85 ? 0.8 + Math.sin(((localT - 0.35) / 0.5) * Math.PI) * 0.55 : 0;

    return {
      armOriginX,
      armOriginY,
      fistX,
      fistY,
      tx,
      ty,
      impactScale,
    };
  }, [currentStep.kind, p, activeRound.colIdx, activeLayout.remY, activeLayout.prodY, jollaState.x, jollaState.y, math.isThreeDigit, math.divisor, isUnifiedBlastUnderQ, isThoughtCarryOverQ, isTensZeroRemTrap]);

  // Helper to render quotient digits up to completedRounds
  const visibleQuotientRounds = useMemo(() => {
    const out: {
      colIdx: 0 | 1 | 2;
      digit: number;
      tone: DivRoundTone;
      isBrickZero: boolean;
      popScale: number;
      isPast: boolean;
    }[] = [];
    for (let i = 0; i < math.rounds.length; i++) {
      const r = math.rounds[i];
      const rLayout = roundLayouts[i];
      const isBeforeCurrent = i < currentStep.roundIdx;
      const firstSettleP = isTensShiftTwoDigits
        ? 0
        : carryFirstQuotient && !r.includesSkippedLeading
        ? 0.22
        : 0.36;
      const roundNextQSettleP = isTensShiftTwoDigits ? 0.68 : 0.58;
      const isCurrentSolved =
        (currentStep.kind === 'skip_sub_trap' && i === 0 && p >= 0.14) ||
        (currentStep.kind === 'round_first' &&
          i === 0 &&
          (isTensShiftTwoDigits || trapMode === 'leading_skip_move' || trapMode === 'skip_subtract_bring' || p >= firstSettleP)) ||
        (currentStep.kind === 'calm_solve' && i === 0) ||
        (currentStep.kind === 'round_next' && i === currentStep.roundIdx && p >= roundNextQSettleP) ||
        (currentStep.kind === 'under_q_siren' && i === currentStep.roundIdx && p >= 0.78) ||
        (currentStep.kind === 'true_last_solve' && i === currentStep.roundIdx) ||
        ((currentStep.kind === 'middle_zero_siren' || currentStep.kind === 'ending_zero_siren') &&
          i === currentStep.roundIdx &&
          p >= 0.72) ||
        (currentStep.kind === 'verify_gold' &&
          (!isEndZeroDarkAlert || !r.isEndingZero || p >= 0.68));

      if (isBeforeCurrent || isCurrentSolved) {
        const animNow =
          (currentStep.kind === 'skip_sub_trap' && i === 0 && p >= 0.14 && p < 0.32) ||
          (currentStep.kind === 'round_first' &&
            i === 0 &&
            !isTensShiftTwoDigits &&
            trapMode !== 'leading_skip_move' &&
            trapMode !== 'skip_subtract_bring' &&
            p >= firstSettleP &&
            p < firstSettleP + 0.2) ||
          (currentStep.kind === 'round_next' && i === currentStep.roundIdx && p >= roundNextQSettleP && p < roundNextQSettleP + 0.18) ||
          (currentStep.kind === 'under_q_siren' && i === currentStep.roundIdx && p >= 0.78 && p < 0.94) ||
          (currentStep.kind === 'verify_gold' &&
            isEndZeroDarkAlert &&
            r.isEndingZero &&
            p >= 0.68 &&
            p < 0.84);
        const startAt =
          currentStep.kind === 'skip_sub_trap'
            ? 0.14
            : currentStep.kind === 'round_next'
            ? roundNextQSettleP
            : currentStep.kind === 'under_q_siren'
            ? 0.78
            : currentStep.kind === 'verify_gold'
            ? 0.68
            : firstSettleP;
        const popT = animNow ? clamp01((p - startAt) / 0.18) : 1;
        out.push({
          colIdx: r.colIdx,
          digit: r.quotientDigit,
          tone: r.tone,
          isBrickZero: Boolean(rLayout && (r.isMiddleZero || r.isEndingZero)),
          popScale: animNow ? 1 + Math.sin(popT * Math.PI) * 0.28 : 1,
          isPast: isBeforeCurrent,
        });
      }
    }
    return out;
  }, [math.rounds, roundLayouts, currentStep.roundIdx, currentStep.kind, p, trapMode, carryFirstQuotient, isTensShiftTwoDigits, isEndZeroDarkAlert]);

  return (
    <div
      className={
        bareStage
          ? 'w-full h-full flex items-center justify-center'
          : isModal
          ? 'w-full flex flex-col items-center'
          : 'min-h-screen bg-slate-100 text-slate-900 pb-6'
      }
    >
      {/* Top Studio Header (non-modal standalone editor only) */}
      {!isModal && !bareStage && (
        <div className="bg-white border-b-2 border-slate-900 sticky top-0 z-20">
          <div className="max-w-xl mx-auto px-3 py-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                cartoonAudio.unlock();
                onClose();
              }}
              className="h-8 px-2.5 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{closeLabel}</span>
            </button>

            <div className="text-center min-w-0">
              <h2 className="font-game text-sm sm:text-base text-slate-900 truncate">
                {lockedLessonTitle
                  ? lockedLessonTitle
                  : `나눗셈 바이블 극장 · ${math.dividend}÷${math.divisor}`}
              </h2>
            </div>

            <div className="flex items-center gap-1 shrink-0">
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
                aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
                className={`h-8 px-2 border-2 border-slate-900 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                  soundEnabled ? 'bg-amber-300 text-slate-900' : 'bg-white text-slate-500'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{soundEnabled ? '소리' : '음소거'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSlowMode((prev) => !prev)}
                aria-label="배속 전환"
                className={`h-8 px-2 border-2 border-slate-900 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                  slowMode ? 'bg-blue-600 text-white' : 'bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>{slowMode ? '느림' : '보통'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div
        className={
          bareStage
            ? 'w-full h-full flex items-center justify-center'
            : isModal
            ? 'w-full flex flex-col items-center gap-1.5'
            : 'max-w-xl mx-auto px-3 pt-2.5 pb-3 flex flex-col items-center gap-2.5'
        }
        style={
          isModal && !bareStage
            ? { width: 'min(390px, calc((100dvh - 88px) * 0.75), calc(100vw - 20px))' }
            : undefined
        }
      >
        {!isModal && !bareStage && lockedLessonTitle && lessonBadge && (
          <div className="w-full max-w-[390px] text-center text-[11.5px] font-bold text-emerald-800 tracking-tight">
            {lessonBadge}
          </div>
        )}
        {!isModal && !bareStage && !lockedLessonTitle && (
          <div className="w-full max-w-[390px] border-2 border-slate-900 bg-white p-2 space-y-1.5">
            <div className="grid grid-cols-3 gap-1">
              {DIV_BIBLE_PRESETS.map((preset) => {
                const active = dividend === preset.dividend && divisor === preset.divisor;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectPreset(preset.dividend, preset.divisor)}
                    className={`py-1 px-1.5 border-2 text-center cursor-pointer transition-colors ${
                      active
                        ? 'border-slate-900 bg-emerald-300 text-slate-900'
                        : 'border-slate-300 bg-slate-50 hover:border-slate-900 text-slate-800'
                    }`}
                  >
                    <div className="font-mono-num text-[11px] font-bold">{preset.label}</div>
                    <div className="text-[9px] text-slate-700 truncate">{preset.tierTag}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-1.5 pt-1 border-t border-slate-200">
              <span className="text-[11px] font-bold text-slate-600">직접 입력:</span>
              <input
                type="number"
                min={10}
                max={999}
                aria-label="나누어지는 수 (10~999)"
                value={dividend}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val)) {
                    pendingSeekProgressRef.current = 0;
                    animProgressRef.current = 0;
                    setDividend(Math.max(10, Math.min(999, Math.floor(val))));
                    setStepIdx(0);
                  }
                }}
                className="w-14 h-7 px-1 text-center border-2 border-slate-900 font-mono-num font-bold text-xs bg-white"
              />
              <span className="font-bold text-sm text-slate-900">÷</span>
              <input
                type="number"
                min={2}
                max={99}
                aria-label="나누는 수 (2~99)"
                value={divisor}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val)) {
                    pendingSeekProgressRef.current = 0;
                    animProgressRef.current = 0;
                    setDivisor(Math.max(2, Math.min(99, Math.floor(val))));
                    setStepIdx(0);
                  }
                }}
                className="w-12 h-7 px-1 text-center border-2 border-slate-900 font-mono-num font-bold text-xs bg-white"
              />
            </div>
          </div>
        )}

        {/* 3:4 Portrait Division Bible Canvas — Tap anywhere to toggle Play/Pause */}
        <div
          role={bareStage ? undefined : 'button'}
          tabIndex={bareStage ? undefined : 0}
          aria-label={bareStage ? undefined : isPlaying ? '화면 눌러 일시정지' : '화면 눌러 재생'}
          onClick={bareStage ? undefined : handleToggleStagePlay}
          onKeyDown={
            bareStage
              ? undefined
              : (e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleToggleStagePlay();
                  }
                }
          }
          className={
            bareStage
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-sky-300'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-sky-300 cursor-pointer touch-manipulation focus:outline-none'
          }
        >
          {!isPlaying && !bareStage && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-950/15">
              <div className="w-14 h-14 rounded-full bg-slate-950/70 border-2 border-white text-white flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
            </div>
          )}
          <svg
            viewBox="0 0 360 480"
            className="w-full h-full block select-none"
            role="img"
            aria-label={`${math.dividend} 나누기 ${math.divisor} 나눗셈 바이블 애니메이션`}
          >
            <defs>
              <linearGradient id="divbible-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="divbible-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#divbible-night)' : 'url(#divbible-sky)'}
            />

            {isChampion && (
              <g opacity="0.35">
                <polygon points="180,220 0,0 70,0" fill="#332C14" />
                <polygon points="180,220 135,0 225,0" fill="#332C14" />
                <polygon points="180,220 290,0 360,0" fill="#332C14" />
                <polygon points="180,220 360,110 360,210" fill="#332C14" />
                <polygon points="180,220 0,110 0,210" fill="#332C14" />
              </g>
            )}

            {!isChampion && (
              <g fill="#FFFFFF" opacity="0.72">
                <ellipse cx="64" cy="64" rx="30" ry="13" />
                <ellipse cx="86" cy="58" rx="20" ry="11" />
                <ellipse cx="294" cy="60" rx="32" ry="14" />
                <ellipse cx="316" cy="66" rx="20" ry="10" />
              </g>
            )}

            {!bareStage && (
              <g>
                <text
                  x="332"
                  y="24"
                  textAnchor="end"
                  className="font-mono-num font-bold"
                  fontSize="10.5"
                  fill={isChampion ? '#94A3B8' : '#0369A1'}
                >
                  haebolclass
                </text>
                <g transform="translate(343, 19) scale(0.3)">
                  <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
                  <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
                  <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
                </g>
              </g>
            )}

            {/* Green Grass Hill */}
            <path
              d="M 0 398 Q 100 384 200 395 T 360 388 L 360 480 L 0 480 Z"
              fill={isChampion ? '#1E293B' : '#4ADE80'}
            />
            <path
              d="M 0 412 Q 150 402 360 410 L 360 480 L 0 480 Z"
              fill={isChampion ? '#0F172A' : '#22C55E'}
            />

            {/* Main Vertical Division Stage (pan slightly upward during Gold Finale on 3-row problems) */}
            <g transform={`translate(0, ${cameraPanY})`}>
              {/* Place-Value Rails & Headers (백, 십, 일 / H, T, O) */}
              {(globalEnglish ? (['H', 'T', 'O'] as const) : (['백', '십', '일'] as const)).map((label, idx) => {
                if (idx === 0 && !math.isThreeDigit) return null;
                const isActiveCol =
                  currentStep.kind !== 'idle' &&
                  currentStep.kind !== 'setup_from_horizontal' &&
                  currentStep.kind !== 'col_shift_hund_trap' &&
                  !(currentStep.kind === 'col_shift_tens_trap' && p < (isDirectTensShift ? 0.86 : 0.78)) &&
                  !(currentStep.kind === 'col_shift_ones_to_tens_trap' && p < 0.84) &&
                  !isPullingDigitNow &&
                  activeRound.colIdx === idx &&
                  !isChampion;
                return (
                  <g key={label}>
                    <line
                      x1={COL_X[idx]}
                      y1="46"
                      x2={COL_X[idx]}
                      y2="412"
                      stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.52)'}
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={COL_X[idx]}
                      y="38"
                      textAnchor="middle"
                      className="font-game"
                      fontSize="11"
                      fill={
                        isChampion
                          ? '#FDE047'
                          : isActiveCol
                          ? TONE_COLOR[activeRound.tone]
                          : '#334155'
                      }
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* 10카드 (600÷25): Soft Blue Shading on 25 and 60 after 2 moves to tens place */}
              {isTensShiftTwoDigits &&
                ((currentStep.kind === 'col_shift_ones_to_tens_trap' && p >= 0.7) ||
                  currentStep.kind === 'round_first') && (() => {
                  const shadeOpacity =
                    currentStep.kind === 'col_shift_ones_to_tens_trap'
                      ? easeOutCubic(clamp01((p - 0.7) / 0.1))
                      : 1;
                  return (
                    <g opacity={shadeOpacity}>
                      <rect
                        x="45"
                        y="101"
                        width="50"
                        height="40"
                        rx="7"
                        fill="rgba(59, 130, 246, 0.24)"
                        stroke="#60A5FA"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="130"
                        y="101"
                        width="104"
                        height="40"
                        rx="7"
                        fill="rgba(59, 130, 246, 0.24)"
                        stroke="#60A5FA"
                        strokeWidth="1.6"
                      />
                    </g>
                  );
                })()}

              {/* Division Bracket ')' & Roof Bar */}
              <path
                d={`M ${bracketLeftX - 8} 142 Q ${bracketLeftX + 12} 118 ${bracketLeftX + 2} 95 L ${bracketRightX} 95`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d={`M ${bracketLeftX - 8} 142 Q ${bracketLeftX + 12} 118 ${bracketLeftX + 2} 95 L ${bracketRightX} 95`}
                fill="none"
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="3.6"
                strokeLinecap="round"
              />

              {/* Divisor + tiny '단' label for 1-digit divisors (hidden during setup_from_horizontal until dragged in at p=0.84!) */}
              {(() => {
                const isSetup = currentStep.kind === 'setup_from_horizontal';
                if (isSetup && p < 0.84) return null;
                const setupDivPop =
                  isSetup && p >= 0.84 && p < 0.96
                    ? 1 + Math.sin(((p - 0.84) / 0.12) * Math.PI) * 0.24
                    : 1;
                const isTwoDigitDiv = math.divisor >= 10;
                const divX = math.isThreeDigit
                  ? isTwoDigitDiv
                    ? 70
                    : DIVISOR_X
                  : isTwoDigitDiv
                  ? 128
                  : DIVISOR_X + 60;
                const effectiveScale =
                  currentStep.kind === 'under_q_siren'
                    ? divisorBlastTransform.scale
                    : isTrapAlertOn
                    ? trapAlertScale
                    : activeWorkFlash.active
                    ? activeWorkFlash.scale
                    : setupDivPop;
                const divColor = isChampion
                  ? GOLD_SUM
                  : isPullingDigitNow || currentStep.kind === 'idle' || isSetup
                  ? INK
                  : isTrapAlertOn
                  ? RED_WARN
                  : TONE_COLOR[activeRound.tone];
                return (
                  <g
                    transform={`translate(${divisorBlastTransform.dx}, ${divisorBlastTransform.dy}) scale(${effectiveScale})`}
                    style={{ transformOrigin: `${divX}px 122px` }}
                  >
                    <text
                      x={divX}
                      y="132"
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize={isTwoDigitDiv ? '34' : '38'}
                      fill={divColor}
                      stroke={isChampion ? INK : '#FFFFFF'}
                      strokeWidth="5.5"
                      paintOrder="stroke"
                    >
                      {math.divisor}
                    </text>
                    {!isTwoDigitDiv && (
                      <text
                        x={divX + 15}
                        y="132"
                        textAnchor="start"
                        className="font-game"
                        fontSize="9"
                        fill={isChampion ? '#FDE047' : isTrapAlertOn ? RED_WARN : '#334155'}
                        stroke={isChampion ? INK : '#FFFFFF'}
                        strokeWidth="2.4"
                        paintOrder="stroke"
                      >
                        단
                      </text>
                    )}
                  </g>
                );
              })()}

              {/* Top Dividend Digits (hidden during setup_from_horizontal until dragged in at p=0.44!) */}
              {math.digitsDividend.map((d, idx) => {
                if (d === null) return null;
                const isSetup = currentStep.kind === 'setup_from_horizontal';
                if (isSetup && p < 0.44) return null;
                const setupPop =
                  isSetup && p >= 0.44 && p < 0.56
                    ? 1 + Math.sin(((p - 0.44) / 0.12) * Math.PI) * 0.22
                    : 1;
                const isLeadBounce =
                  currentStep.kind === 'round_first' &&
                  activeRound.includesSkippedLeading &&
                  idx === (math.isThreeDigit ? 0 : 1) &&
                  p < 0.25;
                const yOff = isLeadBounce ? -Math.sin((p / 0.25) * Math.PI) * 10 : 0;
                return (
                  <text
                    key={`dd-${idx}`}
                    x={COL_X[idx]}
                    y={132 + yOff}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="38"
                    fill={isChampion ? '#F8FAFC' : INK}
                    stroke={isChampion ? INK : '#FFFFFF'}
                    strokeWidth="5.5"
                    paintOrder="stroke"
                    style={
                      setupPop !== 1
                        ? {
                            transform: `scale(${setupPop})`,
                            transformOrigin: `${COL_X[idx]}px 120px`,
                          }
                        : undefined
                    }
                  >
                    {d}
                  </text>
                );
              })}

              {/* Dragged Dividend / Divisor carried by J-man during setup_from_horizontal */}
              {currentStep.kind === 'setup_from_horizontal' && p >= 0.16 && p < 0.44 && (() => {
                const t = easeInOutCubic((p - 0.16) / 0.28);
                const midBracketX = math.isThreeDigit ? COL_X[1] : (COL_X[1] + COL_X[2]) / 2;
                const dx = lerp(56, midBracketX, t);
                const dy = lerp(43, 132, t);
                return (
                  <text
                    x={dx}
                    y={dy}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="34"
                    fill="#2563EB"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                    paintOrder="stroke"
                  >
                    {math.dividend}
                  </text>
                );
              })()}
              {currentStep.kind === 'setup_from_horizontal' && p >= 0.56 && p < 0.84 && (() => {
                const t = easeInOutCubic((p - 0.56) / 0.28);
                const divX = math.isThreeDigit ? DIVISOR_X : DIVISOR_X + 60;
                const dx = lerp(120, divX, t);
                const dy = lerp(43, 132, t);
                return (
                  <text
                    x={dx}
                    y={dy}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="34"
                    fill="#059669"
                    stroke="#FFFFFF"
                    strokeWidth="5"
                    paintOrder="stroke"
                  >
                    {math.divisor}
                  </text>
                );
              })()}

              {/* ROTATING RED SIREN (when middle-0, ending-0, under-q, or 10카드 dark ending alert fires!) */}
              {showSirenVisual && (() => {
                const spinRad = p * Math.PI * 10;
                const sweepX = Math.sin(spinRad) * 26;
                const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
                const renderSiren = (sx: number, sy: number, key: string) => (
                  <g key={key} transform={`translate(${sx}, ${sy})`}>
                    <g opacity={blinkOn ? 0.92 : 0.45}>
                      <polygon points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`} fill="#EF4444" opacity="0.48" />
                      <polygon points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`} fill="#FCA5A5" opacity="0.35" />
                      <line x1={sweepX * 0.7} y1="-15" x2={sweepX * 1.15} y2={sweepUp - 4} stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                      <line x1="0" y1="-24" x2="0" y2="-35" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                    <path
                      d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z"
                      fill={blinkOn ? '#EF4444' : '#B91C1C'}
                      stroke={INK}
                      strokeWidth="2.4"
                    />
                    <ellipse
                      cx={Math.sin(spinRad) * 5}
                      cy="-10"
                      rx="3.2"
                      ry="5.2"
                      fill="#FEF08A"
                      opacity={0.9}
                    />
                    <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                  </g>
                );

                if (isEndZeroDarkAlert && currentStep.kind === 'verify_gold') {
                  return (
                    <g>
                      {renderSiren(40, 78, 'siren-left')}
                      {renderSiren(320, 78, 'siren-right')}
                    </g>
                  );
                }
                return renderSiren(52, 84, 'siren-single');
              })()}

              {/* Completed Quotient Digits on Roof (y=84) */}
              {visibleQuotientRounds.map((qItem) => {
                if (qItem.isBrickZero) {
                  const animDrop =
                    (currentStep.kind === 'middle_zero_siren' ||
                      currentStep.kind === 'ending_zero_siren') &&
                    qItem.colIdx === activeRound.colIdx &&
                    p >= 0.72 &&
                    p < 0.96;
                  const dropY = animDrop ? lerp(28, 72, easeOutCubic((p - 0.72) / 0.24)) : 72;
                  return (
                    <g
                      key={`qbrick-${qItem.colIdx}`}
                      transform={`translate(${COL_X[qItem.colIdx]}, ${dropY}) scale(${qItem.popScale})`}
                    >
                      <rect
                        x="-17"
                        y="-15"
                        width="34"
                        height="30"
                        rx="5"
                        fill={isChampion ? '#FEF08A' : isPullingDigitNow ? '#E2E8F0' : '#FEE2E2'}
                        stroke={isChampion ? '#CA8A04' : isPullingDigitNow ? INK : RED_WARN}
                        strokeWidth="2.6"
                      />
                      <text
                        x="0"
                        y="10"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="26"
                        fill={isChampion ? '#92400E' : isPullingDigitNow ? INK : RED_WARN}
                      >
                        0
                      </text>
                    </g>
                  );
                }

                const qFill = isChampion
                  ? GOLD_SUM
                  : isPullingDigitNow || qItem.isPast
                  ? INK
                  : TONE_COLOR[qItem.tone];

                return (
                  <text
                    key={`q-${qItem.colIdx}`}
                    x={COL_X[qItem.colIdx]}
                    y="84"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="36"
                    fill={qFill}
                    stroke={isChampion ? INK : '#FFFFFF'}
                    strokeWidth="5"
                    paintOrder="stroke"
                    style={{
                      transform: `scale(${qItem.popScale})`,
                      transformOrigin: `${COL_X[qItem.colIdx]}px 72px`,
                    }}
                  >
                    {qItem.digit}
                  </text>
                );
              })}

              {/* Carried First Quotient Digit for 09 & 10 (e.g. '2' carried up to tens place) */}
              {currentStep.kind === 'round_first' &&
                carryFirstQuotient &&
                !activeRound.includesSkippedLeading &&
                p < 0.22 && (() => {
                  const startX = idleAtOnes ? COL_X[2] : COL_X[activeRound.colIdx] - 24;
                  const t = easeOutCubic(p / 0.22);
                  return (
                    <text
                      x={lerp(startX, COL_X[activeRound.colIdx], t)}
                      y={lerp(350, 84, t)}
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="36"
                      fill={TONE_COLOR[activeRound.tone]}
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      paintOrder="stroke"
                    >
                      {activeRound.quotientDigit}
                    </text>
                  );
                })()}

              {/* Misplaced Wrong Quotient for order_trap (ones col) or leading_skip_trap (skipped hundreds col) */}
              {(currentStep.kind === 'order_trap' || currentStep.kind === 'leading_skip_trap') &&
                currentStep.wrongQuotient !== undefined &&
                p >= 0.22 &&
                p < 0.8 && (() => {
                  const trapColX = currentStep.kind === 'order_trap' ? COL_X[2] : COL_X[0];
                  const shakeX = p >= 0.54 && p < 0.6 ? Math.sin(p * 110) * 3.5 : 0;
                  const flyT = p >= 0.6 ? clamp01((p - 0.6) / 0.2) : 0;
                  const dx = shakeX + flyT * 140;
                  const dy = -flyT * 60 + flyT * flyT * 32;
                  const rot = flyT * 48;
                  const op = clamp01(1 - flyT * 1.15);
                  return (
                    <g
                      opacity={op}
                      transform={`translate(${dx}, ${dy}) rotate(${rot})`}
                      style={{ transformOrigin: `${trapColX}px 74px` }}
                    >
                      <text
                        x={trapColX}
                        y="84"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={p >= 0.3 ? RED_WARN : '#EA580C'}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                      >
                        {currentStep.wrongQuotient}
                      </text>
                      {p >= 0.3 && (
                        <g transform={`translate(${trapColX + 16}, 54)`}>
                          <circle cx="0" cy="0" r="9" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
                          <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                            ×
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

              {/* leading_skip_move_trap: write q on wrong tens place -> siren + bonk + "N 안에 M는 못 들어가요!" -> J-man moves q to ones place! */}
              {currentStep.kind === 'leading_skip_move_trap' &&
                currentStep.wrongQuotient !== undefined &&
                p >= 0.13 && (() => {
                  const skipColX =
                    math.divisor >= 10 ? COL_X[1] : math.isThreeDigit ? COL_X[0] : COL_X[1];
                  const destColX = COL_X[activeRound.colIdx];
                  const firstDigit =
                    activeRound.skippedLeadingDigit ??
                    (math.digitsDividend[math.isThreeDigit ? 0 : 1] ?? 1);
                  const subjectParticle = [0, 1, 3, 6, 7, 8].includes(math.divisor % 10) ? '은' : '는';
                  const moveT = p < 0.67 ? 0 : p < 0.86 ? easeInOutCubic((p - 0.67) / 0.19) : 1;
                  const curX = lerp(skipColX, destColX, moveT);
                  const shakeX = p >= 0.38 && p < 0.48 ? Math.sin(p * 110) * 3 : 0;
                  const popScale =
                    p >= 0.86 && p < 0.96
                      ? 1 + Math.sin(((p - 0.86) / 0.1) * Math.PI) * 0.24
                      : 1;
                  const qFill =
                    p < 0.26
                      ? '#EA580C'
                      : p < 0.67
                      ? RED_WARN
                      : p < 0.86
                      ? '#7C3AED'
                      : TONE_COLOR[activeRound.tone];

                  return (
                    <g>
                      <text
                        x={curX + shakeX}
                        y="84"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={qFill}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                        style={
                          popScale !== 1
                            ? {
                                transform: `scale(${popScale})`,
                                transformOrigin: `${curX}px 72px`,
                              }
                            : undefined
                        }
                      >
                        {currentStep.wrongQuotient}
                      </text>
                      {p >= 0.26 && p < 0.64 && (
                        <g transform={`translate(${skipColX + 16}, 54)`}>
                          <circle cx="0" cy="0" r="9" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
                          <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                            ×
                          </text>
                        </g>
                      )}
                      {p >= 0.26 && p < 0.86 && (
                        <g transform="translate(166, 28)">
                          <rect x="0" y="0" width="178" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
                          <polygon points="42,26 50,26 46,33" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="1.8" />
                          <text x="89" y="16.5" textAnchor="middle" className="font-game" fontSize={firstDigit >= 10 ? '10.1' : '10.8'} fill="#B91C1C">
                            {globalEnglish
                              ? `${math.divisor} can't fit in ${firstDigit}!`
                              : `${firstDigit} 안에 ${math.divisor}${subjectParticle} 못 들어가요!`}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

              {/* 04 & 06 Pinpoint: 8 placed on 백/십(siren + speech bubble "oo 안에 oo은/는 안 들어가요!") -> placed on 일 */}
              {(currentStep.kind === 'col_shift_hund_trap' || currentStep.kind === 'col_shift_tens_trap') &&
                currentStep.wrongQuotient !== undefined && (() => {
                  const isHundStep = currentStep.kind === 'col_shift_hund_trap';
                  const qX = isHundStep
                    ? p < 0.22
                      ? lerp(COL_X[2], COL_X[0], easeOutCubic(p / 0.22))
                      : p < 0.78
                      ? COL_X[0]
                      : lerp(COL_X[0], COL_X[1], easeInOutCubic((p - 0.78) / 0.22))
                    : isDirectTensShift
                    ? p < 0.22
                      ? lerp(COL_X[2], COL_X[1], easeOutCubic(p / 0.22))
                      : p < 0.72
                      ? COL_X[1]
                      : p < 0.86
                      ? lerp(COL_X[1], COL_X[2], easeInOutCubic((p - 0.72) / 0.14))
                      : COL_X[2]
                    : p < 0.56
                    ? COL_X[1]
                    : p < 0.78
                    ? lerp(COL_X[1], COL_X[2], easeInOutCubic((p - 0.56) / 0.22))
                    : COL_X[2];
                  const qY =
                    (isHundStep || isDirectTensShift) && p < 0.22
                      ? lerp(350, 84, easeOutCubic(p / 0.22))
                      : 84;
                  const isAlertActive = isHundStep
                    ? p >= 0.28 && p < 0.64
                    : isDirectTensShift
                    ? p >= 0.28 && p < 0.62
                    : p >= 0.08 && p < 0.44;
                  const shakeX = isAlertActive ? Math.sin(p * 110) * 3 : 0;
                  const settleAt = isDirectTensShift ? 0.86 : 0.78;
                  const isSettledOnes = !isHundStep && p >= settleAt;
                  const popScale =
                    isSettledOnes && p < settleAt + 0.14
                      ? 1 + Math.sin(((p - settleAt) / 0.14) * Math.PI) * 0.24
                      : 1;
                  const qFill = isHundStep
                    ? p < 0.28
                      ? '#EA580C'
                      : p < 0.78
                      ? RED_WARN
                      : '#EA580C'
                    : isDirectTensShift
                    ? p < 0.28
                      ? '#EA580C'
                      : p < 0.72
                      ? RED_WARN
                      : p < 0.86
                      ? '#7C3AED'
                      : TONE_COLOR[activeRound.tone]
                    : p < 0.56
                    ? RED_WARN
                    : p < 0.78
                    ? '#7C3AED'
                    : TONE_COLOR[activeRound.tone];
                  const tensBubbleParticle = [0, 1, 3, 6, 7, 8].includes(math.divisor % 10)
                    ? '은'
                    : '는';
                  const showTensBubble =
                    !isHundStep &&
                    p >= (isDirectTensShift ? 0.32 : 0.14) &&
                    p < (isDirectTensShift ? 0.94 : 0.92);

                  return (
                    <g>
                      <text
                        x={qX + shakeX}
                        y={qY}
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={qFill}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                        style={
                          popScale !== 1
                            ? {
                                transform: `scale(${popScale})`,
                                transformOrigin: `${qX}px 72px`,
                              }
                            : undefined
                        }
                      >
                        {currentStep.wrongQuotient}
                      </text>
                      {isAlertActive && (
                        <g transform={`translate(${(isHundStep ? COL_X[0] : COL_X[1]) + 16}, 54)`}>
                          <circle cx="0" cy="0" r="9" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
                          <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                            ×
                          </text>
                        </g>
                      )}
                      {showTensBubble && (
                        <g transform="translate(26, 206)">
                          <rect x="2" y="2" width="218" height="44" rx="10" fill="rgba(20,27,41,0.16)" />
                          <rect x="0" y="0" width="218" height="44" rx="10" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.4" />
                          <polygon points="146,0 162,0 156,-12" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.2" />
                          <rect x="145" y="-2" width="18" height="5" fill="#FEF2F2" />
                          <text x="109" y="27" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '13' : '13.5'} fill="#B91C1C">
                            {globalEnglish
                              ? `${math.divisor} doesn't fit in ${Math.floor(math.dividend / 10)}!`
                              : `${Math.floor(math.dividend / 10)} 안에 ${math.divisor}${tensBubbleParticle} 안 들어가요!`}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

              {/* 10카드 (600÷25): 2 written in 일(COL_X[2]) -> siren + "60÷25를 생각해" -> J-man moves 2 to 십(COL_X[1]) */}
              {currentStep.kind === 'col_shift_ones_to_tens_trap' &&
                currentStep.wrongQuotient !== undefined && (() => {
                  const qX =
                    p < 0.7
                      ? COL_X[2]
                      : p < 0.84
                      ? lerp(COL_X[2], COL_X[1], easeInOutCubic((p - 0.7) / 0.14))
                      : COL_X[1];
                  const qY = p < 0.18 ? lerp(350, 84, easeOutCubic(p / 0.18)) : 84;
                  const isAlertActive = p >= 0.28 && p < 0.7;
                  const shakeX = isAlertActive ? Math.sin(p * 110) * 3 : 0;
                  const popScale =
                    p >= 0.84 && p < 0.96
                      ? 1 + Math.sin(((p - 0.84) / 0.12) * Math.PI) * 0.24
                      : 1;
                  const qFill =
                    p < 0.28
                      ? '#EA580C'
                      : p < 0.7
                      ? RED_WARN
                      : p < 0.84
                      ? '#7C3AED'
                      : TONE_COLOR[activeRound.tone];
                  return (
                    <g>
                      <text
                        x={qX + shakeX}
                        y={qY}
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={qFill}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                        style={
                          popScale !== 1
                            ? {
                                transform: `scale(${popScale})`,
                                transformOrigin: `${qX}px 72px`,
                              }
                            : undefined
                        }
                      >
                        {currentStep.wrongQuotient}
                      </text>
                      {isAlertActive && (
                        <g transform={`translate(${COL_X[2] + 16}, 54)`}>
                          <circle cx="0" cy="0" r="9" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
                          <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                            ×
                          </text>
                        </g>
                      )}
                      {p >= 0.28 && p < 0.9 && (
                        <g transform="translate(52, 240)">
                          <rect x="2" y="2" width="196" height="44" rx="10" fill="rgba(20,27,41,0.16)" />
                          <rect x="0" y="0" width="196" height="44" rx="10" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.4" />
                          <polygon points="164,44 180,44 190,56" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.2" />
                          <rect x="163" y="40" width="18" height="6" fill="#FEF2F2" />
                          <text x="98" y="27" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '13.5' : '14.5'} fill="#B91C1C">
                            {globalEnglish
                              ? `Try ${Math.floor(math.dividend / 10)} ÷ ${math.divisor} first!`
                              : `${Math.floor(math.dividend / 10)}÷${math.divisor}를 생각해`}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

              {/* 10카드 (600÷25): Before ones quotient in round_next -> "100÷25를 구해" */}
              {isTensShiftTwoDigits &&
                currentStep.kind === 'round_next' &&
                p >= 0.36 &&
                p < 0.68 && (
                  <g transform="translate(64, 296)">
                    <rect x="2" y="2" width="196" height="44" rx="10" fill="rgba(20,27,41,0.16)" />
                    <rect x="0" y="0" width="196" height="44" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
                    <polygon points="164,44 180,44 190,56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
                    <rect x="163" y="40" width="18" height="6" fill="#EFF6FF" />
                    <text x="98" y="27" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '13.5' : '14.5'} fill="#1E40AF">
                      {globalEnglish
                        ? `Now ${activeRound.workingNumber} ÷ ${math.divisor}!`
                        : `${activeRound.workingNumber}÷${math.divisor}를 구해`}
                    </text>
                  </g>
                )}

              {/* 10카드 (728÷36): Dark ending dual-siren speech bubble ("일의 자리가 비었어!") + carried '0' card */}
              {isChampion && isEndZeroDarkAlert && p >= 0.03 && p < 0.44 && (
                <g transform="translate(84, 286)">
                  <rect x="2" y="2" width="210" height="44" rx="10" fill="rgba(0,0,0,0.45)" />
                  <rect x="0" y="0" width="210" height="44" rx="10" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.5" />
                  <polygon points="182,44 196,44 206,58" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="2.2" />
                  <rect x="180" y="40" width="18" height="6" fill="#FEF2F2" />
                  <text x="105" y="27" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '13.2' : '14.5'} fill="#B91C1C">
                    {globalEnglish ? "Ones place can't be empty!" : '일의 자리가 비었어!'}
                  </text>
                </g>
              )}
              {isChampion && isEndZeroDarkAlert && p >= 0.44 && p < 0.72 && (() => {
                const carryT = easeOutCubic(clamp01((p - 0.44) / 0.12));
                const slapT = easeInOutCubic(clamp01((p - 0.56) / 0.12));
                const cardX =
                  p < 0.56 ? lerp(310, COL_X[2] + 22, carryT) : lerp(COL_X[2] + 22, COL_X[2], slapT);
                const cardY =
                  p < 0.56 ? lerp(364, 44, carryT) : lerp(44, 72, slapT);
                const cardRot =
                  p < 0.56 ? lerp(10, -14, carryT) : lerp(-14, 0, slapT);
                const cardOpacity = p >= 0.68 ? clamp01(1 - (p - 0.68) / 0.04) : 1;
                return (
                  <g transform={`translate(${cardX}, ${cardY}) rotate(${cardRot})`} opacity={cardOpacity}>
                    <rect x="-17" y="-17" width="38" height="36" rx="5" fill="rgba(0,0,0,0.3)" />
                    <rect x="-19" y="-19" width="38" height="36" rx="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                    <polygon points="11,-19 19,-11 11,-11" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.2" />
                    <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#92400E">
                      0
                    </text>
                  </g>
                );
              })()}

              {/* COMPLETED & ACTIVE ROUNDS (products, subtraction lines, bring-down elevators, remainders) */}
              {math.rounds.map((r, i) => {
                const layout = roundLayouts[i];
                const isLastRound = i === math.rounds.length - 1;
                const isCurrentRound = i === currentStep.roundIdx;
                const isPastRound = i < currentStep.roundIdx;
                const isSkipSubStep = currentStep.kind === 'skip_sub_trap';
                const isSkipSubRound0Followup =
                  trapMode === 'skip_subtract_bring' &&
                  currentStep.kind === 'round_first' &&
                  i === 0;

                // Has this round's topDigit started pulling down?
                const roundNextPullStart = isTensShiftTwoDigits ? 0.12 : 0.14;
                const roundNextPullEnd = isTensShiftTwoDigits ? 0.34 : 0.44;
                const showBroughtDigit =
                  i > 0 &&
                  (isPastRound ||
                    (isSkipSubStep && p >= 0.28 && p < 0.92) ||
                    (isCurrentRound &&
                      ((currentStep.kind === 'round_next' && p >= roundNextPullStart) ||
                        (currentStep.kind === 'bring_wait' && p >= 0.22) ||
                        currentStep.kind === 'middle_zero_trap' ||
                        currentStep.kind === 'middle_zero_siren' ||
                        (currentStep.kind === 'ending_zero_trap' && r.topDigit > 0) ||
                        (currentStep.kind === 'ending_zero_siren' && r.topDigit > 0) ||
                        currentStep.kind === 'under_q_trap' ||
                        currentStep.kind === 'under_q_siren' ||
                        currentStep.kind === 'true_last_solve' ||
                        currentStep.kind === 'verify_gold')));

                // Animate elevator pull-down with Jollaman (or bounce back up in skip_sub_trap!)
                const isDroppingNow =
                  i > 0 &&
                  ((isSkipSubStep && p >= 0.28 && p < 0.92) ||
                    (isCurrentRound &&
                      ((currentStep.kind === 'round_next' && p < roundNextPullEnd) ||
                        (currentStep.kind === 'bring_wait' && p < 0.68) ||
                        (currentStep.kind === 'middle_zero_trap' && p < 0.42) ||
                        (currentStep.kind === 'ending_zero_trap' && r.topDigit > 0 && p < 0.34))));

                const dropT =
                  isSkipSubStep
                    ? p < 0.5
                      ? clamp01((p - 0.28) / 0.22)
                      : p < 0.72
                      ? 1
                      : 1 - clamp01((p - 0.72) / 0.2)
                    : currentStep.kind === 'bring_wait'
                    ? clamp01((p - 0.22) / 0.46)
                    : currentStep.kind === 'round_next'
                    ? clamp01((p - roundNextPullStart) / (roundNextPullEnd - roundNextPullStart))
                    : currentStep.kind === 'ending_zero_trap'
                    ? clamp01(p / 0.34)
                    : clamp01(p / 0.42);
                const dropY = isDroppingNow
                  ? lerp(132, layout.incomingRemY, easeInOutCubic(dropT))
                  : layout.incomingRemY;

                // Show partial product without subtraction bar during skip_sub_trap (p >= 0.16)
                const showPartialProductOnly =
                  (isSkipSubStep && i === 0 && p >= 0.16) ||
                  (isSkipSubRound0Followup && p < 0.25);

                // Show subtraction product & bar
                const subStartP = isSkipSubRound0Followup
                  ? 0.25
                  : currentStep.kind === 'calm_solve'
                  ? 0.15
                  : currentStep.kind === 'round_first' && isTensShiftTwoDigits
                  ? 0.28
                  : currentStep.kind === 'round_next'
                  ? isTensShiftTwoDigits
                    ? 0.78
                    : 0.72
                  : currentStep.kind === 'true_last_solve'
                  ? isThoughtCarryOverQ
                    ? 0.14
                    : isUnifiedBlastUnderQ
                    ? 0.18
                    : 0.52
                  : 0.56;
                const remStartP = isSkipSubRound0Followup
                  ? 0.62
                  : currentStep.kind === 'calm_solve'
                  ? 0.62
                  : currentStep.kind === 'round_first' && isTensShiftTwoDigits
                  ? 0.64
                  : currentStep.kind === 'round_next'
                  ? isTensShiftTwoDigits
                    ? 0.9
                    : 0.86
                  : currentStep.kind === 'true_last_solve'
                  ? isThoughtCarryOverQ
                    ? 0.72
                    : isUnifiedBlastUnderQ
                    ? 0.56
                    : 0.76
                  : 0.78;
                const showSubMath =
                  !layout.isSkipSub &&
                  (isPastRound ||
                    (isCurrentRound &&
                      ((isSkipSubRound0Followup && p >= 0.25) ||
                        (currentStep.kind === 'calm_solve' && p >= 0.15) ||
                        (currentStep.kind === 'round_first' && !isSkipSubRound0Followup && p >= subStartP) ||
                        (currentStep.kind === 'round_next' && p >= subStartP) ||
                        (currentStep.kind === 'true_last_solve' && p >= subStartP) ||
                        currentStep.kind === 'verify_gold')));

                // Show remainder below bar
                const showRemAfter =
                  !layout.isSkipSub &&
                  (isPastRound ||
                    (isCurrentRound &&
                      ((isSkipSubRound0Followup && p >= 0.62) ||
                        (currentStep.kind === 'calm_solve' && p >= 0.62) ||
                        (currentStep.kind === 'round_first' && !isSkipSubRound0Followup && p >= remStartP) ||
                        (currentStep.kind === 'round_next' && p >= remStartP) ||
                        (currentStep.kind === 'true_last_solve' && p >= remStartP) ||
                        currentStep.kind === 'verify_gold')));

                const prodStr = String(r.product);
                const prodDigits = prodStr.split('');
                const prodSpanCols = Math.max(
                  prodDigits.length - 1,
                  r.prevRemainder >= 10
                    ? 2
                    : r.prevRemainder > 0 || (r.includesSkippedLeading && math.isThreeDigit)
                    ? 1
                    : 0
                );
                const effectiveLeftCol = Math.max(0, r.colIdx - prodSpanCols);
                const minusX = COL_X[effectiveLeftCol] - 36;
                const barLeft = minusX - 18;
                const barRight = bracketRightX;
                const subFlashStart =
                  isThoughtCarryOverQ && currentStep.kind === 'true_last_solve' ? 0.54 : subStartP;
                const isSubFlash =
                  (isCurrentRound &&
                    (currentStep.kind === 'round_first' ||
                      currentStep.kind === 'calm_solve' ||
                      currentStep.kind === 'round_next' ||
                      currentStep.kind === 'true_last_solve') &&
                    p >= subFlashStart) ||
                  isChampion;
                const subFlashPulse = isCurrentRound
                  ? clamp01((p - subFlashStart) / 0.22)
                  : 1;
                const animatedBarRight =
                  isCurrentRound && currentStep.kind !== 'verify_gold'
                    ? lerp(barLeft + 28, barRight, easeOutCubic(clamp01((p - subStartP) / 0.16)))
                    : barRight;
                const toneCol = isChampion
                  ? '#E2E8F0'
                  : isPullingDigitNow || isPastRound
                  ? INK
                  : TONE_COLOR[r.tone];

                const isWorkingTensRemainder =
                  i === currentStep.roundIdx - 1 &&
                  r.remainderAfter > 0 &&
                  !isChampion &&
                  currentStep.kind !== 'idle';

                const broughtDigitFill = isChampion
                  ? '#F8FAFC'
                  : isPullingDigitNow || isPastRound
                  ? INK
                  : TONE_COLOR[r.tone];

                const broughtScale =
                  isCurrentRound && activeWorkFlash.active ? activeWorkFlash.scale : 1;

                return (
                  <g key={`round-${i}`}>
                    {/* Dropped digit (with gold remainder highlight when ending-zero has nonzero remainder like 641 ÷ 2) */}
                    {showBroughtDigit && (() => {
                      const isEndZeroGoldReady =
                        r.isEndingZero &&
                        r.remainderAfter > 0 &&
                        isChampion &&
                        (!isEndZeroDarkAlert || p >= 0.68);
                      return (
                        <g>
                          {isEndZeroGoldReady && (
                            <circle
                              cx={COL_X[r.colIdx]}
                              cy={dropY - 11}
                              r={blinkOn ? 21 : 18}
                              fill="rgba(250, 204, 21, 0.25)"
                              stroke={GOLD_SUM}
                              strokeWidth="2.4"
                            />
                          )}
                          <text
                            x={COL_X[r.colIdx]}
                            y={dropY}
                            textAnchor="middle"
                            className="font-mono-num font-bold"
                            fontSize="32"
                            fill={
                              isSkipSubStep && p >= 0.48
                                ? RED_WARN
                                : isEndZeroGoldReady
                                ? GOLD_SUM
                                : r.isEndingZero && r.remainderAfter > 0 && !isDroppingNow && !isChampion
                                ? TONE_COLOR[r.tone]
                                : broughtDigitFill
                            }
                            stroke={isChampion ? INK : '#FFFFFF'}
                            strokeWidth="4.5"
                            paintOrder="stroke"
                            style={
                              broughtScale !== 1
                                ? {
                                    transform: `scale(${broughtScale})`,
                                    transformOrigin: `${COL_X[r.colIdx]}px ${dropY - 11}px`,
                                  }
                                : undefined
                            }
                          >
                            {r.topDigit}
                          </text>
                        </g>
                      );
                    })()}

                    {/* Partial product only (before subtraction bar is drawn in skip_sub_trap) */}
                    {showPartialProductOnly && (
                      <g>
                        {prodDigits.map((ch, pIdx) => {
                          const offsetCols = prodDigits.length - 1 - pIdx;
                          return (
                            <text
                              key={`pprod-${i}-${pIdx}`}
                              x={COL_X[r.colIdx] - offsetCols * COL_STEP}
                              y={layout.prodY}
                              textAnchor="middle"
                              className="font-mono-num font-bold"
                              fontSize="32"
                              fill={toneCol}
                              stroke="#FFFFFF"
                              strokeWidth="4.5"
                              paintOrder="stroke"
                            >
                              {ch}
                            </text>
                          );
                        })}
                        {isSkipSubStep && p >= 0.48 && p < 0.88 && (
                          <g>
                            <rect
                              x={COL_X[r.colIdx] - 16}
                              y={layout.remY - 26}
                              width="32"
                              height="30"
                              rx="5"
                              fill="#FEE2E2"
                              stroke={RED_WARN}
                              strokeWidth="2.2"
                              strokeDasharray="4 3"
                            />
                            <text
                              x={COL_X[r.colIdx]}
                              y={layout.remY - 3}
                              textAnchor="middle"
                              className="font-game"
                              fontSize="18"
                              fill={RED_WARN}
                            >
                              ?
                            </text>
                            <g transform={`translate(${Math.max(14, COL_X[effectiveLeftCol] - 126)}, ${layout.prodY - 18})`}>
                              <rect x="0" y="0" width="106" height="24" rx="5" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
                              <text x="53" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
                                {globalEnglish ? `Sub ${r.workingNumber}−${r.product}! →` : `${r.workingNumber}−${r.product} 먼저! →`}
                              </text>
                            </g>
                          </g>
                        )}
                      </g>
                    )}

                    {/* Subtraction Product + Yellow Glowing Minus Sign + Full Horizontal Bar */}
                    {showSubMath && (
                      <g>
                        <circle
                          cx={minusX - 5}
                          cy={layout.prodY - 8}
                          r={
                            isSubFlash
                              ? 15 + Math.sin(subFlashPulse * Math.PI) * 5
                              : 12.5
                          }
                          fill={
                            isSubFlash
                              ? 'rgba(250, 204, 21, 0.42)'
                              : 'rgba(250, 204, 21, 0.2)'
                          }
                          stroke={GOLD_SUM}
                          strokeWidth={isSubFlash ? 2.4 : 1.5}
                        />
                        <text
                          x={minusX}
                          y={layout.prodY}
                          textAnchor="end"
                          className="font-mono-num font-bold"
                          fontSize="26"
                          fill={isSubFlash ? GOLD_SUM : '#FDE047'}
                          stroke={INK}
                          strokeWidth="3.6"
                          paintOrder="stroke"
                          style={
                            isSubFlash
                              ? {
                                  transform: `scale(${1.06 + Math.sin(subFlashPulse * Math.PI) * 0.24})`,
                                  transformOrigin: `${minusX - 6}px ${layout.prodY - 8}px`,
                                }
                              : undefined
                          }
                        >
                          −
                        </text>
                        {prodDigits.map((ch, pIdx) => {
                          const offsetCols = prodDigits.length - 1 - pIdx;
                          const prodX = COL_X[r.colIdx] - offsetCols * COL_STEP;
                          const prodPop =
                            isCurrentRound &&
                            isThoughtCarryOverQ &&
                            currentStep.kind === 'true_last_solve' &&
                            p >= 0.14 &&
                            p < 0.28
                              ? 1 + Math.sin(((p - 0.14) / 0.14) * Math.PI) * 0.22
                              : 1;
                          return (
                            <text
                              key={`prod-${i}-${pIdx}`}
                              x={prodX}
                              y={layout.prodY}
                              textAnchor="middle"
                              className="font-mono-num font-bold"
                              fontSize="32"
                              fill={toneCol}
                              stroke={isChampion ? INK : '#FFFFFF'}
                              strokeWidth="4.5"
                              paintOrder="stroke"
                              style={
                                prodPop !== 1
                                  ? {
                                      transform: `scale(${prodPop})`,
                                      transformOrigin: `${prodX}px ${layout.prodY - 11}px`,
                                    }
                                  : undefined
                              }
                            >
                              {ch}
                            </text>
                          );
                        })}
                        <line
                          x1={barLeft}
                          y1={layout.lineY}
                          x2={animatedBarRight}
                          y2={layout.lineY}
                          stroke={isChampion ? INK : '#FFFFFF'}
                          strokeWidth="6.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1={barLeft}
                          y1={layout.lineY}
                          x2={animatedBarRight}
                          y2={layout.lineY}
                          stroke={isChampion ? GOLD_SUM : INK}
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </g>
                    )}

                    {/* Remainder After Subtraction */}
                    {showRemAfter &&
                      (r.remainderAfter > 0 ||
                        isLastRound ||
                        (i === math.rounds.length - 2 &&
                          Boolean(math.rounds[math.rounds.length - 1]?.isEndingZero) &&
                          math.rounds[math.rounds.length - 1]?.remainderAfter === 0)) && (() => {
                        const isEndingZeroTerminal =
                          i === math.rounds.length - 2 &&
                          Boolean(math.rounds[math.rounds.length - 1]?.isEndingZero) &&
                          math.rounds[math.rounds.length - 1]?.remainderAfter === 0;
                        const isTerminalRem = isLastRound || isEndingZeroTerminal;

                        const remFill =
                          isTerminalRem && isChampion
                            ? GOLD_SUM
                            : isChampion
                            ? '#F8FAFC'
                            : isPullingDigitNow
                            ? INK
                            : isWorkingTensRemainder
                            ? TONE_COLOR[activeRound.tone]
                            : isPastRound
                            ? INK
                            : TONE_COLOR[r.tone];

                        const remPopScale =
                          isCurrentRound &&
                          isThoughtCarryOverQ &&
                          currentStep.kind === 'true_last_solve' &&
                          p >= 0.72 &&
                          p < 0.88
                            ? 1 + Math.sin(((p - 0.72) / 0.16) * Math.PI) * 0.24
                            : 1;
                        const remScale =
                          isWorkingTensRemainder && activeWorkFlash.active
                            ? activeWorkFlash.scale
                            : remPopScale;

                        const remDigits = String(r.remainderAfter).split('');
                        const isMultiRem = remDigits.length > 1;
                        return (
                          <g>
                            {isTerminalRem && isChampion && !isMultiRem && (
                              <circle
                                cx={COL_X[r.colIdx]}
                                cy={layout.remY - 11}
                                r={blinkOn ? 21 : 18}
                                fill="rgba(250, 204, 21, 0.25)"
                                stroke={GOLD_SUM}
                                strokeWidth="2.4"
                              />
                            )}
                            {isTerminalRem && isChampion && isMultiRem && (
                              <rect
                                x={COL_X[Math.max(0, r.colIdx - (remDigits.length - 1))] - 20}
                                y={layout.remY - 30}
                                width={(remDigits.length - 1) * COL_STEP + 40}
                                height="38"
                                rx="19"
                                fill="rgba(250, 204, 21, 0.25)"
                                stroke={GOLD_SUM}
                                strokeWidth={blinkOn ? 2.8 : 2}
                              />
                            )}
                            {remDigits.map((rCh, rIdx) => {
                              const rColX = COL_X[r.colIdx] - (remDigits.length - 1 - rIdx) * COL_STEP;
                              return (
                                <text
                                  key={`rem-${i}-${rIdx}`}
                                  x={rColX}
                                  y={layout.remY}
                                  textAnchor="middle"
                                  className="font-mono-num font-bold"
                                  fontSize="32"
                                  fill={remFill}
                                  stroke={isChampion ? INK : '#FFFFFF'}
                                  strokeWidth="4.5"
                                  paintOrder="stroke"
                                  style={
                                    remScale !== 1
                                      ? {
                                          transform: `scale(${remScale})`,
                                          transformOrigin: `${rColX}px ${layout.remY - 11}px`,
                                        }
                                      : undefined
                                  }
                                >
                                  {rCh}
                                </text>
                              );
                            })}
                          </g>
                        );
                      })()}

                    {/* TRAP: Wrong Under-Quotient Overlay (or tens_zero_rem_trap 1 ❌ vs 15 ⭕) */}
                    {isCurrentRound &&
                      (currentStep.kind === 'under_q_trap' || currentStep.kind === 'under_q_siren') &&
                      currentStep.wrongQuotient !== undefined && (() => {
                        const isSiren = currentStep.kind === 'under_q_siren';
                        const trapColIdx = isTensZeroRemTrap ? Math.max(0, r.colIdx - 1) : r.colIdx;
                        const wrongQVisible = isTensZeroRemTrap
                          ? isSiren
                            ? p < 0.78
                            : p >= 0.12
                          : isThoughtCarryQ
                          ? isSiren
                            ? p < 0.78
                            : p >= 0.38
                          : isSiren
                          ? p < 0.78
                          : p >= 0.16;

                        const showWrongSub = isThoughtCarryUnderQ
                          ? isSiren
                            ? p < 0.44
                            : p >= 0.48
                          : isThoughtCarryOverQ
                          ? isSiren
                            ? p < 0.44
                            : p >= 0.46
                          : isBonkBlastUnderQ
                          ? isSiren
                            ? p < 0.44
                            : p >= 0.3
                          : isSiren
                          ? p < 0.57
                          : p >= 0.3;
                        const showWrongRem =
                          currentStep.wrongRemainder !== undefined &&
                          (isThoughtCarryQ
                            ? isSiren
                              ? p < 0.44
                              : p >= 0.66
                            : isBonkBlastUnderQ
                            ? isSiren
                              ? p < 0.44
                              : p >= 0.54
                            : isSiren
                            ? p < 0.38
                            : p >= 0.48);
                        const showThoughtBubble =
                          isThoughtCarryQ && !isSiren && p < (isThoughtCarryOverQ ? 0.46 : 0.48);
                        const showCarriedWrongQ = isThoughtCarryQ && !isSiren && p >= 0.24 && p < 0.38;
                        const showSurpriseSpeech =
                          isUnifiedBlastUnderQ && ((!isSiren && p >= underQAlertAt) || (isSiren && p < 0.22));
                        const showSlashCancel =
                          isTensZeroRemTrap && ((currentStep.kind === 'under_q_trap' && p >= 0.05) || (isSiren && p < 0.52));
                        const showZeroFiveRevive = isTensZeroRemTrap && isSiren && p >= 0.52 && p < 0.96;

                        // Strike blasts wrong remainder (for 07 & 09, blasts BOTH wrong rem and -prod/bar simultaneously on bonk at p=0.22!)
                        const remShakeStart = isUnifiedBlastUnderQ ? 0.18 : 0.12;
                        const remBlastAt = isUnifiedBlastUnderQ ? 0.22 : 0.16;
                        const shake5X = isSiren && p >= remShakeStart && p < remBlastAt ? Math.sin(p * 120) * 3 : 0;
                        const fly5T = isSiren && p >= remBlastAt ? clamp01((p - remBlastAt) / 0.22) : 0;
                        const fly5Dx = shake5X + fly5T * 185;
                        const fly5Dy = -fly5T * 52 + fly5T * fly5T * 28;
                        const fly5Rot = fly5T * 62;
                        const fly5Opacity = isSiren ? clamp01(1 - fly5T * 1.15) : 1;

                        const prodShakeStart = isUnifiedBlastUnderQ ? 0.18 : 0.31;
                        const prodBlastAt = isUnifiedBlastUnderQ ? 0.22 : 0.35;
                        const shake12X = isSiren && p >= prodShakeStart && p < prodBlastAt ? Math.sin(p * 120) * 3 : 0;
                        const fly12T = isSiren && p >= prodBlastAt ? clamp01((p - prodBlastAt) / 0.22) : 0;
                        const fly12Dx = shake12X + fly12T * 190;
                        const fly12Dy = -fly12T * 78;
                        const fly12Rot = fly12T * 46;
                        const fly12Opacity = isSiren ? clamp01(1 - fly12T * 1.15) : 1;

                        // Paper card carried diagonally down-left onto wrongQ (skipped in tensZeroRemTrap where q=6 stays)
                        const cardStartP = isUnifiedBlastUnderQ ? 0.46 : 0.5;
                        const cardSlapP = isUnifiedBlastUnderQ ? 0.62 : 0.64;
                        const showPaperCard = !isTensZeroRemTrap && isSiren && p >= cardStartP && p < 0.95;
                        const cardCarryT = easeOutCubic(clamp01((p - cardStartP) / (cardSlapP - cardStartP)));
                        const cardSlapT = easeInOutCubic(clamp01((p - cardSlapP) / (0.78 - cardSlapP)));
                        const cardX =
                          p < cardSlapP
                            ? lerp(COL_X[r.colIdx] + 8, COL_X[r.colIdx] + 34, cardCarryT)
                            : lerp(COL_X[r.colIdx] + 34, COL_X[r.colIdx], cardSlapT);
                        const cardY =
                          p < cardSlapP
                            ? lerp(390, 44, cardCarryT)
                            : lerp(44, 72, cardSlapT);
                        const cardRot =
                          p < cardSlapP ? lerp(10, -16, cardCarryT) : lerp(-16, 0, cardSlapT);
                        const cardPop =
                          p >= 0.78 && p < 0.86
                            ? 1 + Math.sin(((p - 0.78) / 0.08) * Math.PI) * 0.18
                            : 1;
                        const cardBgOpacity =
                          p >= 0.8 ? 1 - clamp01((p - 0.8) / 0.14) : 1;

                        const wrongSubColor =
                          isSiren || (isThoughtCarryOverQ && isTrapAlertOn) ? RED_WARN : TONE_COLOR[r.tone];
                        const wrongRemColor = isTrapAlertOn ? RED_WARN : TONE_COLOR[r.tone];
                        const wrongRemScale = isTrapAlertOn ? trapAlertScale : 1;
                        const trapProdDigits = String(currentStep.wrongProduct ?? 0).split('');
                        const trapSpanCols = isTensZeroRemTrap
                          ? trapProdDigits.length - 1
                          : Math.max(
                              trapProdDigits.length - 1,
                              r.prevRemainder >= 10
                                ? 2
                                : r.prevRemainder > 0 ||
                                  (r.includesSkippedLeading && math.isThreeDigit)
                                ? 1
                                : 0
                            );
                        const trapLeftCol = Math.max(0, trapColIdx - trapSpanCols);
                        const trapMinusX = COL_X[trapLeftCol] - 36;
                        const trapBarLeft = trapMinusX - 18;
                        const trapBarRight = isTensZeroRemTrap ? COL_X[trapColIdx] + 28 : barRight;

                        return (
                          <g>
                            {/* Red X slashes across divisor trailing 0 & dividend ones digit during tens_zero_rem_trap */}
                            {showSlashCancel && (
                              <g>
                                <line x1="72" y1="134" x2="90" y2="108" stroke={RED_WARN} strokeWidth="3.5" strokeLinecap="round" />
                                <line x1={COL_X[2] - 11} y1="134" x2={COL_X[2] + 11} y2="108" stroke={RED_WARN} strokeWidth="3.5" strokeLinecap="round" />
                              </g>
                            )}
                            {showZeroFiveRevive && (
                              <g>
                                <circle cx="80" cy="121" r="14" fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="2.4" />
                                <circle cx={COL_X[2]} cy="121" r="16" fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="2.4" />
                                <g transform="translate(148, 28)">
                                  <rect x="0" y="0" width="94" height="24" rx="6" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
                                  <text x="47" y="16" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
                                    {globalEnglish ? `0 · ${math.dividend % 10} back!` : `0 · ${math.dividend % 10} 부활!!`}
                                  </text>
                                </g>
                              </g>
                            )}

                            {/* Thought bubble ("12를 10쯤으로 생각하면.." / "21×3=63") before jump, carried Q, and surprise speech bubble */}
                            {showThoughtBubble && (
                              <g>
                                <circle cx="284" cy="364" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                                <circle cx="272" cy="347" r="6.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                                <g transform={isThoughtCarryOverQ ? 'translate(84, 282)' : 'translate(132, 282)'}>
                                  <rect
                                    x="2"
                                    y="2"
                                    width={isThoughtCarryOverQ ? 196 : 144}
                                    height="46"
                                    rx="22"
                                    fill="rgba(20,27,41,0.16)"
                                  />
                                  <rect
                                    x="0"
                                    y="0"
                                    width={isThoughtCarryOverQ ? 196 : 144}
                                    height="46"
                                    rx="22"
                                    fill="#FFFFFF"
                                    stroke={INK}
                                    strokeWidth="2.4"
                                  />
                                  <text
                                    x={isThoughtCarryOverQ ? 98 : 72}
                                    y="28.5"
                                    textAnchor="middle"
                                    className={isThoughtCarryOverQ ? 'font-game' : 'font-mono-num font-bold'}
                                    fontSize={isThoughtCarryOverQ ? 13 : 16}
                                    fill="#2563EB"
                                  >
                                    {isThoughtCarryOverQ
                                      ? globalEnglish
                                        ? `Round ${math.divisor} → ${Math.round(math.divisor / 10) * 10}...`
                                        : `${math.divisor}를 ${Math.round(math.divisor / 10) * 10}쯤으로 생각하면..`
                                      : `${math.divisor} × ${currentStep.wrongQuotient} = ${currentStep.wrongProduct}`}
                                  </text>
                                </g>
                              </g>
                            )}
                            {showCarriedWrongQ && (
                              <text
                                x={lerp(COL_X[r.colIdx] + 20, COL_X[r.colIdx], easeOutCubic((p - 0.24) / 0.14))}
                                y={lerp(336, 84, easeOutCubic((p - 0.24) / 0.14))}
                                textAnchor="middle"
                                className="font-mono-num font-bold"
                                fontSize="36"
                                fill={TONE_COLOR[r.tone]}
                                stroke="#FFFFFF"
                                strokeWidth="5"
                                paintOrder="stroke"
                              >
                                {currentStep.wrongQuotient}
                              </text>
                            )}
                            {showSurpriseSpeech && (
                              <g transform={layout.remY > 250 ? 'translate(132, 314)' : 'translate(132, 260)'}>
                                <rect
                                  x="2"
                                  y="2"
                                  width="214"
                                  height={layout.remY > 250 ? 40 : 44}
                                  rx="10"
                                  fill="rgba(20,27,41,0.16)"
                                />
                                <rect
                                  x="0"
                                  y="0"
                                  width="214"
                                  height={layout.remY > 250 ? 40 : 44}
                                  rx="10"
                                  fill="#FEF2F2"
                                  stroke={RED_WARN}
                                  strokeWidth="2.4"
                                />
                                <polygon
                                  points={layout.remY > 250 ? '152,40 168,40 162,52' : '152,44 168,44 162,56'}
                                  fill="#FEF2F2"
                                  stroke={RED_WARN}
                                  strokeWidth="2.2"
                                />
                                <rect
                                  x="151"
                                  y={layout.remY > 250 ? 36 : 40}
                                  width="18"
                                  height="6"
                                  fill="#FEF2F2"
                                />
                                <text
                                  x="107"
                                  y={layout.remY > 250 ? 25 : 27}
                                  textAnchor="middle"
                                  className="font-game"
                                  fontSize="13.2"
                                  fill="#B91C1C"
                                >
                                  {isThoughtCarryOverQ
                                    ? globalEnglish
                                      ? `Too big! ${currentStep.wrongProduct} > ${activeRound.workingNumber}!`
                                      : `비상! ${currentStep.wrongProduct}이 ${activeRound.workingNumber}보다 커졌어!`
                                    : isBonkBlastUnderQ
                                    ? globalEnglish
                                      ? 'Remainder must be smaller!'
                                      : '비상! 나머지가 작아야해!'
                                    : globalEnglish
                                    ? 'Remainder is too big!'
                                    : '비상! 나머지가 더 커졌어!'}
                                </text>
                              </g>
                            )}

                            {/* Wrong Quotient on roof (or same 6 with warning in tensZeroRemTrap) */}
                            {wrongQVisible && (
                              <text
                                x={COL_X[r.colIdx]}
                                y="84"
                                textAnchor="middle"
                                className="font-mono-num font-bold"
                                fontSize="36"
                                fill={isTrapAlertOn ? RED_WARN : TONE_COLOR[r.tone]}
                                stroke="#FFFFFF"
                                strokeWidth="5"
                                paintOrder="stroke"
                              >
                                {currentStep.wrongQuotient}
                              </text>
                            )}

                            {/* Wrong Product + Minus + Bar (blasted 2nd at p=0.35) */}
                            {showWrongSub &&
                              currentStep.wrongProduct !== undefined && (
                                <g
                                  opacity={fly12Opacity}
                                  transform={`translate(${fly12Dx}, ${fly12Dy}) rotate(${fly12Rot})`}
                                  style={{ transformOrigin: `${COL_X[trapColIdx]}px ${layout.prodY - 10}px` }}
                                >
                                  <circle
                                    cx={trapMinusX - 5}
                                    cy={layout.prodY - 8}
                                    r="14"
                                    fill="rgba(250, 204, 21, 0.36)"
                                    stroke={GOLD_SUM}
                                    strokeWidth="2"
                                  />
                                  <text
                                    x={trapMinusX}
                                    y={layout.prodY}
                                    textAnchor="end"
                                    className="font-mono-num font-bold"
                                    fontSize="26"
                                    fill={GOLD_SUM}
                                    stroke={INK}
                                    strokeWidth="3.4"
                                    paintOrder="stroke"
                                  >
                                    −
                                  </text>
                                  {trapProdDigits.map((ch, wpIdx, arr) => {
                                    const wpX = COL_X[trapColIdx] - (arr.length - 1 - wpIdx) * COL_STEP;
                                    const overQSpawnPop =
                                      isThoughtCarryOverQ && !isSiren && p >= 0.46 && p < 0.58
                                        ? 1 + Math.sin(((p - 0.46) / 0.12) * Math.PI) * 0.22
                                        : 1;
                                    const wpScale =
                                      isThoughtCarryOverQ && isTrapAlertOn
                                        ? trapAlertScale
                                        : overQSpawnPop;
                                    return (
                                      <text
                                        key={`wp-${wpIdx}`}
                                        x={wpX}
                                        y={layout.prodY}
                                        textAnchor="middle"
                                        className="font-mono-num font-bold"
                                        fontSize="32"
                                        fill={wrongSubColor}
                                        stroke="#FFFFFF"
                                        strokeWidth="4.5"
                                        paintOrder="stroke"
                                        style={
                                          wpScale !== 1
                                            ? {
                                                transform: `scale(${wpScale})`,
                                                transformOrigin: `${wpX}px ${layout.prodY - 11}px`,
                                              }
                                            : undefined
                                        }
                                      >
                                        {ch}
                                      </text>
                                    );
                                  })}
                                  <line
                                    x1={trapBarLeft}
                                    y1={layout.lineY}
                                    x2={trapBarRight}
                                    y2={layout.lineY}
                                    stroke="#FFFFFF"
                                    strokeWidth="6.5"
                                    strokeLinecap="round"
                                  />
                                  <line
                                    x1={trapBarLeft}
                                    y1={layout.lineY}
                                    x2={trapBarRight}
                                    y2={layout.lineY}
                                    stroke={isSiren ? RED_WARN : INK}
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                  />
                                </g>
                              )}

                            {/* Wrong Remainder (grows big & red during siren, blasted 1st at p=0.16!) */}
                            {showWrongRem &&
                              currentStep.wrongRemainder !== undefined && (
                                <g
                                  opacity={fly5Opacity}
                                  transform={`translate(${fly5Dx}, ${fly5Dy}) rotate(${fly5Rot})`}
                                  style={{ transformOrigin: `${COL_X[trapColIdx]}px ${layout.remY - 12}px` }}
                                >
                                  {String(currentStep.wrongRemainder)
                                    .split('')
                                    .map((wrCh, wrIdx, wrArr) => {
                                      const wrX = COL_X[trapColIdx] - (wrArr.length - 1 - wrIdx) * COL_STEP;
                                      return (
                                        <text
                                          key={`wrem-${wrIdx}`}
                                          x={wrX}
                                          y={layout.remY}
                                          textAnchor="middle"
                                          className="font-mono-num font-bold"
                                          fontSize="32"
                                          fill={wrongRemColor}
                                          stroke="#FFFFFF"
                                          strokeWidth="4.5"
                                          paintOrder="stroke"
                                          style={{
                                            transform: `scale(${wrongRemScale})`,
                                            transformOrigin: `${wrX}px ${layout.remY - 11}px`,
                                          }}
                                        >
                                          {wrCh}
                                        </text>
                                      );
                                    })}
                                  {isTensZeroRemTrap && isTrapAlertOn && (
                                    <g transform={`translate(${COL_X[trapColIdx] + 24}, ${layout.remY - 22})`}>
                                      <rect x="0" y="0" width="84" height="24" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
                                      <text x="42" y="16" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B91C1C">
                                        {globalEnglish ? `R ${currentStep.wrongRemainder}?! ❌` : `나머지 ${currentStep.wrongRemainder}?! ❌`}
                                      </text>
                                    </g>
                                  )}
                                </g>
                              )}

                            {/* Diagonal Paper Card '5' carried by Jollaman and slapped onto '4'! */}
                            {showPaperCard && (
                              <g
                                transform={`translate(${cardX}, ${cardY}) rotate(${cardRot}) scale(${cardPop})`}
                              >
                                <g opacity={cardBgOpacity}>
                                  <rect
                                    x="-17"
                                    y="-21"
                                    width="38"
                                    height="42"
                                    rx="4"
                                    fill="rgba(20, 27, 41, 0.22)"
                                  />
                                  <rect
                                    x="-19"
                                    y="-23"
                                    width="38"
                                    height="42"
                                    rx="4"
                                    fill="#FFFFFF"
                                    stroke={INK}
                                    strokeWidth="2.4"
                                  />
                                  <polygon points="11,-23 19,-15 11,-15" fill="#E2E8F0" stroke={INK} strokeWidth="1.2" />
                                </g>
                                <text
                                  x="0"
                                  y="12"
                                  textAnchor="middle"
                                  className="font-mono-num font-bold"
                                  fontSize="34"
                                  fill={TONE_COLOR[r.tone]}
                                  opacity={cardBgOpacity}
                                >
                                  {r.quotientDigit}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })()}
                  </g>
                );
              })}

              {/* Flying Shatter Shards during Siren */}
              {sirenShards.map((shard) => (
                <polygon
                  key={`sh-${shard.id}`}
                  points="-6,-4 5,-6 7,4 -4,6"
                  fill={RED_WARN}
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  opacity={shard.opacity}
                  transform={`translate(${shard.x}, ${shard.y}) rotate(${shard.rot})`}
                />
              ))}

              {/* Stretchy Bonk Fist + Impact Star (꿀밤!) */}
              {bonkVisual && (
                <g>
                  <line
                    x1={bonkVisual.armOriginX}
                    y1={bonkVisual.armOriginY}
                    x2={bonkVisual.fistX}
                    y2={bonkVisual.fistY}
                    stroke={INK}
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={bonkVisual.fistX}
                    cy={bonkVisual.fistY}
                    r="11"
                    fill="#FDE047"
                    stroke={INK}
                    strokeWidth="2.4"
                  />
                  {bonkVisual.impactScale > 0 && (
                    <g transform={`translate(${bonkVisual.tx}, ${bonkVisual.ty}) scale(${bonkVisual.impactScale})`}>
                      <polygon
                        points="0,-20 5,-6 19,-8 9,3 15,17 1,10 -12,18 -8,4 -20,-5 -6,-6"
                        fill={GOLD_SUM}
                        stroke={RED_WARN}
                        strokeWidth="2.2"
                      />
                      <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '9' : '9.5'} fill={RED_WARN}>
                        {globalEnglish ? 'BONK!' : '꿀밤!'}
                      </text>
                    </g>
                  )}
                </g>
              )}
            </g>

            {/* CONCISE ARROW-ONLY CONCEPT OVERLAYS (01 remainder_intro, 09 mid_zero_trap, 10 end_zero_trap) */}
            {conceptMode === 'remainder_intro' && (
              <g>
                {/* Horizontal equation card at top-left */}
                <g transform="translate(18, 16)">
                  <rect x="2" y="2" width="140" height="40" rx="6" fill="rgba(20,27,41,0.18)" />
                  <rect x="0" y="0" width="140" height="40" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
                  <text
                    x="38"
                    y="27"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="22"
                    fill="#2563EB"
                    opacity={currentStep.kind === 'setup_from_horizontal' && p >= 0.16 ? 0.28 : 1}
                  >
                    {math.dividend}
                  </text>
                  <text x="70" y="27" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
                    ÷
                  </text>
                  <text
                    x="102"
                    y="27"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="22"
                    fill="#059669"
                    opacity={currentStep.kind === 'setup_from_horizontal' && p >= 0.56 ? 0.28 : 1}
                  >
                    {math.divisor}
                  </text>
                </g>

                {/* Divisor arrow label beside 4 (shown once divisor 4 is placed) */}
                {(currentStep.kind !== 'setup_from_horizontal' || p >= 0.84) && (
                  <g transform="translate(18, 109)">
                    <rect x="0" y="0" width="84" height="22" rx="5" fill="#F8FAFC" stroke={INK} strokeWidth="1.8" />
                    <text x="42" y="14.5" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
                      {globalEnglish ? 'Divisor →' : '나누는 수 →'}
                    </text>
                  </g>
                )}

                {/* Quotient arrow label beside 3 */}
                {((currentStep.kind === 'leading_skip_move_trap' && p >= 0.86) ||
                  currentStep.kind === 'round_first' ||
                  isChampion) && (
                  <g transform="translate(298, 63)">
                    <rect x="0" y="0" width={globalEnglish ? '54' : '46'} height="22" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
                    <text x={globalEnglish ? '27' : '23'} y="14.5" textAnchor="middle" className="font-game" fontSize={globalEnglish ? '9.5' : '10.5'} fill="#1D4ED8">
                      {globalEnglish ? '← Q' : '← 몫'}
                    </text>
                  </g>
                )}

                {/* Remainder arrow label beside 1 */}
                {((currentStep.kind === 'round_first' && p >= 0.78) || isChampion) && (
                  <g transform="translate(284, 200)">
                    <rect x="0" y="0" width="64" height="22" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
                    <text x="32" y="14.5" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B91C1C">
                      {globalEnglish ? '← Rem' : '← 나머지'}
                    </text>
                  </g>
                )}
              </g>
            )}

            {conceptMode === 'mid_zero_trap' && !isChampion && (
              <g>
                {currentStep.kind === 'middle_zero_trap' && (
                  <g>
                    <ellipse
                      cx={COL_X[1]}
                      cy="72"
                      rx="14"
                      ry="8"
                      fill="#0F172A"
                      stroke="#EF4444"
                      strokeWidth="2.2"
                    />
                    <g transform={`translate(${COL_X[1] - 32}, 18)`}>
                      <rect x="0" y="0" width="64" height="20" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
                      <text x="32" y="13.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B91C1C">
                        {globalEnglish ? '↓ No gap!' : '↓ 빈칸 X'}
                      </text>
                    </g>
                  </g>
                )}
                {((currentStep.kind === 'middle_zero_siren' && p >= 0.72) ||
                  currentStep.kind === 'round_next') && (
                  <g transform={`translate(${COL_X[1] - 32}, 18)`}>
                    <rect x="0" y="0" width="64" height="20" rx="5" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
                    <text x="32" y="13.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
                      {globalEnglish ? '↓ Put 0!' : '↓ 0 벽돌!'}
                    </text>
                  </g>
                )}
              </g>
            )}

            {conceptMode === 'end_zero_trap' && !isChampion && (
              <g>
                {currentStep.kind === 'ending_zero_trap' && (
                  <g>
                    <rect
                      x={COL_X[2] - 16}
                      y="57"
                      width="32"
                      height="30"
                      rx="5"
                      fill="#FEE2E2"
                      stroke="#DC2626"
                      strokeWidth="2.2"
                      strokeDasharray="4 3"
                    />
                    <text x={COL_X[2]} y="80" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">
                      ?
                    </text>
                    <g transform={`translate(${COL_X[2] - 30}, 18)`}>
                      <rect x="0" y="0" width="60" height="20" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
                      <text x="30" y="13.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B91C1C">
                        {globalEnglish ? '↓ End 0?' : '↓ 끝 0?'}
                      </text>
                    </g>
                  </g>
                )}
                {currentStep.kind === 'ending_zero_siren' && p >= 0.72 && (
                  <g>
                    <g transform={`translate(${COL_X[2] - 30}, 18)`}>
                      <rect x="0" y="0" width="60" height="20" rx="5" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
                      <text x="30" y="13.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
                        {globalEnglish ? '↓ Put 0!' : '↓ 끝 0!'}
                      </text>
                    </g>
                    {math.remainder > 0 && (
                      <g transform={`translate(284, ${maxSubSlot === 0 ? 200 : 286})`}>
                        <rect x="0" y="0" width="64" height="22" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
                        <text x="32" y="14.5" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B91C1C">
                          {globalEnglish ? '← Rem' : '← 나머지'}
                        </text>
                      </g>
                    )}
                  </g>
                )}
              </g>
            )}

            {/* ZERO-REMAINDER FINALE BADGE (shown ONLY when remainder === 0; NO verification equation/ment) */}
            {isChampion && math.remainder === 0 && (
              <g
                transform={`translate(18, ${goldCardY > 360 ? 384 : goldCardY})`}
                opacity={clamp01(p / 0.25)}
              >
                <rect
                  x="0"
                  y="0"
                  width="254"
                  height="42"
                  rx="8"
                  fill="#0F172A"
                  stroke={blinkOn ? GOLD_SUM : '#FDE047'}
                  strokeWidth="2.6"
                />
                <text x="127" y="19" textAnchor="middle" className="font-game" fontSize="12.5" fill={GOLD_SUM}>
                  {globalEnglish ? 'No remainder — divides evenly! ✓' : '나머지가 0, 나누어 떨어져요! ✓'}
                </text>
                <text x="127" y="35" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill="#E2E8F0">
                  {globalEnglish ? `Q ${math.quotient} · R 0` : `몫 ${math.quotient} · 나머지 0`}
                </text>
              </g>
            )}

            {/* JOLLAMAN */}
            <g
              transform={`translate(${jollaState.x}, ${jollaState.y}) rotate(${jollaState.rotate}) scale(${jollaState.scaleX}, ${jollaState.scaleY})`}
            >
              {isChampion && (
                <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
              )}
              {!isChampion && (
                <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
              )}
              <circle
                cx="0"
                cy="0"
                r="14"
                fill="#FFFFFF"
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="2.8"
              />
              <path
                d="M 0 -14 C -2 -23, 8 -23, 5 -14"
                fill="none"
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill="#7C3AED" />}
              {isChampion ? (
                <>
                  <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
                  <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
                  <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
                  <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
                  <circle cx="4.5" cy="0" r="1.9" fill={INK} />
                  <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
              <line x1="0" y1="14" x2="0" y2="38" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="4" strokeLinecap="round" />
              <line
                x1="0"
                y1="21"
                x2={jollaState.armLeftX ?? (isChampion ? -16 : -14)}
                y2={jollaState.armLeftY ?? (isChampion ? 10 : 28)}
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="21"
                x2={jollaState.armRightX ?? (isChampion ? 18 : 15)}
                y2={jollaState.armRightY ?? (isChampion ? 4 : 15)}
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line x1="0" y1="38" x2="-9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="0" y1="38" x2="9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
              <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
            </g>

            {/* Bottom TIP Bar (hidden when empty or in bareStage shorts mode) */}
            {!bareStage && currentStep.tipBar && (
              <g transform="translate(12, 438)">
                <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
                <text x="168" y="20" textAnchor="middle" className="font-game" fontSize="10.2" fill={GOLD_SUM}>
                  {currentStep.tipBar}
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Single-row Compact Control Bar only (no step tiles below) */}
        {!bareStage && (
          <div className={isModal ? 'w-full' : 'w-full max-w-[390px]'}>
            <ShortsCompactControlBar
              progress01={globalProgress01}
              onSeek01={handleSeekGlobal01}
              isPlaying={isPlaying}
              onTogglePlay={handleToggleStagePlay}
              onBack={onClose}
              accentColor="emerald"
            />
          </div>
        )}
      </div>
    </div>
  );
};
