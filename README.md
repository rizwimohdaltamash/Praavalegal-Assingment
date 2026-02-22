# ⚖️ PraavaLegal – Floating Hero Section

A pixel-perfect recreation of the **"Legal Work Platform"** hero section for **PraavaLegal**, built as a frontend assignment. Features a split layout with animated floating cards, blurred background blobs, dark mode, and smooth Framer Motion entrance animations.

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-EF0072?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-latest-F56565?style=for-the-badge&logo=lucide&logoColor=white)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── FloatingCard.tsx   # Reusable pill card (color, rotation, icon, label)
│   ├── JohnDoeCard.tsx    # Unique portal card variant with avatar & message
│   └── HeroSection.tsx    # Full split-layout hero section
├── App.tsx                # Root component with dark mode state
├── index.css              # Tailwind directives + Google Font import
tailwind.config.js         # Tailwind 3.4 config (custom colors, keyframes)
vite.config.ts             # Vite config with PostCSS wired in
vercel.json                # Vercel deployment config
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) **v18 or higher**
- **npm** v9+ (comes with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/rizwimohdaltamash/Praavalegal-Assingment.git
cd Praavalegal-Assingment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

---

## ☁️ Deploy to Vercel

This project includes a `vercel.json` for zero-config deployment.

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the `Praavalegal-Assingment` repository
4. Vercel auto-detects Vite — click **Deploy**

---

## ✨ Features

- 🎨 **Split Layout** — text on the left, floating cards on the right
- 💊 **Floating Cards** — `FloatingCard` component accepts `color`, `rotation`, `icon`, `label` props
- 🪪 **John Doe Portal Card** — unique variant with avatar, message, and orange accent bar
- 🌊 **Background Blobs** — animated blurred shapes behind the content
- 🌙 **Dark Mode** — toggle via the navbar button (persists on `<html>` class)
- ⚡ **Framer Motion Animations** — entrance fade-in + scale, hover lift effects, continuous float loops
- 📱 **Responsive** — floating cards stack gracefully on mobile
