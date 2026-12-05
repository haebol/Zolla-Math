import React, { useMemo } from 'react';
import { ConceptCard, PrintInkMode } from '../types/card';
import { ConceptPhotocard } from './ConceptPhotocard';

/**
 * Automatically selects up to 6 core concept cards evenly distributed across a unit
 * (excluding guide cover, reward praise, and custom handwriting cards when regular cards exist).
 */
export function selectConcept6Cards(cards: ConceptCard[]): ConceptCard[] {
  const teachingPool = cards.filter(
    (c) =>
      !c.customHandwriting &&
      c.badgeLabel !== '도감' &&
      c.badgeLabel !== '칭찬'
  );
  const pool =
    teachingPool.length >= 6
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
