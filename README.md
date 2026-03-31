# Pravaas - Explore Maharashtra 🌿

A modern, immersive, and cinematic tourism website starter project built with **React**, **GSAP**, and **Lenis**.

### 📽️ [Preview Cinematic Experience]

## 🚀 Getting Started

Follow these steps to run the project locally:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:5173`

---

## 🛠️ Tech Stack

- **React (Vite)**: Fast development and optimized builds.
- **GSAP (GreenSock)**: Industry-standard animation library.
- **ScrollTrigger**: GSAP plugin for scroll-controlled animations.
- **Lenis**: Modern smooth scrolling library with momentum.
- **Vanilla CSS**: Custom premium styling with a Dark & Gold aesthetic.

---

## ✨ Features Included

- **Fullscreen Hero**: GSAP entrance animations with parallax background.
- **Smooth Scrolling**: Lenis integration for a premium feel.
- **Scroll Animations**: Fade, slide, and scale effects using ScrollTrigger.
- **Pinned Sections**: Demonstration of pinning content during scroll.
- **Responsive Design**: Optimized for mobile, tablet, and desktop.
- **Premium UI**: High-impact typography and minimal aesthetic.

---

## 🏗️ Next.js Migration Guide (Recommended for Production)

Migrating this project to Next.js offers benefits like **automatic SEO**, **Server-Side Rendering (SSR)**, and **Image Optimization**.

### 1. Folder Structure Transition (App Router)

- Move `src/components/` to `app/components/`
- Move `src/pages/Home.jsx` logic to `app/page.js`
- Move `src/styles/` to `app/styles/`
- `src/App.jsx` Lenis logic should be wrapped in a **client-side Layout component**.

### 2. Client Components (`'use client'`)

Since GSAP and Lenis rely on browser-only APIs (`window`, `document`), you must add `'use client'` at the top of components that use `useEffect` or animation hooks.

### 3. Benefits of Next.js

- **SEO**: Better crawlability for tourism sites.
- **Performance**: Automatic image optimization (`next/image`) for faster loads of high-res landscapes.
- **Routing**: Ease of creating dynamic pages for each destination (e.g., `/destinations/[slug]`).

---

## 🎨 Design System

- **Primary Color**: Metallic Gold (`#d4af37`)
- **Background**: Deep Onyx (`#0c0c0c`)
- **Typography**: 
  - Serif: *Playfair Display* (Elegant, Traditional)
  - Sans-Serif: *Outfit* (Modern, Minimal)

---

## 🤝 Contributing

This is a starter template. Feel free to enhance it by adding custom SVG icons, custom cursors, or more advanced GSAP timelines.

*Happy Coding!* 🚀
