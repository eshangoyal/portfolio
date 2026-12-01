// ── EDIT THIS FILE TO UPDATE THE SITE ──────────────────────────────
// Everything on the page is built from these lists.
// Films + reels are real. Account handles/counts below are still placeholders.

window.SITE = {
  name: "ESHAN",
  tagline: "Filmmaker and traveller. I make AI animated films and cinematic videos from the road.",
  bounty: null,                 // total views as a number (e.g. 1240000) — null shows "DEAD OR ALIVE"
  heroVideo: "videos/hero-ghats.mp4",
  photo: "img/me-poster.jpg",   // Wanted-poster face (cartoon avatar close-up)
  aboutPhoto: "img/me.jpg",
  // contact email, split so spam bots scanning the page can't read it
  emailParts: ["contacteshangoyal", "gmail.com"],
  web3formsKey: "202148df-f6a0-4075-9179-2b27ef7aa7d3",   // public form key (safe to be in the page)
  about: {
    title: "A filmmaker who travels.<br>A traveller who makes films.",
    bio: [
      "I'm Eshan, a filmmaker who's always on the move. I travel with a camera and turn mountain trails, coastlines and early mornings into short cinematic videos.",
      "Back home, I build stories with AI: characters, worlds and scenes, brought to life frame by frame. Many of my films star a traveller who looks a lot like me.",
      "Two crafts, one goal: make you feel like you were there.",
    ],
    chips: ["AI Filmmaking", "Cinematic Travel Videos", "Himalayan Treks"],
  },
  // count: follower count as text (e.g. "8.1K") — leave "" to hide it
  accounts: [
    { platform: "Instagram", handle: "@eshan.creates", count: "", what: "AI filmmaking",   url: "https://www.instagram.com/eshan.creates/", color: "#e1306c" },
    { platform: "Instagram", handle: "@eshangoyal",    count: "", what: "Travel: cinematic & informative", url: "https://www.instagram.com/eshangoyal", color: "#e1306c" },
    { platform: "YouTube",   handle: "@EshanGoyalYT",  count: "", what: "Travel videos", url: "https://www.youtube.com/@EshanGoyalYT", color: "#ff2a2a" },
  ],
  brands: ["Myprotein", "Athflex"],   // "Brands I've worked with" strip under Follow me
  travel: [   // travel accounts shown in the Travel section
    { handle: "@eshangoyal",  url: "https://www.instagram.com/eshangoyal" },
    { handle: "@eshanwards", url: "https://www.instagram.com/eshanwards" },
  ],
};

// AI films. "video" = short muted loop, "full" = full film with sound.
// Add "prompt" to show "Prompt I used"; otherwise "about" is shown.
window.FILMS = [
  {
    id: "camera-thief",
    title: "The Camera Thief",
    tag: "3D animation",
    video: "videos/camera-thief.mp4",
    full: "videos/camera-thief-full.mp4",
    poster: "posters/camera-thief.jpg",
    about: "A traveller shoots the sunrise over the Varanasi ghats until a monkey snatches his camera. The chase that follows runs through temple steps, flower stalls and painted lanes.",
  },
  {
    id: "last-train",
    title: "The Last Train",
    tag: "3D animation",
    video: "videos/last-train.mp4",
    full: "videos/last-train-full.mp4",
    poster: "posters/last-train.jpg",
    about: "Late, ticket in hand, the traveller races through a sunset station. One flying leap later he's on the train, grinning, as Kanpur Central slides past the window.",
  },
  {
    id: "shiva",
    title: "Neelkanth",
    tag: "3D animation · Myth",
    video: "videos/shiva.mp4",
    full: "videos/shiva-full.mp4",
    poster: "posters/shiva.jpg",
    about: "A poison rises from the churning ocean, dark enough to burn the three worlds. While everyone runs, Shiva walks down from Kailash to meet it.",
  },
];

// Reels in display order (01 → 08). icon = emoji before the place line.
window.REELS = [
  { title: "Nainital in September", place: "Nainital, Uttarakhand", icon: "📍", video: "reels/nainital.mp4", full: "reels/nainital-full.mp4", poster: "reels/nainital.jpg", link: "#" },
  { title: "Nobody told me Karnataka looks like this", place: "Karnataka coast", icon: "📍", video: "reels/karnataka.mp4", full: "reels/karnataka-full.mp4", poster: "reels/karnataka.jpg", link: "#" },
  { title: "What is your dream?", place: "The Himalayas", icon: "📍", video: "reels/the-dream.mp4", full: "reels/the-dream-full.mp4", poster: "reels/the-dream.jpg", link: "#" },
  { title: "Solo travel, but you're also the cameraman", place: "The Himalayas", icon: "📍", video: "reels/cameraman.mp4", full: "reels/cameraman-full.mp4", poster: "reels/cameraman.jpg", link: "#" },
  { title: "Nagri nagri fira musafir", place: "Mountains to the sea", icon: "📍", video: "reels/musafir.mp4", full: "reels/musafir-full.mp4", poster: "reels/musafir.jpg", link: "#" },
  { title: "Gym, but cinematic", place: "Training", icon: "💪", video: "reels/gym-cinematic.mp4", full: "reels/gym-cinematic-full.mp4", poster: "reels/gym-cinematic.jpg", link: "#" },
  { title: "Let's train this winter", place: "Training", icon: "💪", video: "reels/train-this-winter.mp4", full: "reels/train-this-winter-full.mp4", poster: "reels/train-this-winter.jpg", link: "#" },
  { title: "This mentality.", place: "Anime edit", icon: "⚡", video: "reels/mentality.mp4", full: "reels/mentality-full.mp4", poster: "reels/mentality.jpg", link: "#" },
];
