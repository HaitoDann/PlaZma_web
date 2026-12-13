/* Résultats des matchs (matches.json avec un score). Score « 2-1 » :
   le premier nombre est celui de PlaZma. */
import { matches, type Match } from './content';

export type Outcome = 'w' | 'l' | 'd' | '';
export const outcome = (score: string): Outcome => {
  const [a, b] = score.split(/[-–:]/).map((n) => Number(n.trim()));
  return Number.isFinite(a) && Number.isFinite(b) ? (a > b ? 'w' : a < b ? 'l' : 'd') : '';
};
export const played: Match[] = matches.filter((m) => m.date && m.score).sort((a, b) => b.date.localeCompare(a.date));
export const record = {
  played: played.length,
  wins: played.filter((m) => outcome(m.score!) === 'w').length,
  losses: played.filter((m) => outcome(m.score!) === 'l').length,
};
