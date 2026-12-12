/* =========================================================================
   Types + accès aux données PlaZma.
   Les données elles-mêmes sont dans les fichiers JSON de ce dossier
   (roster, staff, results, matches, story, settings), modifiables depuis
   l'interface Pages CMS (fichier .pages.yml à la racine).
   Les pages joueur se génèrent automatiquement à partir du roster (slug).
   ========================================================================= */

import rosterData from './roster.json';
import staffData from './staff.json';
import resultsData from './results.json';
import matchesData from './matches.json';
import storyData from './story.json';

export type Role = 'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support';

export interface SocialLinks {
  twitch?: string;
  x?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

export interface Player {
  pseudo: string;
  role: Role;
  slug: string;            // identifiant URL (auto si absent via slugify)
  realName?: string;
  country?: string;        // emoji drapeau
  nationality?: string;    // ex. 'France'
  photo?: string;          // fichier dans /public/roster/ (portrait ~3:4)
  bio?: string;
  age?: number;
  quote?: string;          // « petit mot », affiché en citation
  champions?: string[];    // noms en jeu, ex. ['Kai\'Sa', 'Lee Sin'] → icônes auto
  setup?: { label: string; value: string }[];
  socials?: SocialLinks;
  captain?: boolean;
  joined?: string;         // arrivée au club, AAAA-MM
}

export interface StaffMember {
  pseudo: string;
  role: string;
  slug: string;
  bio?: string;
  age?: number;
  quote?: string;
  socials?: SocialLinks;
  realName?: string;
  country?: string;
  nationality?: string;
  photo?: string;
}

export interface Result {
  date: string;            // AAAA-MM-JJ, sert au tri chronologique
  season: string;          // ex. '2025', 'Saison 22'
  competition: string;     // ex. 'OUAT', 'Momen’cup'
  division?: string;       // ex. 'Division 5'
  placement: string;       // ex. 'Top 16', 'Top 8'
  title?: boolean;         // true = titre remporté (mis en avant)
}

export const ROLE_ORDER: Role[] = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// L'interface Pages CMS enregistre les images avec leur chemin (« /roster/x.webp ») :
// on ne garde que le nom de fichier.
const file = (f?: string) => f ? f.split('/').pop() : undefined;
export const roster = (rosterData as Player[]).map((p) => ({ ...p, photo: file(p.photo) }));
export const staff = (staffData as StaffMember[]).map((s) => ({ ...s, photo: file(s.photo) }));

/* ---- PALMARÈS (historique sportif, du plus marquant au plus ancien) ---- */
export const results = resultsData as Result[];

/* ---- CALENDRIER (page /calendrier) ----
   Un match par ligne. Avant la date → onglet « À venir », après → « Terminé ».
   Exemple :
   { date: '2026-11-04T20:00', competition: 'OUAT · Division 5', title: 'Journée 3',
     opponent: 'Nom de l’équipe', stream: 'https://twitch.tv/...', score: '1-0' } */
export interface Match {
  date: string;            // AAAA-MM-JJTHH:MM (heure de Paris)
  competition: string;
  title?: string;          // ex. 'Journée 3', 'Quart de finale'
  opponent?: string;
  stream?: string;
  score?: string;          // une fois joué, ex. '1-0'
}
export const matches = matchesData as Match[];

/* Les actus sont dans src/content/actus/ (un fichier .md par article). */

/* ---- HISTOIRE (timeline « Le projet ») ----
   type : club · roster · tournoi · titre. Triée automatiquement par date. */
export type StoryType = 'club' | 'roster' | 'tournoi' | 'titre';
export interface StoryEvent { date: string; when: string; type: StoryType; title: string; text: string; upcoming?: boolean; }

export const story = storyData.events as StoryEvent[];

export const storyGoal = storyData.goal;
