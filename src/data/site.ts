/* =========================================================================
   Infos générales du club. Saison, prochain match, recrutement et réseaux
   viennent de settings.json (modifiable depuis Pages CMS).
   ========================================================================= */
import raw from './settings.json';

/* Pages CMS retire les champs laissés vides : tout est optionnel ici. */
type Settings = {
  season?: string;
  nextMatch?: { date?: string; competition?: string; opponent?: string; stream?: string } | null;
  recruitment?: { open?: boolean; roles?: string[]; ctaUrl?: string };
  socials?: Record<string, string | undefined>;
};
const settings = raw as Settings;

export const site = {
  name: 'PlaZma',
  tagline: 'L’ambition se construit, la place se gagne.',
  intro:
    'La PlaZma est un club né de la passion de ses créateurs pour l’esport, avec un projet avant tout humain et pensé sur le long terme : le but est d’avancer étape par étape pour atteindre, un jour, la Division 2 de la LFL.',
  game: 'League of Legends',
  // Compétition en cours — pastille en haut à droite du menu (si pas de prochain match).
  season: settings.season ?? '',
  // Logo violet officiel du club.
  logo: 'logo-plazma.png',
  // Pas de contact public pour le moment.
  email: '',
} as const;

/* Réseaux — ajoute une URL pour afficher le réseau. Vides = masqués. */
const S = settings.socials ?? {};
export const socials = [
  { name: 'Discord', url: S.discord, icon: 'discord' },
  { name: 'X / Twitter', url: S.x, icon: 'x' },
  { name: 'Instagram', url: S.instagram, icon: 'instagram' },
  { name: 'Twitch', url: S.twitch, icon: 'twitch' },
  { name: 'YouTube', url: S.youtube, icon: 'youtube' },
  { name: 'TikTok', url: S.tiktok, icon: 'tiktok' },
].filter((s): s is { name: string; url: string; icon: string } => !!s.url);

/* Recrutement */
export const recruitment = {
  open: settings.recruitment?.open ?? false,
  // Message affiché quand c'est ouvert.
  intro:
    'PlaZma cherche à renforcer son effectif. Tu penses avoir le niveau et l’état d’esprit ? Rejoins-nous.',
  // Message affiché quand c'est fermé.
  closedIntro:
    'Le recrutement est fermé pour le moment. Le roster est complet — reste connecté, les prochaines ouvertures seront annoncées ici.',
  roles: settings.recruitment?.roles ?? [],
  how: 'Rejoins le Discord et ouvre un ticket #recrutement.',
  ctaLabel: 'Postuler sur Discord',
  ctaUrl: settings.recruitment?.ctaUrl ?? '',
};

/* Prochain match — affiché sur l'accueil et dans le menu. null = masqué. */
type NextMatch = { date: string; competition: string; opponent: string; stream?: string };
const nm = settings.nextMatch;
export const nextMatch: NextMatch | null = nm?.date && nm.opponent
  ? { date: nm.date, competition: nm.competition ?? '', opponent: nm.opponent, stream: nm.stream || undefined }
  : null;
