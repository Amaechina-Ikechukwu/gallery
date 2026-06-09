# Image Gallery App

A highly polished, immersive web application for browsing, searching, and managing a curated collection of beautiful images. Built with React, Vite, and Tailwind CSS.

## 🎯 Features

- **Immersive Fullscreen Home** - A landing page featuring a fullscreen landscape background, clean reveal animations, and a top-aligned transparent navigation menu.
- **Masonry Grid Gallery** - A Pinterest-style fluid masonry layout on the gallery page with dynamic image aspect ratios (1:1, 3:4, 2:3, 3:2) for a natural, modern image layout.
- **Floating Search FAB** - A floating action search button in the bottom-right corner that expands horizontally with a liquid-glass search input box to filter images in real-time.
- **Infinite Scrolling** - Completely buttonless image loading powered by `IntersectionObserver` that automatically appends more images as the user scrolls.
- **Linear Gradient Labels** - Card titles and categories directly overlay the image on a custom bottom-to-top linear gradient (solid dark to transparent) to keep visual focus entirely on the media.
- **Unified Glass Popup Preview** - Clicking any image launches a large, dark glassmorphic modal preview containing a unified top-right glass action bar (Close & Download).
- **Persistent Favorites** - A dedicated favorites page displaying your saved images with local storage persistence, set against a dark-tinted landscape backdrop.
- **Glassmorphic Aesthetics** - Sleek, modern cards using thin border highlights and low-opacity backdrops to emulate an iPhone liquid-glass design.
- **Social Links Integration** - Floating, top-right GitHub and Twitter (X) icons mapped to your personal profiles globally in the header.

## 📋 Project Structure

```
image-gallery-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── GalleryGrid.jsx       # Masonry grid loader
│   │   ├── ImageCard.jsx         # Image card with popups and gradient text
│   │   └── Navbar.jsx            # Transparent top nav and social links
│   ├── context/             # React Context for state management
│   │   └── FavoritesContext.jsx  # Favorites state and localStorage
│   ├── pages/               # Page components
│   │   ├── About.jsx        # Glassmorphic about page
│   │   ├── Favorites.jsx    # Favorites view with masonry grid
│   │   ├── Gallery.jsx      # Immersive gallery page with floating search & scroll
│   │   └── Home.jsx         # Fullscreen landing page with parallax scroll
│   ├── data/
│   │   └── images.js        # Dynamic 500-image generator with varying aspect ratios
│   ├── App.jsx              # App component with routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind theme configurations and custom scrollbars
├── public/                  # Static assets & custom camera favicon
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── index.html               # Entry point
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2
- **Build Tool**: Vite 8.0
- **Styling**:
  - Tailwind CSS 4.3 (native theme configurations, custom scrollbars, keyframe animations)
  - Material-UI 9.0 (modal preview components)
- **Routing**: React Router DOM 7.16
- **Icons**: React Icons 5.6 (including FontAwesome 6 icons)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the repository**
   ```bash
   cd image-gallery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will run at `http://localhost:5173`

## 📦 Available Scripts

- **`npm run dev`** - Start the development server with hot reload
- **`npm run build`** - Build the app for production
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

## 📷 Dynamic Image Data

The application generates **500 images** dynamically with rich metadata. Images are divided into four main categories: **Nature, City, Food, and People**.

To support the masonry layout, images are generated with cycling vertical and horizontal dimensions:
- **Square (1:1)**
- **Portrait (3:4)**
- **Portrait (2:3)**
- **Landscape (3:2)**

## 💾 Data Persistence

Favorites are persisted locally using **localStorage**:
- Favorites are automatically saved when you click the heart icon on any image.
- Works entirely on the client-side with zero backend dependencies.
- Persistent across browser restarts and sessions.

## 🎨 Design Guidelines

The site features a consistent dark-theme glass design:
- **Thin Scrollbar**: Set globally in `index.css` to occupy only `6px` of width with semi-transparent indicators.
- **Spacious Layouts**: Clean page containers with a top safety zone to keep grids separate from the navbar.
- **Subtle Borders**: Rounded card corners are limited to `rounded-lg` (8px) and tech tags to `rounded-md` (6px) to avoid bulkiness.

## 📄 License

This project is created for educational purposes.

---

**Built with ❤️ using React & Vite**
