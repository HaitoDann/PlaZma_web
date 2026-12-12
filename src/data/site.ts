/* =========================================================================
   Infos générales du club. Saison, prochain match, recrutement et réseaux
   viennent de settings.json (modifiable depuis Pages CMS).
   ========================================================================= */
import settings from './settings.json';

export const site = {
  name: 'PlaZma',
  tagline: 'L’ambition se construit, la place se gagne.',
  intro:
    'La PlaZma est un club né de la passion de ses créateurs pour l’esport, avec un projet avant tout humain et pensé sur le long terme : le but est d’avancer étape par étape pour atteindre, un jour, la Division 2 de la LFL.',
  game: 'League of Legends',
  // Compétition en cours — pastille en haut à droite du menu (si pas de prochain match).
  season: settings.season,
  // Logo violet officiel du club.
  logo: 'logo-plazma.png',
  // Pas de contact public pour le moment.
  email: '',
} as const;

/* Réseaux — ajoute une URL pour afficher le réseau. Vides = masqués. */
const S = settings.socials as Record<string, string>;
export const socials = [
  { name: 'Discord', url: S.discord, icon: 'discord' },
  { name: 'X / Twitter', url: S.x, icon: 'x' },
  { name: 'Instagram', url: S.instagram, icon: 'instagram' },
  { name: 'Twitch', url: S.twitch, icon: 'twitch' },
  { name: 'YouTube', url: S.youtube, icon: 'youtube' },
  { name: 'TikTok', url: S.tiktok, icon: 'tiktok' },
].filter((s) => s.url);

/* Recrutement */
export const recruitment = {
  open: settings.recruitment.open,
  // Message affiché quand c'est ouvert.
  intro:
    'PlaZma cherche à renforcer son effectif. Tu penses avoir le niveau et l’état d’esprit ? Rejoins-nous.',
  // Message affiché quand c'est fermé.
  closedIntro:
    'Le recrutement est fermé pour le moment. Le roster est complet — reste connecté, les prochaines ouvertures seront annoncées ici.',
  roles: settings.recruitment.roles as string[],
  how: 'Rejoins le Discord et ouvre un ticket #recrutement.',
  ctaLabel: 'Postuler sur Discord',
  ctaUrl: settings.recruitment.ctaUrl,
};

/* Prochain match — affiché sur l'accueil et dans le menu. null = masqué. */
type NextMatch = { date: string; competition: string; opponent: string; stream?: string };
const nm = settings.nextMatch as NextMatch | null;
export const nextMatch: NextMatch | null = nm && nm.date && nm.opponent ? nm : null;
