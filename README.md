# FloraDesk

Application web de gestion de pépinière avec météo agricole, réalisée en JavaScript Vanilla et Tailwind CSS.

**Auteur :** Achraf El Houari
**Contexte :** projet individuel YouCode (2026)

## Fonctionnalités

- Chargement de l'inventaire depuis un fichier JSON
- Indicateurs : références en stock, quantité totale, valeur du stock (DH)
- Ajout, modification (fenêtre modale) et suppression avec confirmation
- Validation des formulaires par Regex
- Badges de stock : en stock, stock critique (5 ou moins), rupture de stock
- Recherche par nom ou nom scientifique, filtre par catégorie, tri et réinitialisation
- Météo par ville (API Open-Meteo) avec conseil d'entretien
- Interface responsive (mobile, tablette, ordinateur)

## Technologies

- HTML5 sémantique
- Tailwind CSS
- JavaScript (modules ES6, `fetch`, `async/await`)
- API [Open-Meteo](https://open-meteo.com/) (géocodage et prévisions, sans clé)

## Structure

```
├── index.html
├── assets/          image par défaut
├── css/             input.css et output.css
├── data/            plants.json
└── src/
    ├── main.js      événements
    ├── api.js       chargement des données et météo
    ├── data.js      recherche, filtre et tri
    ├── ui.js        affichage (DOM)
    └── validator.js validation Regex
```

## Installation

1. Cloner le dépôt.
2. Installer Tailwind :

```bash
npm install tailwindcss @tailwindcss/cli
```

3. Compiler les styles :

```bash
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

4. Ouvrir `index.html` avec l'extension **Live Server** de VS Code.

## Limites actuelles

- Les modifications de l'inventaire sont perdues au rechargement de la page.

## Améliorations possibles

- Sauvegarde avec `localStorage`
- Export CSV

## Utilisation de l'IA

Un assistant IA (Claude) a été utilisé comme mentor : explications, correction d'erreurs, exemples de code.