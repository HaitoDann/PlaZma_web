/* « Tableau périodique » : chaque membre devient un élément.
   Symbole = 1re lettre en capitale + 2e lettre (sans accent, ni chiffre) ;
   en cas de doublon, on prend la consonne suivante. */
import { roster, staff, ROLE_ORDER } from './content';

export interface Element {
  n: number; symbol: string; name: string; sub: string; slug: string;
  game: string; kind: 'joueur' | 'staff'; photo?: string;
}

const letters = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z]/g, '').toLowerCase();

const used = new Set<string>();
const symbolOf = (pseudo: string) => {
  const l = letters(pseudo);
  const cands = [l[1], ...l.slice(2).split('').filter((c) => !'aeiouy'.includes(c)), ...l.slice(2)];
  for (const c of cands) {
    const s = l[0].toUpperCase() + (c ?? '');
    if (c && !used.has(s)) { used.add(s); return s; }
  }
  return l[0].toUpperCase();
};

const players = [...roster].sort((a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role));

export const elements: Element[] = [
  ...players.map((p) => ({ name: p.pseudo, sub: p.role, slug: p.slug, game: 'League of Legends', kind: 'joueur' as const, photo: p.photo })),
  ...staff.map((s) => ({ name: s.pseudo, sub: s.role.split('·')[0].trim(), slug: s.slug, game: 'League of Legends', kind: 'staff' as const, photo: s.photo })),
].map((e, i) => ({ ...e, n: i + 1, symbol: symbolOf(e.name) }));
