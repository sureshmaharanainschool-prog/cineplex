/**
 * CINESTREAM - Main Application Logic
 * Movies and Web Series Showcase Engine
 * Theme: Jet Black (#0A0A0A), Cerulean Blue (#007BA7), Neon Red (#FF2D95)
 */

// Curated Media Dataset (Movies and Web Series with detailed cast, plot in brief, ratings, genres, and imagery)
const MEDIA_DATABASE = [
  {
    id: "m-dune-2",
    title: "Dune: Part Two",
    type: "movie",
    year: 2024,
    rating: 8.6,
    runtime: "2h 46m",
    maturity: "PG-13",
    director: "Denis Villeneuve",
    platform: "Warner Bros. / Max",
    awards: "Winner of 2 Academy Awards (Anticipated)",
    genres: ["Sci-Fi", "Adventure", "Action", "Drama"],
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    plot: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    cast: [
      { name: "Timothée Chalamet", role: "Paul Atreides" },
      { name: "Zendaya", role: "Chani" },
      { name: "Rebecca Ferguson", role: "Lady Jessica" },
      { name: "Javier Bardem", role: "Stilgar" },
      { name: "Austin Butler", role: "Feyd-Rautha" }
    ],
    trailerNote: "Features heart-stopping Fremen desert battles and the rise of Muad'Dib across Arrakis."
  },
  {
    id: "s-breaking-bad",
    title: "Breaking Bad",
    type: "series",
    year: 2008,
    rating: 9.5,
    runtime: "5 Seasons (62 eps)",
    maturity: "TV-MA",
    director: "Vince Gilligan",
    platform: "AMC / Netflix",
    awards: "16 Primetime Emmy Awards",
    genres: ["Crime", "Drama", "Thriller"],
    poster: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    plot: "A chemistry teacher diagnosed with terminal lung cancer teams up with a former student to manufacture and sell crystal meth in order to secure his family's financial future, steadily transforming into a ruthless drug lord known as Heisenberg.",
    cast: [
      { name: "Bryan Cranston", role: "Walter White" },
      { name: "Aaron Paul", role: "Jesse Pinkman" },
      { name: "Anna Gunn", role: "Skyler White" },
      { name: "Dean Norris", role: "Hank Schrader" },
      { name: "Giancarlo Esposito", role: "Gus Fring" }
    ],
    trailerNote: "The seminal masterwork tracing Walter White's descent into the Albuquerque underworld."
  },
  {
    id: "m-oppenheimer",
    title: "Oppenheimer",
    type: "movie",
    year: 2023,
    rating: 8.9,
    runtime: "3h 00m",
    maturity: "R",
    director: "Christopher Nolan",
    platform: "Universal Pictures",
    awards: "Winner of 7 Academy Awards including Best Picture",
    genres: ["Biography", "Drama", "History"],
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    plot: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II at Los Alamos, followed by the political reckoning that threatened to erase his legacy.",
    cast: [
      { name: "Cillian Murphy", role: "J. Robert Oppenheimer" },
      { name: "Emily Blunt", role: "Katherine Oppenheimer" },
      { name: "Matt Damon", role: "Leslie Groves" },
      { name: "Robert Downey Jr.", role: "Lewis Strauss" },
      { name: "Florence Pugh", role: "Jean Tatlock" }
    ],
    trailerNote: "Nolan's monumental historical thriller showcasing the Trinity test and moral dilemma."
  },
  {
    id: "s-stranger-things",
    title: "Stranger Things",
    type: "series",
    year: 2016,
    rating: 8.7,
    runtime: "4 Seasons (34 eps)",
    maturity: "TV-14",
    director: "The Duffer Brothers",
    platform: "Netflix",
    awards: "12 Primetime Emmy Awards",
    genres: ["Sci-Fi", "Horror", "Drama", "Fantasy"],
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    plot: "When a young boy vanishes in a small Indiana town, his friends, family, and local sheriff uncover a mystery involving secret government experiments, terrifying supernatural forces, and a strange little girl with telekinetic powers.",
    cast: [
      { name: "Millie Bobby Brown", role: "Eleven" },
      { name: "Finn Wolfhard", role: "Mike Wheeler" },
      { name: "Winona Ryder", role: "Joyce Byers" },
      { name: "David Harbour", role: "Jim Hopper" },
      { name: "Gaten Matarazzo", role: "Dustin Henderson" }
    ],
    trailerNote: "Enter Hawkins, the Upside Down, and synth-heavy 1980s retro sci-fi nostalgia."
  },
  {
    id: "m-the-dark-knight",
    title: "The Dark Knight",
    type: "movie",
    year: 2008,
    rating: 9.0,
    runtime: "2h 32m",
    maturity: "PG-13",
    director: "Christopher Nolan",
    platform: "Warner Bros.",
    awards: "Winner of 2 Academy Awards",
    genres: ["Action", "Crime", "Drama", "Thriller"],
    poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1600&q=80",
    plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    cast: [
      { name: "Christian Bale", role: "Bruce Wayne / Batman" },
      { name: "Heath Ledger", role: "Joker" },
      { name: "Aaron Eckhart", role: "Harvey Dent" },
      { name: "Michael Caine", role: "Alfred Pennyworth" },
      { name: "Gary Oldman", role: "Jim Gordon" }
    ],
    trailerNote: "The peak superhero thriller featuring Heath Ledger's unforgettable legendary performance."
  },
  {
    id: "s-succession",
    title: "Succession",
    type: "series",
    year: 2018,
    rating: 8.9,
    runtime: "4 Seasons (39 eps)",
    maturity: "TV-MA",
    director: "Jesse Armstrong",
    platform: "HBO / Max",
    awards: "19 Primetime Emmy Awards",
    genres: ["Drama"],
    poster: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    plot: "The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world will change when their aging father Logan Roy steps down, sparking an all-out corporate civil war among his children.",
    cast: [
      { name: "Brian Cox", role: "Logan Roy" },
      { name: "Jeremy Strong", role: "Kendall Roy" },
      { name: "Sarah Snook", role: "Shiv Roy" },
      { name: "Kieran Culkin", role: "Roman Roy" },
      { name: "Matthew Macfadyen", role: "Tom Wambsgans" }
    ],
    trailerNote: "Cutting-edge dialogue, ruthless corporate betrayal, and Shakespearean family warfare."
  },
  {
    id: "m-interstellar",
    title: "Interstellar",
    type: "movie",
    year: 2014,
    rating: 8.7,
    runtime: "2h 49m",
    maturity: "PG-13",
    director: "Christopher Nolan",
    platform: "Paramount Pictures",
    awards: "Academy Award for Best Visual Effects",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    poster: "https://images.unsplash.com/photo-1447433589675-4aaa569f3e05?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    plot: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans through a mysterious wormhole near Saturn.",
    cast: [
      { name: "Matthew McConaughey", role: "Cooper" },
      { name: "Anne Hathaway", role: "Brand" },
      { name: "Jessica Chastain", role: "Murph" },
      { name: "Michael Caine", role: "Professor Brand" },
      { name: "Matt Damon", role: "Dr. Mann" }
    ],
    trailerNote: "Hans Zimmer's pipe organ score paired with mind-bending relativistic physics across gargantua."
  },
  {
    id: "s-severance",
    title: "Severance",
    type: "series",
    year: 2022,
    rating: 8.7,
    runtime: "2 Seasons (19 eps)",
    maturity: "TV-MA",
    director: "Dan Erickson & Ben Stiller",
    platform: "Apple TV+",
    awards: "2 Primetime Emmy Awards",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    poster: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    plot: "Mark leads a team of office workers at Lumon Industries whose memories have been surgically divided between their work and personal lives. When a mysterious colleague appears outside of work, it begins a journey to discover the truth about their jobs.",
    cast: [
      { name: "Adam Scott", role: "Mark Scout" },
      { name: "Patricia Arquette", role: "Harmony Cobel" },
      { name: "John Turturro", role: "Irving" },
      { name: "Christopher Walken", role: "Burt" },
      { name: "Britt Lower", role: "Helly R." }
    ],
    trailerNote: "A chilling corporate dystopian puzzle box exploring identity and severed consciousness."
  },
  {
    id: "m-inception",
    title: "Inception",
    type: "movie",
    year: 2010,
    rating: 8.8,
    runtime: "2h 28m",
    maturity: "PG-13",
    director: "Christopher Nolan",
    platform: "Warner Bros.",
    awards: "Winner of 4 Academy Awards",
    genres: ["Action", "Sci-Fi", "Adventure", "Thriller"],
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
    cast: [
      { name: "Leonardo DiCaprio", role: "Dom Cobb" },
      { name: "Joseph Gordon-Levitt", role: "Arthur" },
      { name: "Elliot Page", role: "Ariadne" },
      { name: "Tom Hardy", role: "Eames" },
      { name: "Ken Watanabe", role: "Saito" }
    ],
    trailerNote: "Gravity-defying visual architecture and mind-bending heist sequences within multiple dream levels."
  },
  {
    id: "s-the-last-of-us",
    title: "The Last of Us",
    type: "series",
    year: 2023,
    rating: 8.8,
    runtime: "2 Seasons (16 eps)",
    maturity: "TV-MA",
    director: "Craig Mazin & Neil Druckmann",
    platform: "HBO / Max",
    awards: "8 Primetime Emmy Awards",
    genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    plot: "Twenty years after a fungal pandemic ravages civilization, hardened survivor Joel is hired to smuggle 14-year-old Ellie across a dangerous, infected post-apocalyptic United States, discovering Ellie may hold the key to a cure.",
    cast: [
      { name: "Pedro Pascal", role: "Joel Miller" },
      { name: "Bella Ramsey", role: "Ellie Williams" },
      { name: "Gabriel Luna", role: "Tommy" },
      { name: "Anna Torv", role: "Tess" },
      { name: "Nick Offerman", role: "Bill" }
    ],
    trailerNote: "Emotionally devastating post-apocalyptic journey balancing terror with deep human connection."
  },
  {
    id: "m-blade-runner-2049",
    title: "Blade Runner 2049",
    type: "movie",
    year: 2017,
    rating: 8.0,
    runtime: "2h 44m",
    maturity: "R",
    director: "Denis Villeneuve",
    platform: "Sony Pictures / Warner Bros.",
    awards: "Winner of 2 Academy Awards (Cinematography, VFX)",
    genres: ["Sci-Fi", "Action", "Drama", "Mystery"],
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    plot: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years, threatening to unravel what remains of societal order.",
    cast: [
      { name: "Ryan Gosling", role: "Officer K" },
      { name: "Harrison Ford", role: "Rick Deckard" },
      { name: "Ana de Armas", role: "Joi" },
      { name: "Sylvia Hoeks", role: "Luv" },
      { name: "Robin Wright", role: "Lt. Joshi" }
    ],
    trailerNote: "Roger Deakins' neon-drenched cyberpunk masterpiece exploring humanity and artificial souls."
  },
  {
    id: "s-arcane",
    title: "Arcane",
    type: "series",
    year: 2021,
    rating: 9.0,
    runtime: "2 Seasons (18 eps)",
    maturity: "TV-14",
    director: "Christian Linke & Alex Yee",
    platform: "Riot Games / Netflix",
    awards: "4 Primetime Emmy Awards",
    genres: ["Animation", "Action", "Sci-Fi", "Fantasy"],
    poster: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80",
    backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1600&q=80",
    plot: "Set in the utopian city of Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic champions—sisters Vi and Powder—and the power that will tear them apart as Hextech magic emerges.",
    cast: [
      { name: "Hailee Steinfeld", role: "Vi" },
      { name: "Ella Purnell", role: "Jinx / Powder" },
      { name: "Kevin Alejandro", role: "Jayce" },
      { name: "Katie Leung", role: "Caitlyn" },
      { name: "Jason Spisak", role: "Silco" }
    ],
    trailerNote: "Revolutionary painterly animation style combined with an emotional, electrifying soundtrack."
  }
];

// Application State
const AppState = {
  activeType: "all",      // 'all' | 'movie' | 'series' | 'watchlist'
  activeGenre: "all",     // 'all' | specific genre string
  searchQuery: "",
  sortBy: "rating-desc",  // 'rating-desc' | 'year-desc' | 'title-asc'
  watchlist: new Set(JSON.parse(localStorage.getItem("cinestream_watchlist") || "[]")),
  selectedItem: null
};

// DOM References
const DOM = {
  mediaGrid: document.getElementById("mediaGrid"),
  noResultsState: document.getElementById("noResultsState"),
  resultsCount: document.getElementById("resultsCount"),
  activeFilterTags: document.getElementById("activeFilterTags"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  clearAllFiltersBtn: document.getElementById("clearAllFiltersBtn"),
  
  // Search
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  
  // Filter buttons & selects
  typeBtns: document.querySelectorAll(".type-btn"),
  sortSelect: document.getElementById("sortSelect"),
  genrePillsList: document.getElementById("genrePillsList"),
  
  // Watchlist in Nav
  watchlistNavBtn: document.getElementById("watchlistNavBtn"),
  watchlistCount: document.getElementById("watchlistCount"),
  
  // Hero elements
  heroSpotlight: document.getElementById("heroSpotlight"),
  heroBackdrop: document.getElementById("heroBackdrop"),
  heroType: document.getElementById("heroType"),
  heroRating: document.getElementById("heroRating"),
  heroYear: document.getElementById("heroYear"),
  heroTitle: document.getElementById("heroTitle"),
  heroGenres: document.getElementById("heroGenres"),
  heroPlot: document.getElementById("heroPlot"),
  heroCast: document.getElementById("heroCast"),
  heroExploreBtn: document.getElementById("heroExploreBtn"),
  heroWatchlistBtn: document.getElementById("heroWatchlistBtn"),
  
  // Modal Elements
  detailModal: document.getElementById("detailModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalBanner: document.getElementById("modalBanner"),
  modalType: document.getElementById("modalType"),
  modalRating: document.getElementById("modalRating"),
  modalYear: document.getElementById("modalYear"),
  modalRuntime: document.getElementById("modalRuntime"),
  modalTitle: document.getElementById("modalTitle"),
  modalGenres: document.getElementById("modalGenres"),
  modalPoster: document.getElementById("modalPoster"),
  modalWatchlistBtn: document.getElementById("modalWatchlistBtn"),
  modalDirector: document.getElementById("modalDirector"),
  modalPlatform: document.getElementById("modalPlatform"),
  modalMaturity: document.getElementById("modalMaturity"),
  modalAwards: document.getElementById("modalAwards"),
  modalFullPlot: document.getElementById("modalFullPlot"),
  modalCastGrid: document.getElementById("modalCastGrid"),
  trailerBackdrop: document.getElementById("trailerBackdrop"),
  trailerPlayTrigger: document.getElementById("trailerPlayTrigger"),
  trailerCaption: document.getElementById("trailerCaption"),
  
  toastContainer: document.getElementById("toastContainer")
};

// ===================================================================
// INITIALIZATION
// ===================================================================
function init() {
  renderGenrePills();
  updateWatchlistBadge();
  setupEventListeners();
  renderHeroSpotlight(MEDIA_DATABASE[0]);
  renderGrid();
}

// SVG Fallback generator for poster images
function getPosterFallbackSvg(title, type) {
  const isMovie = type === "movie";
  const bgGrad = isMovie ? "%23007BA7" : "%23FF2D95";
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250"><rect width="400" height="250" fill="%23121215"/><circle cx="200" cy="110" r="50" fill="${bgGrad}" opacity="0.2"/><path d="M190 90 L220 110 L190 130 Z" fill="${bgGrad}"/><text x="50%" y="190" text-anchor="middle" fill="%23FFFFFF" font-family="sans-serif" font-size="18" font-weight="bold">${encodeURIComponent(title)}</text><text x="50%" y="215" text-anchor="middle" fill="%23A0A5B5" font-family="sans-serif" font-size="12">${isMovie ? 'FEATURE FILM' : 'WEB SERIES'}</text></svg>`;
}

// Extract distinct genres from dataset
function getDistinctGenres() {
  const genres = new Set();
  MEDIA_DATABASE.forEach(item => {
    item.genres.forEach(g => genres.add(g));
  });
  return Array.from(genres).sort();
}

// Render Genre Filter Chips
function renderGenrePills() {
  const distinctGenres = getDistinctGenres();
  DOM.genrePillsList.innerHTML = `
    <button class="genre-chip ${AppState.activeGenre === 'all' ? 'active' : ''}" data-genre="all">
      All Genres
    </button>
  `;
  
  distinctGenres.forEach(genre => {
    const btn = document.createElement("button");
    btn.className = `genre-chip ${AppState.activeGenre === genre ? 'active' : ''}`;
    btn.dataset.genre = genre;
    btn.textContent = genre;
    DOM.genrePillsList.appendChild(btn);
  });
}

// ===================================================================
// HERO SPOTLIGHT
// ===================================================================
function renderHeroSpotlight(item) {
  if (!item) return;
  DOM.heroBackdrop.style.backgroundImage = `url('${item.backdrop || item.poster}')`;
  DOM.heroType.textContent = item.type === "movie" ? "FEATURED MOVIE" : "FEATURED SERIES";
  DOM.heroRating.innerHTML = `<i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}`;
  DOM.heroYear.textContent = item.year;
  DOM.heroTitle.textContent = item.title;
  
  DOM.heroGenres.innerHTML = item.genres.map(g => `<span class="genre-pill">${g}</span>`).join("");
  DOM.heroPlot.textContent = item.plot;
  DOM.heroCast.textContent = item.cast.map(c => c.name).join(", ");
  
  // Watchlist button on Hero
  const isBookmarked = AppState.watchlist.has(item.id);
  DOM.heroWatchlistBtn.classList.toggle("in-watchlist", isBookmarked);
  DOM.heroWatchlistBtn.innerHTML = isBookmarked
    ? `<i class="fa-solid fa-bookmark"></i> In Watchlist`
    : `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;

  DOM.heroExploreBtn.onclick = () => openDetailsModal(item);
  DOM.heroWatchlistBtn.onclick = () => {
    toggleWatchlist(item.id);
    renderHeroSpotlight(item);
  };
}

// ===================================================================
// FILTERING & SORTING LOGIC
// ===================================================================
function getFilteredAndSortedItems() {
  let items = [...MEDIA_DATABASE];

  // 1. Filter by Type / Watchlist
  if (AppState.activeType === "watchlist") {
    items = items.filter(item => AppState.watchlist.has(item.id));
  } else if (AppState.activeType !== "all") {
    items = items.filter(item => item.type === AppState.activeType);
  }

  // 2. Filter by Genre
  if (AppState.activeGenre !== "all") {
    items = items.filter(item => item.genres.includes(AppState.activeGenre));
  }

  // 3. Filter by Search Query
  if (AppState.searchQuery.trim() !== "") {
    const q = AppState.searchQuery.toLowerCase().trim();
    items = items.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDirector = item.director.toLowerCase().includes(q);
      const matchPlot = item.plot.toLowerCase().includes(q);
      const matchGenre = item.genres.some(g => g.toLowerCase().includes(q));
      const matchCast = item.cast.some(c => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q));
      return matchTitle || matchDirector || matchPlot || matchGenre || matchCast;
    });
  }

  // 4. Sorting
  items.sort((a, b) => {
    if (AppState.sortBy === "rating-desc") return b.rating - a.rating;
    if (AppState.sortBy === "year-desc") return b.year - a.year;
    if (AppState.sortBy === "title-asc") return a.title.localeCompare(b.title);
    return 0;
  });

  return items;
}

// ===================================================================
// CARD RENDERING
// ===================================================================
function renderGrid() {
  const items = getFilteredAndSortedItems();

  // Results count
  DOM.resultsCount.innerHTML = `Showing <strong>${items.length}</strong> title${items.length === 1 ? '' : 's'}`;

  // Update active tags & reset button
  updateFilterMetaTags();

  if (items.length === 0) {
    DOM.mediaGrid.innerHTML = "";
    DOM.noResultsState.style.display = "block";
    return;
  }

  DOM.noResultsState.style.display = "none";

  DOM.mediaGrid.innerHTML = items.map(item => {
    const isBookmarked = AppState.watchlist.has(item.id);
    const topCast = item.cast.slice(0, 3);
    const typeLabel = item.type === "movie" ? "MOVIE" : "SERIES";

    return `
      <article class="media-card" data-id="${item.id}">
        <!-- Poster Media -->
        <div class="card-media">
          <img class="card-poster-img" 
               src="${item.poster}" 
               alt="${item.title}" 
               loading="lazy" 
               onerror="this.onerror=null;this.src='${getPosterFallbackSvg(item.title, item.type)}'">
          <div class="card-media-overlay"></div>
          
          <span class="card-type-tag">${typeLabel}</span>
          <span class="card-rating-badge" title="IMDb Rating: ${item.rating}/10">
            <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}
          </span>

          <button class="card-bookmark-btn ${isBookmarked ? 'active' : ''}" 
                  data-action="bookmark" 
                  data-id="${item.id}"
                  title="${isBookmarked ? 'Remove from Watchlist' : 'Add to Watchlist'}"
                  aria-label="Bookmark">
            <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
          </button>
        </div>

        <!-- Content Details -->
        <div class="card-content">
          <div class="card-header-line">
            <h3 class="card-title" data-action="explore" data-id="${item.id}">${item.title}</h3>
            <span class="card-meta-line">${item.year} &bull; ${item.runtime}</span>
          </div>

          <!-- Genre Tags -->
          <div class="card-genre-list">
            ${item.genres.map(g => `<span class="card-genre-tag">${g}</span>`).join("")}
          </div>

          <!-- Plot in Brief -->
          <p class="card-plot-brief" title="${escapeHtml(item.plot)}">
            ${item.plot}
          </p>

          <!-- Key Cast Members -->
          <div class="card-cast-wrapper">
            <div class="card-cast-label">
              <i class="fa-solid fa-users"></i> Cast:
            </div>
            <div class="card-cast-chips">
              ${topCast.map(c => `<span class="cast-chip" title="as ${c.role}">${c.name}</span>`).join("")}
            </div>
          </div>

          <!-- Card Footer Action -->
          <div class="card-footer">
            <button class="btn-card-details" data-action="explore" data-id="${item.id}">
              <i class="fa-solid fa-circle-info"></i> View Details & Cast
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function updateFilterMetaTags() {
  const tags = [];
  let isFiltered = false;

  if (AppState.activeType !== "all") {
    const label = AppState.activeType === "watchlist" ? "My Watchlist" : (AppState.activeType === "movie" ? "Movies" : "Web Series");
    tags.push(`<span class="active-tag"><i class="fa-solid fa-layer-group"></i> ${label}</span>`);
    isFiltered = true;
  }

  if (AppState.activeGenre !== "all") {
    tags.push(`<span class="active-tag"><i class="fa-solid fa-tag"></i> ${AppState.activeGenre}</span>`);
    isFiltered = true;
  }

  if (AppState.searchQuery.trim() !== "") {
    tags.push(`<span class="active-tag"><i class="fa-solid fa-magnifying-glass"></i> "${escapeHtml(AppState.searchQuery)}"</span>`);
    isFiltered = true;
  }

  DOM.activeFilterTags.innerHTML = tags.join("");
  DOM.resetFiltersBtn.style.display = isFiltered ? "inline-flex" : "none";
}

// ===================================================================
// MODAL DRAWER LOGIC
// ===================================================================
function openDetailsModal(item) {
  AppState.selectedItem = item;

  DOM.modalBanner.style.backgroundImage = `url('${item.backdrop || item.poster}')`;
  DOM.modalType.textContent = item.type === "movie" ? "MOVIE" : "WEB SERIES";
  DOM.modalRating.innerHTML = `<i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)} / 10`;
  DOM.modalYear.textContent = item.year;
  DOM.modalRuntime.textContent = item.runtime;
  DOM.modalTitle.textContent = item.title;

  DOM.modalGenres.innerHTML = item.genres.map(g => `<span class="genre-pill">${g}</span>`).join("");
  DOM.modalPoster.onerror = () => { DOM.modalPoster.src = getPosterFallbackSvg(item.title, item.type); };
  DOM.modalPoster.src = item.poster;
  DOM.modalPoster.alt = `${item.title} Poster`;

  DOM.modalDirector.textContent = item.director;
  DOM.modalPlatform.textContent = item.platform;
  DOM.modalMaturity.textContent = item.maturity;
  DOM.modalAwards.textContent = item.awards;

  DOM.modalFullPlot.textContent = item.plot;

  // Render Full Cast Grid
  DOM.modalCastGrid.innerHTML = item.cast.map(c => {
    const initials = c.name.split(" ").map(n => n[0]).join("").slice(0, 2);
    return `
      <div class="cast-member-card">
        <div class="cast-avatar">${initials}</div>
        <div class="cast-name">${c.name}</div>
        <div class="cast-character">as ${c.role}</div>
      </div>
    `;
  }).join("");

  // Trailer preview backdrop
  DOM.trailerBackdrop.style.backgroundImage = `url('${item.backdrop || item.poster}')`;
  DOM.trailerCaption.textContent = `Watch Official Trailer (${item.title})`;

  // Watchlist button on modal
  updateModalWatchlistBtn(item.id);

  DOM.detailModal.classList.add("open");
  DOM.detailModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function updateModalWatchlistBtn(id) {
  const isBookmarked = AppState.watchlist.has(id);
  DOM.modalWatchlistBtn.classList.toggle("in-watchlist", isBookmarked);
  DOM.modalWatchlistBtn.innerHTML = isBookmarked
    ? `<i class="fa-solid fa-bookmark"></i> <span>Saved to Watchlist</span>`
    : `<i class="fa-regular fa-bookmark"></i> <span>Add to Watchlist</span>`;
}

function closeDetailsModal() {
  DOM.detailModal.classList.remove("open");
  DOM.detailModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ===================================================================
// WATCHLIST ACTIONS
// ===================================================================
function toggleWatchlist(id) {
  const item = MEDIA_DATABASE.find(m => m.id === id);
  if (!item) return;

  if (AppState.watchlist.has(id)) {
    AppState.watchlist.delete(id);
    showToast(`Removed "${item.title}" from Watchlist`, "blue", "fa-bookmark");
  } else {
    AppState.watchlist.add(id);
    showToast(`Added "${item.title}" to Watchlist!`, "neon", "fa-heart");
  }

  // Persist in localStorage
  localStorage.setItem("cinestream_watchlist", JSON.stringify(Array.from(AppState.watchlist)));

  updateWatchlistBadge();
  if (AppState.selectedItem && AppState.selectedItem.id === id) {
    updateModalWatchlistBtn(id);
  }
  renderGrid();
}

function updateWatchlistBadge() {
  const count = AppState.watchlist.size;
  DOM.watchlistCount.textContent = count;
  DOM.watchlistCount.style.display = count > 0 ? "inline-block" : "none";
}

// Toast Notifications
function showToast(message, variant = "neon", icon = "fa-circle-check") {
  const toast = document.createElement("div");
  toast.className = `toast ${variant === "blue" ? "blue" : ""}`;
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// ===================================================================
// EVENT LISTENERS
// ===================================================================
function setupEventListeners() {
  // Search input live filter
  DOM.searchInput.addEventListener("input", (e) => {
    AppState.searchQuery = e.target.value;
    DOM.clearSearchBtn.style.display = AppState.searchQuery.length > 0 ? "block" : "none";
    renderGrid();
  });

  DOM.clearSearchBtn.addEventListener("click", () => {
    DOM.searchInput.value = "";
    AppState.searchQuery = "";
    DOM.clearSearchBtn.style.display = "none";
    renderGrid();
    DOM.searchInput.focus();
  });

  // Type filter buttons
  DOM.typeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      DOM.typeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      AppState.activeType = btn.dataset.type;
      renderGrid();
    });
  });

  // Genre pills
  DOM.genrePillsList.addEventListener("click", (e) => {
    const chip = e.target.closest(".genre-chip");
    if (!chip) return;
    document.querySelectorAll(".genre-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    AppState.activeGenre = chip.dataset.genre;
    renderGrid();
  });

  // Sort dropdown
  DOM.sortSelect.addEventListener("change", (e) => {
    AppState.sortBy = e.target.value;
    renderGrid();
  });

  // Header Watchlist shortcut
  DOM.watchlistNavBtn.addEventListener("click", () => {
    DOM.typeBtns.forEach(b => b.classList.remove("active"));
    const wlBtn = document.querySelector(`.type-btn[data-type="watchlist"]`);
    if (wlBtn) wlBtn.classList.add("active");
    AppState.activeType = "watchlist";
    renderGrid();
    window.scrollTo({ top: DOM.mediaGrid.offsetTop - 120, behavior: "smooth" });
  });

  // Reset filters
  const resetAll = () => {
    AppState.activeType = "all";
    AppState.activeGenre = "all";
    AppState.searchQuery = "";
    DOM.searchInput.value = "";
    DOM.clearSearchBtn.style.display = "none";
    DOM.typeBtns.forEach(b => b.classList.remove("active"));
    document.querySelector(`.type-btn[data-type="all"]`).classList.add("active");
    document.querySelectorAll(".genre-chip").forEach(c => c.classList.remove("active"));
    document.querySelector(`.genre-chip[data-genre="all"]`).classList.add("active");
    renderGrid();
  };

  DOM.resetFiltersBtn.addEventListener("click", resetAll);
  DOM.clearAllFiltersBtn.addEventListener("click", resetAll);

  // Card clicks (Delegation)
  DOM.mediaGrid.addEventListener("click", (e) => {
    const bookmarkBtn = e.target.closest('[data-action="bookmark"]');
    if (bookmarkBtn) {
      e.stopPropagation();
      toggleWatchlist(bookmarkBtn.dataset.id);
      return;
    }

    const exploreTarget = e.target.closest('[data-action="explore"]') || e.target.closest('.media-card');
    if (exploreTarget) {
      const id = exploreTarget.dataset.id || exploreTarget.closest('.media-card').dataset.id;
      const item = MEDIA_DATABASE.find(m => m.id === id);
      if (item) openDetailsModal(item);
    }
  });

  // Modal events
  DOM.modalCloseBtn.addEventListener("click", closeDetailsModal);
  DOM.detailModal.addEventListener("click", (e) => {
    if (e.target === DOM.detailModal) closeDetailsModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && DOM.detailModal.classList.contains("open")) {
      closeDetailsModal();
    }
  });

  DOM.modalWatchlistBtn.addEventListener("click", () => {
    if (AppState.selectedItem) {
      toggleWatchlist(AppState.selectedItem.id);
    }
  });

  // Trailer play simulation
  DOM.trailerPlayTrigger.addEventListener("click", () => {
    showToast(`Streaming trailer preview for "${AppState.selectedItem?.title}"...`, "blue", "fa-play");
  });
}

// Helper to escape HTML characters
function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Start application
document.addEventListener("DOMContentLoaded", init);
