# Portfolio React - Almia Hakim

Portfolio React/Vite realise pour l'exercice ISGB 2025-2026. Il montre un routage protege, un theme clair/sombre, une liste de projets filtrable et un mini-blog en donnees locales.

## Apercu rapide
- Routage `react-router-dom` avec redirection initiale vers `/login`
- Authentification demo cote client + `ProtectedRoute` pour securiser les pages
- Theme clair/sombre persistant via `localStorage`
- Pages : Login, Home (profil), Projects (filtres + recherche), Project Detail (route dynamique), Blog (liste + article), Contact (formulaire controle)
- Composants reutilisables : Navbar (avec toggle de theme), Footer, ProjectCard

## Identifiants de test
- Email : `almiahakim@gmail.com`
- Mot de passe : `277353`

## Prerequis
- Node.js 16+ et npm

## Installation et commandes
```powershell
cd c:\Users\almia\Desktop\3ieme\framework\portfolio
npm install
npm run dev      # demarre Vite en mode developpement
npm run build    # build de production
npm run preview  # previsualisation du build local
```
Vite affichera l'URL locale (souvent http://localhost:5173).

## Stack principale
- React 18
- Vite 5
- react-router-dom 6

## Structure du projet
```text
/ (racine Vite)
 src/
   main.jsx                # bootstrap React + router
   App.jsx                 # routes et layout global (Navbar/Footer)
   index.css               # styles globaux + themes
   components/             # Navbar, Footer, ProjectCard, ProtectedRoute, Modal
   context/                # AuthContext, ThemeContext
   pages/                  # Login, Home, Projects, ProjectDetail, BlogList, BlogPost, Contact
 image/                     # assets statiques
 package.json
```

## Notes techniques
- Auth : `AuthContext` stocke `isLoggedIn`/`user`, `login()` positionne l'utilisateur et redirige vers `/home`, `logout()` reinitialise puis renvoie vers `/login`.
- Theme : `ThemeContext` applique `data-theme` au document et persiste la preference (clair/sombre).
- Donnees : projets et articles de blog sont codes en dur pour la demo ; Contact simule un envoi (console + message local).
- Accessibilite : boutons de theme avec labels ARIA, validation basique du formulaire de login.
