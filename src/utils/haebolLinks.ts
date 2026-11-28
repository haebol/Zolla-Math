import { UnitId } from '../types/card';
import { UiLang } from './i18n';

export function buildHaebolMathUrl(unitId: UnitId, lang: UiLang): string {
  const match = /^(\d+-\d+)-(\d+)/.exec(unitId);
  if (!match) {
    return `https://math.haebol.com/?lang=${encodeURIComponent(lang)}`;
  }
  const [, grade, unit] = match;
  return `https://math.haebol.com/?grade=${encodeURIComponent(grade)}&unit=${encodeURIComponent(unit)}&lang=${encodeURIComponent(lang)}`;
}
