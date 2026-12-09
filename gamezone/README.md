# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# 🎮 GAMEZONE — Gaming Store

A modern and responsive gaming store built with React, TypeScript, and Tailwind CSS.

GAMEZONE is an online gaming store where users can explore gaming accessories and video games, search for products, manage favorites, and place demo orders.

## ✨ Features

- 🛍️ Product catalog
- 🎮 Video games catalog
- 🔍 Search for products and games
- 🗂️ Product category filtering
- 🛒 Shopping cart with quantity controls
- ❤️ Favorites for products and games
- 💳 Demo checkout with cash or card payment selection
- 🌙 Dark and light themes
- 💾 LocalStorage data persistence
- 📱 Responsive design
- 🔎 SEO optimization

## 🛠️ Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- HTML5
- CSS3

## 📂 Project Structure

src/
├── components/
├── data/
├── pages/
├── types/
├── App.tsx
├── index.css
└── main.tsx

public/
└── favicon.svg

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/IrakliPera/GAMEZONE.git
```

### 2. Navigate to the project folder

```bash
cd GAMEZONE
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

## 🏗️ Production Build

```bash
npm run build
```

## 💳 Payment Information

GAMEZONE includes a demonstration checkout process.

Users can select cash on delivery or card payment. No real payments are processed.

## 👨‍💻 Author

**Irakli Peradze**

GitHub: [IrakliPera](https://github.com/IrakliPera)

---

⭐ If you like this project, feel free to give it a star!
