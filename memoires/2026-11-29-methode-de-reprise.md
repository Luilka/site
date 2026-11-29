# Note de raisonnement : méthode de reprise pour un autre agent

**Date.** 29 novembre 2026.
**Sujet.** Comment travailler sur Luilka avec le titulaire, et comment reprendre le travail en cours, même avec un modèle plus petit ou ouvert.

## Question

Quelle méthode permet à un agent qui n'a pas vu la conversation de livrer au même niveau, sans refaire les erreurs déjà payées ?

## Sources

- [AGENTS.md](../AGENTS.md), règles canoniques. À lire avant tout.
- [Registre des décisions](../docs/Product/decisions.md), D-027 pour les pages de détail.
- [Architecture](../docs/Technique/architecture.md), puce « Pages de détail (D-027) ».
- Historique Git de `develop`, PR numéro 22 à 33, messages de commit.

## Options examinées

| Option | Motif pour | Motif contre | Source |
|---|---|---|---|
| Laisser l'agent deviner depuis le code | Aucun travail d'écriture | Le code ne dit pas pourquoi un choix a été fait ni ce que le titulaire a refusé | état du dépôt |
| Une note de méthode datée, ici | Lisible par tout modèle, versionnée, vérifiée par `check:docs` | À tenir à jour | [README des mémoires](./README.md) |

## Conclusion

Garder cette note. Elle dit comment le titulaire travaille, la boucle à suivre, les pièges déjà rencontrés et l'état exact du chantier.

### 1. Comment travaille le titulaire

- Il écrit en français, par phrases courtes, souvent sans ponctuation. Lire l'intention, pas la lettre. En cas de doute réel, poser une seule question à choix, sinon choisir le défaut le plus sobre et le dire.
- Il itère sur le visuel : une demande, un rendu, une correction. Faire la plus petite modification qui répond, la montrer, attendre la suite.
- « vas y » veut dire : fusionner la pull request et promouvoir de `develop` vers `staging` puis `main`. Sans ces mots, ne jamais fusionner ni promouvoir.
- Il donne le vrai contenu quand il le sait (Brazzaville pour Vuga, LinkedIn et TikTok pour Pro). Ne jamais inventer un client, une année, un chiffre, un résultat ni un lien. Écrire ce qu'il dit, signaler ce qui est une hypothèse, demander la source.
- Il veut des pages dignes d'une agence : peu de texte, des preuves visuelles, du contexte. Il n'aime pas la décoration inutile.

### 2. La boucle de travail, dans cet ordre

1. Créer une branche `feature/<sujet>` depuis `develop`. Jamais de push direct sur `main`, `staging` ni `develop`.
2. Écrire le test qui échoue, dans `tests/client/` (Vitest) ou `tests/` (pytest).
3. Écrire le minimum de code qui le fait passer.
4. Lancer tous les contrôles : `npx tsc -p tsconfig.client.json --noEmit`, `npm run lint`, `npm run check:style`, `npx vitest run`, `uv run pytest -q`, `uv run ruff check .`, `uv run mypy`, `npm run check:docs`, `npm run check:kpi`.
5. Mettre à jour `docs/Product/decisions.md` (D-027) et `docs/Technique/architecture.md`.
6. Reconstruire avec `uv run nx build`, puis annuler la montée de version de Nexy : `git checkout -- pyproject.toml uv.lock`.
7. Commiter (Conventional Commits, un commit par unité, aucun co-auteur), pousser, ouvrir la pull request vers `develop`.
8. Attendre la CI (`gh pr checks <n>`) avant de dire que c'est vert. Dire ce qui n'a pas été vu dans un navigateur.

### 3. Règles de code qui font échouer les contrôles

- Une fonction ou un composant fait au plus 10 lignes, signature et accolades comprises. Découper en petits composants.
- Un seul `.map(` par composant ; pour un second parcours, utiliser `Array.from(liste, fonction)`.
- Aucune logique dans les fichiers TSX : elle va dans `src/shared/hooks/` ou `src/shared/utils/`.
- Tous les types vont dans `src/shared/types/`, jamais ailleurs.
- Noms de fichiers `.ts` : `<nom>.<dossier>.ts` (par exemple `spread-images.util.ts`). Aucun commentaire sauf un bloc `/** */` sur une fonction exportée.
- Texte : aucun tiret cadratin, aucun emoji, aucun marqueur de correction en attente. `cn()` n'élimine pas les classes Tailwind en conflit.
- Le composant `Link` de Nexy ignore certains attributs, par exemple `aria-current` : les poser sur le parent.

### 4. Pièges déjà rencontrés

- Ne jamais écrire `open(p,'w').write(open(p).read()+...)` : cela vide le fichier. Lire, puis écrire.
- Sous charge machine, des tests Vitest échouent par délai dépassé : relancer quand la charge baisse avant de conclure à un bug.
- Dans les tests, les panneaux masqués demandent `{ hidden: true }` aux requêtes par rôle.
- `uv run nx build` monte Nexy à 2.12.0 dans `pyproject.toml` et `uv.lock` : toujours annuler avant le commit.
- Le dossier `__nexy__/` est commité (D-012) : le reconstruire avant chaque commit qui touche le code.

### 5. État du chantier au 29 novembre 2026

Sur `main` : pages de détail en liste (étapes Contexte, Étude pour Pro, Mission, Conception, Livrables), repères sur une ligne, couverture, images par étape en carrousel, index latéral, bandeau en formes de la marque.

Branche `feature/detail-mobile-links` (non terminée) : tests écrits, code à faire. Les demandes du titulaire :

- Images d'une application mobile : au format d'un iPhone (largeur 390 pixels, sans cadre de téléphone), deux à trois par étape. Pour cela : répartir les images de façon égale entre les étapes (`spreadImages`), détecter une image plus haute que large (`isPortrait` dans `image-shape.util.ts`), lui donner la largeur `w-[min(390px,80%)]` dans le carrousel et le rapport de l'image dans `FigureCard`.
- Dates et site officiel : fichier `src/content/detail-links.json` (clés `products` et `work`, par slug, champs `url` et `date`), `formatDetailDate`, un lien « Voir le site officiel » dans les actions du bandeau, la date dans les repères. Seule l'adresse de Yano (`https://www.yano.app/`) est connue.
- Bloc « suivant » : à la place de l'image, un aperçu du bandeau de la page suivante, sans bouton ni titre, avec le logo et la description (`data-part="next-preview"`). Le type `DetailNext` reçoit les champs de marque de la page suivante.
- Les tests de ces trois sujets existent : `phone-screens.test.tsx`, `detail-links.test.tsx`, `detail-date.test.tsx`, `detail-next.test.tsx`, `test_content_detail_links.py`, plus `spread-images.test.ts` mis à jour. Ils échouent tant que le code n'est pas écrit : c'est voulu.

### 6. Questions ouvertes pour le titulaire

- Luilka ne fait pas de logiciel, mais le site liste encore le service « Software » (accueil, services, pages Mitemo et Privatis). Retirer ce service demande une réouverture écrite de la décision concernée : attendre sa confirmation.
- Les images actuelles des galeries sont des découpes paysage d'une maquette de téléphone. Il faut de vraies captures d'écran portrait (390 sur 844 pixels, ou 780 sur 1688) pour que le nouveau format serve.
- Dates et sites officiels de Tala, Vuga, Pro, Vox Congo, Mitemo et Privatis ; accord de chaque client pour être cité ; problème réel de Tala, Yano, Vox Congo, Mitemo et Privatis ; vrais logos et couleurs de marque ; identifiant GA4 ; domaine Plausible.

## Conséquence

- Aucun fichier de code ne change à cause de cette note. Elle est ajoutée à l'index des mémoires.
- Propriétaire : `@Espoir-Loem`. À mettre à jour à chaque jalon.

## Lien

- Décision ou question : [D-027](../docs/Product/decisions.md).
- ADR ou fiche concernée : [architecture](../docs/Technique/architecture.md).
