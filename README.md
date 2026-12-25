# Template 2 — Dépannage & Confiance

Site one-page **100 % statique** (HTML / CSS / JS Vanilla, zéro build) orienté conversion rapide pour les métiers d'urgence et du technique : **plomberie, chauffage, dépannage, sanitaire**.

- **Palette** : Blanc `#FFFFFF`, ardoise claire `#F3F6F9`, marine `#0E2238`, cuivre `#D95B26`.
- **Polices** : `Space Grotesk` + `Inter`.
- **Fonctionnalités** : bandeau utilitaire supérieur, mini-formulaire de rappel rapide dans le hero, formulaire complet de devis en bas, barre d'action fixe mobile, galerie lightbox `<dialog>`, avis Google, mentions légales auto-remplies, SEO local + JSON-LD.

## Personnalisation rapide (15 min)
1. Modifiez `site.config.js` (nom, téléphone, zone, prestations, avis Google, SIREN).
2. Remplacez les photos dans `images/` (`hero.jpg`, `real-1.jpg`, `real-2.jpg`).
3. Mettez à jour `<title>`, `<meta>`, `og:*` et JSON-LD dans `index.html` pour un aperçu SMS propre.
4. Pour activer l'envoi réel des 2 formulaires, renseignez une URL Formspree ou Web3Forms dans `formulaire.endpoint`.

## Déploiement Cloudflare Pages
- **Build command** : *(laisser vide)*
- **Build output directory** : `/`

> Toutes les coordonnées présentes dans ce template sont fictives (`06 00 00 00 00`, `SIREN 000 000 000`).
