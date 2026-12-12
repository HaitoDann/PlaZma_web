// @ts-check
import { defineConfig } from 'astro/config';

// Déploiement GitHub Pages sur le domaine personnalisé plazmaesport.fr
// (fichier public/CNAME), servi à la racine.
export default defineConfig({
  site: 'https://plazmaesport.fr',
  base: '/',
  trailingSlash: 'ignore',
});
