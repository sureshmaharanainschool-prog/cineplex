# 🎬 CineStream — Movies & Web Series Discovery Hub

A modern, responsive entertainment showcase web application built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Designed with a cinematic cyber-dark aesthetic featuring **Jet Black**, **Cerulean Blue**, and **Neon Red** theme accents.

---

## 🎨 Color Palette & Theme

The user interface follows a curated color system:

| Role | Color Name | Hex Code | Usage |
|---|---|---|---|
| **Background / Canvas** | Jet Black | `#0A0A0A` | Page background, cards surface, glassmorphism overlays |
| **Primary Accent** | Cerulean Blue | `#007BA7` | Badges, category filters, search glow, director labels |
| **Vibrant Highlight** | Neon Red | `#FF2D95` | Star ratings, bookmark buttons, pulse glows, notifications |

---

## ✨ Features

- **⭐ Rating Badges**: Prominently highlights IMDb / critical ratings on each title with glowing star indicators.
- **🏷️ Genre Classification**: Filter titles across Action, Sci-Fi, Drama, Crime, Adventure, Mystery, and Fantasy.
- **👥 Cast & Characters**: Displays lead cast members on cards and an expanded cast gallery with character roles inside the modal.
- **📖 Plot in Brief**: Clear, readable brief synopses on cards with comprehensive overviews in the expanded detail drawer.
- **🔍 Real-Time Search**: Instant live filtering by title, actor/cast name, director, or plot keywords.
- **📑 Multi-Category Switcher**: Toggle between **All Titles**, **Movies**, **Web Series**, and your personal **Watchlist**.
- **🔃 Smart Sorting**: Sort titles by **Highest Rating**, **Latest Release Year**, or **Title (A–Z)**.
- **❤️ Persistent Watchlist**: Bookmark movies and web series to a personalized list saved in browser `localStorage`.
- **🎞️ Cinematic Details Modal**: Click any card to open a full drawer with runtime, age rating, streaming platform, awards, cast gallery, and trailer preview.
- **📱 Fully Responsive**: Optimized for mobile phones, tablets, and desktop displays.

---

## 📂 Project Structure

```plaintext
c:\New folder (2)\
├── index.html       # Semantic HTML layout (Header, Hero spotlight, Filters, Grid, Modal)
├── styles.css       # Complete stylesheet with theme variables, glassmorphism, animations
├── app.js           # Media dataset, filtering, search, modal logic, and state management
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

No build tools, bundlers, or server dependencies are required.

### Option 1: Direct File Launch
Simply double-click `index.html` or open it directly in any modern web browser:
```plaintext
file:///c:/New%20folder%20(2)/index.html
```

### Option 2: Using a Local HTTP Server (Optional)
If you prefer running via a local server:

**With Python 3:**
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

**With Node.js / npx:**
```bash
npx serve .
```

---

## 🛠️ Adding New Movies or Web Series

To add your own movies or web series, open `app.js` and add an object to the `MEDIA_DATABASE` array:

```javascript
{
  id: "m-custom-id",
  title: "Your Title Here",
  type: "movie", // "movie" or "series"
  year: 2024,
  rating: 8.8,
  runtime: "2h 15m",
  maturity: "PG-13",
  director: "Director Name",
  platform: "Studio / Platform",
  awards: "Notable Awards or Nominations",
  genres: ["Action", "Sci-Fi"],
  poster: "https://example.com/poster.jpg",
  backdrop: "https://example.com/backdrop.jpg",
  plot: "A brief synopsis of the plot...",
  cast: [
    { name: "Actor 1", role: "Character 1" },
    { name: "Actor 2", role: "Character 2" }
  ],
  trailerNote: "Trailer highlight note."
}
```

The genre filters, category counters, and search index will automatically update.

---

## 🧰 Built With
- **HTML5**: Semantic tags, accessible attributes, and responsive layout.
- **CSS3**: Custom properties, CSS Grid, Flexbox, backdrop filters, animations.
- **Vanilla JavaScript (ES6+)**: Zero external JS dependencies.
- **Google Fonts**: Inter & Outfit.
- **Font Awesome 6**: Vector icons for ratings, bookmarks, filters, and controls.
