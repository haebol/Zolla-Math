import React, { useMemo } from 'react';
import { ConceptCard, PrintInkMode } from '../types/card';
import { ConceptPhotocard } from './ConceptPhotocard';

const CURATED_CONCEPT6_IDS: string[][] = [
  // 5-1-4 약분과 통분: 01, 05, 08, 10, 12, 15
  ['redfrac5-01', 'redfrac5-04', 'redfrac5-06', 'redfrac5-07', 'redfrac5-08b', 'redfrac5-13'],
  // 5-1-5 분수의 덧셈과 뺄셈: 02, 04, 05, 06, 11, 13
  ['fracadd5-02', 'fracadd5-04', 'fracadd5-05', 'fracadd5-06', 'fracadd5-11', 'fracadd5-13'],
  // 5-1-2 약수와 배수: 02, 04, 05, 09, 12, 14
  ['divmul5-02', 'divmul5-04', 'divmul5-05', 'divmul5-09', 'divmul5-12', 'divmul5-14'],
  // 5-1-1 자연수의 혼합 계산: 02, 06, 08, 11, 12, 13
  ['mixed5-02', 'mixed5-06', 'mixed5-08', 'mixed5-11', 'mixed5-12', 'mixed5-13'],
  // 5-2-2 분수의 곱셈: 01, 02, 04, 05, 06, 09
  ['fracmul-07', 'fracmul-08', 'fracmul-10', 'fracmul-11', 'fracmul-12', 'fracmul-15'],
  // 6-1-1 분수의 나눗셈: 01, 02, 05, 07, 09, 10
  ['fracdiv6-1-02', 'fracdiv6-1-03', 'fracdiv6-1-06', 'fracdiv6-1-08', 'fracdiv6-1-10', 'fracdiv6-1-11'],
  // 6-2-1 분수의 나눗셈: 01, 02, 03, 04, 09, 10
  ['fracdiv-04', 'fracdiv-05', 'fracdiv-06', 'fracdiv-07', 'fracdiv-12', 'fracdiv-13'],
];

/**
 * Automatically selects up to 6 core concept cards evenly distributed across a unit
 * (excluding guide cover, reward praise, and custom handwriting cards when regular cards exist).
 */
export function selectConcept6Cards(cards: ConceptCard[]): ConceptCard[] {
  const cardMap = new Map(cards.map((c) => [c.id, c]));
  for (const preset of CURATED_CONCEPT6_IDS) {
    if (preset.every((id) => cardMap.has(id))) {
      return preset.map((id) => cardMap.get(id)!);
    }
  }

  const corePool = cards.filter(
    (c) =>
      !c.customHandwriting &&
      !['도감', '칭찬', '보스', '도전', '퀴즈', '손필기'].includes(c.badgeLabel)
  );
  const teachingPool = cards.filter(
    (c) =>
      !c.customHandwriting &&
      c.badgeLabel !== '도감' &&
      c.badgeLabel !== '칭찬'
  );
  const pool =
    corePool.length >= 6
      ? corePool
      : teachingPool.length >= 6
      ? teachingPool
      : cards.filter((c) => !c.customHandwriting);

  if (pool.length <= 6) {
    return pool;
  }

  const chosenIndices = new Set<number>();
  const result: ConceptCard[] = [];
  for (let i = 0; i < 6; i++) {
    let idx = Math.round((i * (pool.length - 1)) / 5);
    while (chosenIndices.has(idx) && idx < pool.length - 1) {
      idx += 1;
    }
    chosenIndices.add(idx);
    result.push(pool[idx]);
  }
  return result;
}

interface A4Concept6SheetCanvasProps {
  cards: ConceptCard[];
  selectedCardIds?: string[];
  inkMode: PrintInkMode;
  onVideoQrClick?: (cardId: string, qrUrl: string) => void;
}

export const A4Concept6SheetCanvas: React.FC<A4Concept6SheetCanvasProps> = ({
  cards,
  selectedCardIds,
  inkMode,
  onVideoQrClick,
}) => {
  const cardsToRender = useMemo(() => {
    if (selectedCardIds !== undefined) {
      const cardMap = new Map(cards.map((c) => [c.id, c]));
      return selectedCardIds
        .map((id) => cardMap.get(id))
        .filter((c): c is ConceptCard => Boolean(c))
        .slice(0, 6);
    }
    return selectConcept6Cards(cards);
  }, [cards, selectedCardIds]);

  return (
    <div
      style={{
        width: '210mm',
        height: '297mm',
      }}
      className="a4-print-page bg-white flex flex-col items-center justify-center box-border overflow-hidden"
    >
      {/* 2x3 Portrait Grid (2행 3열) of up to 6 Selected Photocards — zero gap, zero header/footer text */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 66mm)',
          gridTemplateRows: 'repeat(2, 102mm)',
          gap: 0,
          justifyContent: 'center',
          alignContent: 'center',
        }}
      >
        {cardsToRender.map((card) => (
          <ConceptPhotocard
            key={card.id}
            card={card}
            widthMm={66}
            heightMm={102}
            inkMode={inkMode}
            showVideoQr
            onVideoQrClick={onVideoQrClick}
          />
        ))}
      </div>
    </div>
  );
};
