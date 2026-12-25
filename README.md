# Responsive Navbar (React + Vite)

A responsive navigation bar built with React, Vite, semantic HTML, and custom CSS3 media queries without external UI libraries.

## Features

- **Desktop (`>= 1024px`)**: White horizontal navbar with left-aligned brand logo, horizontally aligned links (`Home`, `How it works`, `Features`, `Pricing`), green `Create Account` button on the right, clean spacing, and subtle shadow.
- **Tablet (`640px – 1023px`)**: Full-width green navbar with visible logo, expandable horizontal navigation links, white `X` close icon, and smooth CSS transitions.
- **Mobile (`<= 639px`)**: Compact top bar opening into a full-screen green navigation menu with vertically centered links, bottom-aligned `Create Account` button, top-right close icon, and smooth open/close animations.
- **Accessibility & UX**: Semantic `<header>` / `<nav>`, `useState` menu control, `aria-expanded` / `aria-controls` / `aria-current`, keyboard `Escape` support, `:focus-visible` outlines, and zero horizontal overflow.

## Project Structure

```text
responsive-navbar/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Setup & Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Create a production build**

   ```bash
   npm run build
   ```

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## Deployment (Vercel)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
