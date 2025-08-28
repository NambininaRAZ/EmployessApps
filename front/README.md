# 🎨 IRIS UI – Frontend React + TypeScript + Vite + TailwindCSS

Ce projet est l'interface utilisateur du système IRIS. Il est construit avec **React**, **TypeScript**, **Vite** et **TailwindCSS** pour un développement rapide, moderne et maintenable.

---

## 🛠️ Stack technique

- [React](https://reactjs.org/) – Librairie JavaScript pour créer des interfaces utilisateurs.
- [TypeScript](https://www.typescriptlang.org/) – Superset typé de JavaScript.
- [Vite](https://vitejs.dev/) – Bundler rapide pour les projets modernes.
- [Tailwind CSS](https://tailwindcss.com/) – Framework CSS utilitaire pour un design rapide et responsive.
- [ESLint](https://eslint.org/) – Linter pour garder un code propre.

---

## ⚙️ Prérequis

- Node.js ≥ 16.x
- npm ou yarn

---

## 🚀 Création & configuration du projet

```bash
npm create vite@latest ui --template react-ts
cd ui
npm install
```

### 🔧 Installation TailwindCSS

```bash
npm install -D tailwindcss@3.0.0 postcss autoprefixer
npx tailwindcss init -p
```

Renommez les fichiers suivants en `.cjs` :

- `tailwind.config.js` → `tailwind.config.cjs`
- `postcss.config.js` → `postcss.config.cjs`

### 🧩 Configuration Tailwind

Dans `tailwind.config.cjs` :

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

Dans `src/index.css` :

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## ✅ Lancer l'application en développement

```bash
npm run dev
```

Ouvrir dans le navigateur : [http://localhost:5173](http://localhost:5173)
Ouvrir dans le navigateur : [http://IP:PORT](a configurer dans vite.config.ts)

```ts: vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 2345,
    strictPort: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

---

## 🧪 Linting & Qualité du code

### ESLint configuration recommandée

Si vous développez pour la production, utilisez des règles strictes avec type-checking (Extension de la configuration ESLint pour projets professionnels) :

```js
// eslint.config.js
export default tseslint.config({
  extends: [
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    parserOptions: {
      project: ["./tsconfig.node.json", "./tsconfig.app.json"],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

### Plugins utiles pour React

```bash
npm install eslint-plugin-react-x eslint-plugin-react-dom --save-dev
```

Et dans `eslint.config.js` :

```js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config({
  plugins: {
    "react-x": reactX,
    "react-dom": reactDom,
  },
  rules: {
    ...reactX.configs["recommended-typescript"].rules,
    ...reactDom.configs.recommended.rules,
  },
});
```

---

## 📁 Structure du projet

```
ui/
├── src/
│   ├── assets/         # Images, logos, etc.
│   ├── components/     # Composants réutilisables
│   ├── pages/          # Pages principales de l'app
│   ├── hooks/          # Hooks personnalisés
│   ├── services/       # API calls, services de données
│   ├── styles/         # Fichiers CSS ou Tailwind
│   └── main.tsx        # Entrée principale
├── public/             # Fichiers publics
├── index.html
├── tailwind.config.cjs
├── postcss.config.cjs
└── vite.config.ts
```

---

## 📄 Déploiement

Utilisez des solutions comme :

- [Vercel](https://vercel.com/)
- [Netlify](https://netlify.com/)
- [Render](https://render.com/)

> Le projet est prêt à être déployé après un `npm run build`.

---

## 🧾 Auteur

- **Trofel**
- Email : trofel.2025@gmail.com

---

## 🔗 Backend associé

Voir le projet [IRIS API – Backend Django + DRF + Celery/Redis](../backend/README.md)
🔗 Link: ...
