# Architecture

**Statut.** Retenue, 26 novembre 2026.
**Propriétaire.** @Espoir-Loem.
**Décisions liées.** D-002, D-003, D-004, D-006, D-007, D-012, D-013, D-014, D-015, D-016, D-017.

## Flux d'une URL à l'écran

```mermaid
flowchart LR
  U["URL /fr/products/tala"] --> D["dependencies.py : langue et slug"]
  D -->|inconnu| N["notfound.tsx : vrai code 404"]
  D -->|valide| R["routes/[lang]/products/[slug].tsx"]
  R --> S["components/sections"]
  S --> C["components/cards et patterns"]
  C --> H["shared/hooks et shared/utils"]
  S --> I["shared/i18n : dictionnaire fr ou en"]
```

Le serveur Python valide la langue et le slug avec `notFound()` de Nexy, à partir de `src/shared/utils/languages.py` et `detail_slugs.py`. Le client rend ensuite la route. Les slugs ont une seule source, `src/content/details.json`, lue par le serveur et par le client.

## Responsabilités des dossiers

| Dossier | Intention | Exemples |
|---|---|---|
| `src/routes/` | Une page par URL, qui compose des sections | `[lang]/about.tsx`, `layout.tsx`, `errors.tsx` |
| `src/components/sections.tsx` | Les zones d'une page | `AboutSection`, `CollectionSection` |
| `src/components/cards.tsx` | Les cartes qui représentent un élément | `ProductCard`, `WorkCard` |
| `src/components/patterns.tsx` | Les blocs réutilisés par plusieurs pages | `PageFrame`, `ContactPanel` |
| `src/components/layout.tsx` | Ce qui entoure toutes les pages | `Header`, `Footer`, `NavEntry` |
| `src/server.py` | Le point d'entrée FastAPI `app`, pour les hébergeurs qui lancent une application FastAPI sans `nx start` (Vercel). Il réexporte `nexy.app.app` et, si le dossier est en lecture seule, démarre depuis une copie dans `/tmp` | `uvicorn src.server:app` |
| `src/shared/ui/` | Les atomes sans connaissance du site, un fichier pluriel chacun | `buttons.tsx`, `links.tsx`, `images.tsx`, `logos.tsx`, `panels.tsx`, `social-icons.tsx` |
| `src/shared/hooks/` | La logique d'interface réutilisable | `use-open-menu.hook.ts`, `use-mobile-menu.hook.ts`, `use-social-links.hook.ts`, `use-copyright.hook.ts` |
| `src/shared/utils/` | Les fonctions pures, TypeScript et Python | `detail-href.util.ts`, `github.util.ts`, `initials.util.ts`, `validate-email.util.ts`, `detail_slugs.py` |
| `src/shared/i18n/` | La langue et le contenu | `dictionaries.i18n.ts`, `use-content.i18n.ts` |
| `src/shared/types/` | Les types partagés | `detail.type.ts`, `site.type.ts` |
| `src/content/` | Les données partagées avec Python | `details.json`, `navigation.json`, `images.json`, `social.json` |

Les dépendances vont dans un seul sens : `routes` vers `sections`, puis `cards`, `patterns` et `layout`, puis `shared`. Un fichier de `shared/` n'importe jamais un composant de `components/`.

## Règles de composition

- Un composant ne fait que du rendu. Son état et ses événements viennent d'un hook.
- Les trois collections de la page d'accueil (services, produits, réalisations) passent par `CollectionSection` de `sections.tsx`, qui reçoit les données et la façon de rendre une carte.
- Les liens passent par `src/shared/ui/links.tsx`, qui ajoute le préfixe de langue à l'adresse.
- Les mouvements utilisent `motion.div` de Motion directement. `MotionConfig reducedMotion="user"` dans `src/routes/layout.tsx` respecte `prefers-reduced-motion` pour toute la page.
- Les textes viennent du dictionnaire. Un texte visible écrit en dur dans un composant est un défaut.

## Images

Les images des projets vont dans `public/`, en `webp` ou `avif` (le `svg` pour les illustrations), à la taille affichée. `npm run check:images` refuse le `png`, le `jpg` et le `gif`, et un fichier de plus de 200 ko (50 ko pour un `svg`). Elles s'affichent avec `Image` de `src/shared/ui/images.tsx`, ou avec `Picture` quand l'image vient du registre (taille lue dans l'entrée, `alt` vide, remplit sa boîte) : `width` et `height` obligatoires pour que la page ne bouge pas, `alt` obligatoire, chargement différé et décodage asynchrone par défaut. Une image visible dès l'ouverture de la page passe `loading="eager"`. `vercel.json` met en cache un an les fichiers de `assets/` (noms hachés) et un jour les images de `public/`.

### Couvertures des réalisations et des produits

`src/content/images.json` donne, pour chaque réalisation et chaque produit, le chemin de sa couverture et sa taille. Son groupe `about` nomme les quatre visuels de la page À propos (`hero`, `mission`, `detailA`, `detailB`). Les cartes et la page de détail la lisent par le dictionnaire. `tests/test_content_images.py` vérifie que chaque slug a une couverture, que le fichier existe et que sa taille correspond au `viewBox` d'un `svg`.

Les couvertures actuelles sont des illustrations abstraites en `svg` (`public/images/work/` et `public/images/products/`), dessinées sans texte et sans faux écran, en attendant les vraies images. Pour remplacer une couverture : déposer le fichier `webp` dans `public/images/`, puis changer `src`, `width` et `height` de son entrée dans `images.json`. Aucun composant ne change.

## Film de la page À propos

`FilmSection` (`sections.tsx`) présente `public/video/film-fr.mp4` ou `film-en.mp4` selon la langue (D-023) : un `<video controls preload="none">` avec affiche (`film-*-poster.webp`), sans lecture automatique, sous-titres `film-fr.vtt` pour la voix française, transcription repliée et mention d'interface d'exemple. Les textes viennent de `aboutPage.film` des dictionnaires.

## Couleurs

Les jetons sont dans `src/globale.css` : `--paper` (blanc), `--text`, `--night` (vert nuit), `--gray` (gris perle), `--muted`, `--border-ui`, `--accent` (forêt, l'action) et `--gold` (détails, texte sur fond sombre seulement) (D-021). Les illustrations de `public/images/` n'emploient que ces valeurs ; un test refuse le retour de l'ancien bleu et de l'ancien violet.

## Héros de l'accueil

`HeroReel` (`patterns.tsx`) joue `public/video/hero-reel.mp4`, une vidéo de motion design en boucle, seulement à l'écran (`IntersectionObserver`), son coupé jusqu'au clic sur le bouton de son, avec l'image fixe `hero-reel-poster.webp` (D-021). Elle est décorative, masquée aux lecteurs d'écran, et reste sur l'image sous `prefers-reduced-motion` et avec l'économie de données (`prefers-still.util.ts`, `use-video-playback.hook.ts`). Un bouton Pause nommé la contrôle. La source de la pièce est `motion/hero-reel/timeline.html`.

## Cartes de réalisations et de produits

La couverture occupe toute la carte (`absolute inset-0`, `object-cover`) et le texte est posé en absolu sur un panneau translucide flou. Les illustrations des produits gardent leur sujet dans la partie centrale du cadre, que le recadrage conserve.

## Transitions de page

Nexy enveloppe chaque navigation du client dans `document.startViewTransition`, et la saute sous `prefers-reduced-motion`. Luilka n'ajoute aucune bibliothèque : `src/globale.css` règle le mouvement.

- Pages de détail (D-027), construites comme une vitrine produit dans le langage de l'accueil : `DetailHero` (`sections.tsx`) est un bandeau bas, comme une bannière ou l'en-tête d'une fiche d'application : six formes aléatoires dans les couleurs de la marque (`HeroShapes`, tirées par `heroShapes` à partir du titre, donc identiques à chaque rendu : une par coin et deux ailleurs, pour laisser du vide ; couleurs dérivées par `brandShades` de la couleur de `src/content/brand-colors.json`, remontées par `brandVivid` au même niveau de vivacité pour toutes les marques, assez claires pour que le texte sombre reste lisible) sur un fond clair teinté de la marque, pas trop blanc (`brandLight`), avec une bordure discrète (`brandEdge`). Une couche de verre (`bg-white/15`, `backdrop-blur-2xl`, plus flou que l'en-tête du site) porte une grille de la couleur du fond, puis une icône d'application à gauche (`BrandLogo` de `cards.tsx` : carte en dégradé `brandGradient` avec un pictogramme Lucide choisi dans `src/content/brand-icons.json`), le titre et la description dans une encre choisie par calcul de contraste (`readableInk` de `contrast.util.ts` : le sombre teinté de la marque, `brandInk`, ou le blanc, selon le pire contraste sur le fond et sur chaque forme), toujours au moins 4,5:1 (WCAG AA, test `hero-contrast`), le contact et le retour à droite. Il n'a ni image, ni étiquette de rubrique, ni motif. Sans couleur de marque (services, articles), il garde le gris du site et n'a ni forme ni icône ; juste sous le bandeau, la page se lit de haut en bas, sans onglets, et chaque idée est suivie de sa preuve visuelle : `DetailFacts` écrit les faits sur une seule ligne de repères (`FactItem`, une liste `dl` qui passe à la ligne sur petit écran), `DetailCover` montre la couverture en grand, chargée tout de suite, avec le nom de transition, puis `DetailStages` écrit une section par étape du processus promis, dans l'ordre, Contexte, Étude (le marché et la concurrence, qui justifie l'approche), Mission, Conception, Livrables (`groupByStage` regroupe les sections de `detail-texts.content.ts`, chacune marquée d'une étape ; une étape sans texte n'a pas de section). Chaque `StageSection` porte une étiquette (`detailStages`), un identifiant `stage-<étape>` et une région nommée. `spreadImages` partage les images de la galerie le plus également possible entre les étapes (les premières étapes prennent les images en plus), de sorte que huit à douze images donnent deux à trois images par étape, et `StageImages` les pose sous le texte de l'étape (une image en pleine largeur via `FigureCard`, avec légende sur verre ; plusieurs images larges forment un carrousel `StageCarousel` : piste à défilement par aimantation, la suivante visible sur le bord à 85 % de la rangée, boutons précédent et suivant de 44 pixels, compteur « 1 / 3 », état tenu par `useCarousel`, défilement sans animation avec `prefers-reduced-motion` ; un ensemble composé uniquement de captures de téléphone, c'est-à-dire d'images plus hautes que larges (`arePhoneScreens`), forme à la place une petite grille `PhoneGrid`, comme les captures d'une fiche d'application dans un magasin : chaque capture de 120 à 180 pixels de large, sans cadre de téléphone, avec son rapport d'origine). Il n'y a plus de galerie en bloc à la fin. Sur grand écran, `DetailIndex` est un index collant à gauche (« Sur cette page ») dont l'étape lue est marquée (`useActiveSection`, qui s'appuie sur `observeSections` et `IntersectionObserver`) ; il est masqué sous 1100 px. `DetailBlocks` écrit chaque section en bloc large, titre au-dessus et texte en dessous, dans une seule colonne pleine largeur. La page finit par la carte sombre `NextDetail` (élément suivant du même type, le premier après le dernier) qui montre, à la place d'une image, `NextPreview` : un aperçu du bandeau de la page suivante, avec ses formes, son logo et sa description, sans titre (la carte le donne déjà) et sans bouton ; puis le contact. Les dates et les sites officiels viennent de `src/content/detail-links.json` (clés `products` et `work`, par slug, champs `url` et `date` en `AAAA` ou `AAAA-MM`) : la date s'écrit dans la ligne de repères (`formatDetailDate`), l'adresse devient un lien « Voir le site officiel » dans les actions du bandeau (`DetailSiteLink`, nouvel onglet, `noopener noreferrer`) ; rien n'est affiché quand la donnée manque. `findDetail` (`src/content/detail-models.content.ts`) lit la galerie dans la clé `gallery` de `src/content/images.json`, les textes, faits et légendes dans `src/content/detail-texts.content.ts` (par langue et par `type/slug`) et le libellé du lien suivant dans `detailNext`. Les services et les articles n'ont ni image ni texte propre : le héros n'a alors que le texte. Pour ajouter une image, déposer le `webp` dans `public/images/gallery/` et l'inscrire dans la liste du slug.
- Mesure d'usage (D-026) : `Trackers` (`src/routes/layout.tsx`) lit `analytics` dans `src/content/site.json`. Vercel Web Analytics et Speed Insights se chargent si leur case est vraie, Plausible si `plausibleDomain` est rempli, Google Analytics 4 seulement si `googleAnalyticsId` est rempli et que le visiteur a accepté (bandeau `ConsentBanner`, choix gardé dans `localStorage`). `analyticsPlan` (`src/shared/utils/`) décide quoi charger. Un champ vide ne charge rien.
- Métadonnées (D-024) : `src/routes/layout.tsx` écrit le `<head>` avec `usePageMeta` (`src/shared/hooks/`), qui s'appuie sur `subjectOf` (page, cas, produit, service ou article) et `buildPageMeta` (`src/shared/utils/`). Titre « page | Luilka » localisé, description, Open Graph, Twitter, favicon, couleur de thème et `robots`. L'adresse publique et l'indexation viennent de `src/content/site.json` (D-025) : `url` est `https://luilka.vercel.app` et `indexable` est `true`. Si `url` est vide, rien d'absolu n'est écrit (adresse canonique, `hreflang`, `og:url`, `og:image`, données structurées de l'organisation), et si `indexable` est `false` la page porte `noindex, nofollow`. `scripts/build_sitemap.py` écrit `public/robots.txt` et `public/sitemap.xml` à partir de `site.json` et de `details.json` ; `tests/test_sitemap.py` vérifie qu'ils sont à jour (relancer `uv run python scripts/build_sitemap.py` après un changement de page, de cas ou d'adresse). Deux images de partage, une par forme de publication : `public/og-image.webp` (1200 sur 630, 1,91 pour 1) pour Facebook, LinkedIn, WhatsApp, Slack et les messageries, et `public/twitter-card.webp` (1200 sur 600, 2 pour 1) pour X. Limite liée au rendu client (D-003, Q-001) : le HTML servi est construit une fois par route, en français. Après l'hydratation, `useDocumentHead` met à jour le titre, `lang` et les balises pour l'adresse réelle (anglais, cas, produits). Un robot ou un aperçu de messagerie qui n'exécute pas JavaScript voit donc le titre et la description français de la route, et non la page anglaise ou le cas précis.
- Le logo, chaque lien de navigation (`navName`), le sélecteur de langue et le bouton de contact portent chacun leur `view-transition-name` : ils restent fixes pendant le changement de page. Aucun ancêtre du fond de l'en-tête, du panneau déroulant ni du menu mobile ne porte de nom : un élément qui en porte un devient la racine du flou d'arrière-plan, et un `backdrop-blur` placé dessous ne verrait plus la page.
- L'ancienne page s'efface en 160 ms, la nouvelle monte de 16 pixels en 320 ms (`page-out`, `page-in`).
- La couverture d'une carte et celle de la page de détail portent le même nom, `cover-<type>-<slug>` (`src/shared/utils/cover-name.util.ts`). Le navigateur les relie : l'image de la carte devient l'image de la page, dans les deux sens.
- Sous `prefers-reduced-motion`, aucune animation ne démarre.

## Menu mobile et en-tête

Au-dessous de 1140 pixels, la navigation du bureau laisse la place à un bouton « Menu » (`MobileMenu` de `layout.tsx`, état dans `use-mobile-menu.hook.ts`) qui ouvre une feuille latérale à droite : dialogue modal, fond flou à grille de petits carrés, défilement de la page bloqué, focus dans la feuille. Fermée, elle est masquée et inerte. Le seuil est le même dans les deux classes, `max-[1140px]:hidden` et `min-[1140px]:hidden`, et `tests/test_responsive_layout.py` le vérifie. Il tient aux libellés français, plus longs que les anglais. Sous 440 pixels, l'action de contact de l'en-tête garde son icône et le menu porte un bouton « Nous contacter » lisible.

Aucune page ne défile de côté à 320 pixels : `ProcessBand` coupe son défilement avec `overflow-x-clip` et le pied de page laisse ses colonnes rétrécir.

## Liens des réseaux sociaux

`src/content/social.json` porte l'adresse de LinkedIn, de TikTok et de YouTube. Une adresse vide n'affiche rien : aucun lien n'est inventé. `tests/test_social_content.py` refuse une adresse qui n'est pas en `https` ou qui ne mène pas au bon réseau. Les icônes sont dessinées par `SocialIcon` (tracés de Simple Icons, domaine public), car Lucide ne porte pas les marques.

## Page À propos

Elle suit la maquette du titulaire (D-015, [page-a-propos.md](../UX/page-a-propos.md)). `src/routes/[lang]/about.tsx` compose `AboutHero`, `MissionSection`, `ValuesSection` et `TeamSection` de `sections.tsx`, puis le bloc de contact. `Breadcrumb` est dans `patterns.tsx`, `ValueCard` et `TeamCard` dans `cards.tsx`. La première valeur est la tuile centrale de la mosaïque, sur le panneau rayé de l'accueil (`StripedPanel`, `shared/ui/panels.tsx`).

Le texte vient du dictionnaire (`aboutPage` : mission, valeurs, équipe, visuels). Une liste vide masque sa section. Le portrait d'une personne est son avatar GitHub (`github.util.ts`, D-016), avec ses initiales derrière (`initials.util.ts`), et le bouton rond de sa carte mène à son profil GitHub. La grille de l'équipe est sur trois colonnes : six profils font deux rangées. Ajouter une valeur ou une personne (nom, rôle, compte GitHub) se fait dans le dictionnaire, sans toucher aux composants.

## Contenu et langue

`src/shared/i18n/dictionaries.i18n.ts` porte les deux langues avec le même type `Dictionary`. La navigation vient de `src/content/navigation.json`, lue aussi par `BrandService` côté Python. La langue se lit dans le premier segment de l'URL.

## Limites connues

Le HTML servi est une coquille et le contenu arrive après hydratation (D-003, Q-001). Les pages d'aperçu du chargement et de l'erreur ont été retirées. Les états restent couverts par `tests/client/feedback-states.test.tsx`.
