import { useEffect, useMemo, useState } from "react";

const starterVideos = [
  {
    id: "mrbeast-squid-game",
    title: "$456,000 Squid Game In Real Life!",
    channel: "MrBeast",
    category: "Top Creators",
    youtubeId: "0e3GPea1Tyg",
    duration: "25:42",
    views: "Massive views",
    date: "YouTube",
    subLabel: "Top global creator",
    description:
      "A high-energy MrBeast challenge video loaded through the official YouTube embed player. Ads may appear normally.",
  },
  {
    id: "logan-help-me-help-you",
    title: "Help Me Help You",
    channel: "Logan Paul",
    category: "Entertainment",
    youtubeId: "pT20g6lTZ-k",
    duration: "Music",
    views: "Popular",
    date: "YouTube",
    subLabel: "Major creator",
    description:
      "A popular Logan Paul video shown inside a clean GlassTube card and official YouTube embed.",
  },
  {
    id: "ksi-thick-of-it",
    title: "Thick Of It",
    channel: "KSI",
    category: "Music",
    youtubeId: "At8v_Yc044Y",
    duration: "Music",
    views: "Trending creator",
    date: "YouTube",
    subLabel: "Major UK creator",
    description:
      "KSI content presented inside the GlassTube interface using YouTube's official embed player.",
  },
  {
    id: "carryminati-street-food",
    title: "Weirdest Indian Street Food",
    channel: "CarryMinati",
    category: "India",
    youtubeId: "lWBj9z2xDDs",
    duration: "Roast",
    views: "Popular India",
    date: "YouTube",
    subLabel: "Top Indian creator",
    description:
      "CarryMinati video card added for a more realistic Indian creator experience.",
  },
  {
    id: "technical-guruji-best-worst",
    title: "My Best & Worst Tech Purchase",
    channel: "Technical Guruji",
    category: "Tech",
    youtubeId: "436m6UJ7iSI",
    duration: "Tech",
    views: "Popular tech",
    date: "YouTube",
    subLabel: "Top Hindi tech creator",
    description:
      "Technical Guruji tech video using the official YouTube iframe embed inside GlassTube.",
  },
  {
    id: "mkbhd-glass-is-glass",
    title: "Glass is Glass",
    channel: "Marques Brownlee",
    category: "Tech",
    youtubeId: "7YrdI7h2XoY",
    duration: "Tech",
    views: "Popular tech",
    date: "YouTube",
    subLabel: "Top tech reviewer",
    description:
      "MKBHD-style tech content displayed with the new premium GlassTube interface.",
  },
  {
    id: "dude-perfect-trick-shots",
    title: "Unpredictable Trick Shots",
    channel: "Dude Perfect",
    category: "Sports",
    youtubeId: "aCz-1tcdjN8",
    duration: "Trick shots",
    views: "Popular",
    date: "YouTube",
    subLabel: "Top sports entertainment",
    description:
      "Dude Perfect trick-shot video shown with glass cards and a clean watch page.",
  },
  {
    id: "pewdiepie-rewind",
    title: "YouTube Rewind 2018, but it's actually good",
    channel: "PewDiePie",
    category: "Entertainment",
    youtubeId: "By_Cn5ixYLg",
    duration: "Creator",
    views: "Classic",
    date: "YouTube",
    subLabel: "Legendary creator",
    description:
      "PewDiePie creator content added to make the app library look realistic.",
  },
  {
    id: "tseries-bollywood",
    title: "Top Bollywood Songs",
    channel: "T-Series",
    category: "Music",
    youtubeId: "bxnYFOixIoc",
    duration: "Music",
    views: "Music library",
    date: "YouTube",
    subLabel: "Top music channel",
    description:
      "T-Series music content added as a major high-subscriber channel example.",
  },
  {
    id: "ishowspeed-world-cup",
    title: "World Cup",
    channel: "IShowSpeed",
    category: "Music",
    youtubeId: "8n5dJwWXrbo",
    duration: "Music",
    views: "Popular",
    date: "YouTube",
    subLabel: "Major creator",
    description:
      "IShowSpeed video shown through official YouTube embedding in the new interface.",
  },
  {
    id: "bb-ki-vines-dhindora",
    title: "Dhindora EP 01",
    channel: "BB Ki Vines",
    category: "India",
    youtubeId: "Y_2y4y0kQig",
    duration: "Comedy",
    views: "Popular India",
    date: "YouTube",
    subLabel: "Top Indian creator",
    description:
      "BB Ki Vines content added for realistic Indian creator variety.",
  },
  {
    id: "youtube-demo",
    title: "Official YouTube Embed Demo",
    channel: "YouTube Developers",
    category: "Learning",
    youtubeId: "M7lc1UVf-VE",
    duration: "Embed",
    views: "Official",
    date: "Demo",
    subLabel: "Official embed example",
    description:
      "Official YouTube iframe API demo. GlassTube uses embeds and does not bypass ads.",
  },
  {
    id: "card-1",
    title: "Paste Your Own Video Link",
    channel: "GlassTube",
    category: "Your Videos",
    youtubeId: "",
    duration: "Add URL",
    views: "Local",
    date: "Now",
    subLabel: "Add any YouTube URL",
    description:
      "Paste any YouTube URL in the Add panel to create a beautiful card and watch page.",
  },
];

const categories = ["All", "Top Creators", "India", "Tech", "Music", "Entertainment", "Sports", "Learning", "Your Videos", "Saved", "History"];

function storageGet(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function getYouTubeId(input) {
  const text = input.trim();

  if (/^[a-zA-Z0-9_-]{11}$/.test(text)) return text;

  const patterns = [
    /youtube\.com\/watch\?[^ ]*v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return match[1];
  }

  try {
    const url = new URL(text);
    return url.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

function youtubeThumb(id) {
  return id ? `https://i.ytimg.com/vi/${id}/hq720.jpg` : "";
}

function youtubeEmbed(id) {
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;
}

function createGradientThumb(title) {
  const safe = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#a7f3d0"/>
        <stop offset=".45" stop-color="#bfdbfe"/>
        <stop offset="1" stop-color="#fbcfe8"/>
      </linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="60"/></filter>
    </defs>
    <rect width="1280" height="720" rx="56" fill="url(#g)"/>
    <circle cx="1040" cy="120" r="260" fill="#fff" opacity=".28" filter="url(#blur)"/>
    <circle cx="150" cy="610" r="260" fill="#fff" opacity=".22" filter="url(#blur)"/>
    <rect x="90" y="82" width="1100" height="556" rx="56" fill="rgba(255,255,255,.28)" stroke="rgba(255,255,255,.55)"/>
    <path d="M548 255c0-21 23-34 41-23l174 104c18 11 18 37 0 48L589 488c-18 11-41-2-41-23V255z" fill="#0f172a" opacity=".78"/>
    <text x="100" y="590" fill="#0f172a" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="62" font-weight="900" letter-spacing="-2">${safe}</text>
    <text x="104" y="642" fill="#0f172a" opacity=".58" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="28" font-weight="700">GlassTube Interface</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function thumbFor(video) {
  return video.youtubeId ? youtubeThumb(video.youtubeId) : createGradientThumb(video.title);
}

function Icon({ name }) {
  const paths = {
    home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3V10.5z",
    play: "M8 5v14l11-7L8 5z",
    plus: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z",
    search: "M10.5 18a7.5 7.5 0 1 1 5.94-2.93l4.25 4.24-1.42 1.42-4.24-4.25A7.47 7.47 0 0 1 10.5 18zm0-2a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z",
    save: "M6 3h12a1 1 0 0 1 1 1v18l-7-4-7 4V4a1 1 0 0 1 1-1z",
    clock: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 11h5v-2h-4V6h-2v7z",
    sun: "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM1 11h3v2H1v-2zm19 0h3v2h-3v-2z",
    moon: "M21 14.5A8.5 8.5 0 0 1 9.5 3a9 9 0 1 0 11.5 11.5z",
    heart: "M12 21s-8-4.7-8-11a4.8 4.8 0 0 1 8-3.6A4.8 4.8 0 0 1 20 10c0 6.3-8 11-8 11z",
    share: "M18 16.1c-.8 0-1.5.3-2 .8l-7.1-4.2a3.4 3.4 0 0 0 0-1.4L16 7.2a3 3 0 1 0-1-1.7L8 9.6a3 3 0 1 0 0 4.8l7.1 4.2a3 3 0 1 0 2.9-2.5z",
    grid: "M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z",
    user: "M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2-8 4.5V21h16v-2.5c0-2.5-3.6-4.5-8-4.5z",
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name] || paths.play} />
    </svg>
  );
}

function Sidebar({ view, setView, category, setCategory }) {
  const nav = [
    ["home", "Home", "home"],
    ["saved", "Saved", "save"],
    ["history", "History", "clock"],
    ["library", "Library", "grid"],
  ];

  return (
    <aside className="sidebar">
      <button className="brand" onClick={() => setView("home")}>
        <span className="brandLogo">
          <Icon name="play" />
        </span>
        <span>
          <b>GlassTube</b>
          <small>New interface</small>
        </span>
      </button>

      <nav>
        {nav.map(([id, label, icon]) => (
          <button key={id} className={view === id ? "active" : ""} onClick={() => setView(id)}>
            <Icon name={icon} />
            {label}
          </button>
        ))}
      </nav>

      <div className="topicBox">
        <p>Collections</p>
        {categories.map((item) => (
          <button
            key={item}
            className={category === item && view === "home" ? "activeTopic" : ""}
            onClick={() => {
              setView("home");
              setCategory(item);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="sideNote">
        <b>Ads are okay</b>
        <span>YouTube embeds may show normal YouTube ads. This app only changes the interface.</span>
      </div>
    </aside>
  );
}

function TopBar({ query, setQuery, dark, setDark, setShowAdd }) {
  return (
    <header className="topbar">
      <div className="search">
        <Icon name="search" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search your GlassTube library"
        />
      </div>
      <button className="addButton" onClick={() => setShowAdd(true)}>
        <Icon name="plus" />
        Add YouTube
      </button>
      <button className="iconButton" onClick={() => setDark(!dark)} aria-label="Toggle theme">
        <Icon name={dark ? "sun" : "moon"} />
      </button>
    </header>
  );
}

function AddPanel({ show, onClose, onAdd }) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Your Videos");
  const [error, setError] = useState("");

  if (!show) return null;

  const submit = (event) => {
    event.preventDefault();
    const youtubeId = getYouTubeId(url);

    if (!youtubeId) {
      setError("Paste a valid YouTube URL, Shorts URL, youtu.be link, embed URL, or video ID.");
      return;
    }

    onAdd({
      id: `custom-${youtubeId}-${Date.now()}`,
      title: title.trim() || "My YouTube Video",
      channel: "YouTube",
      category: category.trim() || "Your Videos",
      youtubeId,
      duration: "YouTube",
      views: "Added",
      date: "Now",
      description:
        "Custom YouTube video added to GlassTube. Playback uses the official YouTube embed player.",
    });

    setUrl("");
    setTitle("");
    setCategory("Your Videos");
    setError("");
    onClose();
  };

  return (
    <div className="modalBackdrop" onMouseDown={onClose}>
      <form className="addPanel" onSubmit={submit} onMouseDown={(event) => event.stopPropagation()}>
        <div className="panelHeader">
          <span>Add video</span>
          <button type="button" onClick={onClose}>×</button>
        </div>

        <h2>Paste a YouTube link</h2>
        <p>GlassTube will create a card and play it with the official YouTube embed player.</p>

        <label>
          YouTube URL
          <input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." autoFocus />
        </label>

        <label>
          Title
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Optional custom title" />
        </label>

        <label>
          Category
          <input value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Your Videos" />
        </label>

        {error && <div className="error">{error}</div>}

        <button className="submitButton" type="submit">
          <Icon name="plus" />
          Add to GlassTube
        </button>
      </form>
    </div>
  );
}

function Hero({ featured, openVideo, setShowAdd }) {
  return (
    <section className="hero">
      <div className="heroCopy">
        <span className="eyebrow">New interface</span>
        <h1>Watch YouTube in a clean glass dashboard.</h1>
        <p>
          A fresh Apple-style layout with official YouTube embeds, beautiful cards, saved videos, and watch history.
        </p>
        <div className="heroActions">
          <button onClick={() => openVideo(featured)}>
            <Icon name="play" />
            Play featured
          </button>
          <button className="softAction" onClick={() => setShowAdd(true)}>
            <Icon name="plus" />
            Add link
          </button>
        </div>
      </div>

      <button className="heroCard" onClick={() => openVideo(featured)}>
        <img src={thumbFor(featured)} alt="" />
        <div className="heroOverlay">
          <span><Icon name="play" /></span>
          <b>{featured.title}</b>
          <small>{featured.channel} • {featured.subLabel || featured.category}</small>
        </div>
      </button>
    </section>
  );
}

function CategoryRail({ category, setCategory }) {
  return (
    <div className="categoryRail">
      {categories.map((item) => (
        <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function VideoCard({ video, openVideo, toggleSave, saved }) {
  return (
    <article className="videoCard">
      <button className="thumb" onClick={() => openVideo(video)}>
        <img src={thumbFor(video)} alt="" loading="lazy" />
        <span className="duration">{video.duration}</span>
        <span className="playCircle"><Icon name="play" /></span>
      </button>

      <div className="videoMeta">
        <button className="avatar" onClick={() => openVideo(video)}>
          {video.channel.slice(0, 2).toUpperCase()}
        </button>

        <div className="videoText">
          <button onClick={() => openVideo(video)}>{video.title}</button>
          <span>{video.channel}</span>
          <small>{video.subLabel ? `${video.subLabel} • ${video.views}` : `${video.views} • ${video.date}`}</small>
        </div>

        <button className={saved ? "save saved" : "save"} onClick={() => toggleSave(video)}>
          <Icon name="save" />
        </button>
      </div>
    </article>
  );
}

function VideoGrid({ title, subtitle, videos, openVideo, toggleSave, savedIds }) {
  return (
    <section className="section">
      <div className="sectionHead">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      {videos.length === 0 ? (
        <div className="empty">
          <Icon name="search" />
          <h3>No videos found</h3>
          <p>Add a YouTube link or change your search.</p>
        </div>
      ) : (
        <div className="videoGrid">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              openVideo={openVideo}
              toggleSave={toggleSave}
              saved={savedIds.includes(video.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function Player({ video }) {
  if (!video.youtubeId) {
    return (
      <div className="placeholderPlayer">
        <Icon name="plus" />
        <h3>Add a YouTube URL</h3>
        <p>This card is a placeholder. Use the Add YouTube button to add real videos.</p>
      </div>
    );
  }

  return (
    <iframe
      title={video.title}
      src={youtubeEmbed(video.youtubeId)}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

function WatchPage({ video, suggestions, openVideo, toggleSave, savedIds, liked, toggleLike }) {
  return (
    <section className="watchLayout">
      <div>
        <div className="player">
          <Player video={video} />
        </div>

        <div className="watchCard">
          <div className="watchTitle">
            <span>{video.category}</span>
            <h1>{video.title}</h1>
            <p>{video.views} • {video.date}</p>
          </div>

          <div className="watchActions">
            <button className={liked ? "active" : ""} onClick={toggleLike}>
              <Icon name="heart" />
              Like
            </button>
            <button className={savedIds.includes(video.id) ? "active" : ""} onClick={() => toggleSave(video)}>
              <Icon name="save" />
              Save
            </button>
            <button onClick={() => navigator.clipboard?.writeText(video.youtubeId ? `https://youtu.be/${video.youtubeId}` : video.title)}>
              <Icon name="share" />
              Share
            </button>
          </div>

          <div className="creator">
            <span className="avatar large">{video.channel.slice(0, 2).toUpperCase()}</span>
            <div>
              <b>{video.channel}</b>
              <small>{video.subLabel || (video.youtubeId ? "Official YouTube embed" : "GlassTube placeholder")}</small>
            </div>
            {video.youtubeId && (
              <a href={`https://youtu.be/${video.youtubeId}`} target="_blank" rel="noreferrer">
                Open on YouTube
              </a>
            )}
          </div>

          <div className="description">{video.description}</div>
        </div>
      </div>

      <aside className="upNext">
        <h3>Up next</h3>
        {suggestions.map((item) => (
          <button key={item.id} onClick={() => openVideo(item)}>
            <img src={thumbFor(item)} alt="" />
            <span>
              <b>{item.title}</b>
              <small>{item.channel} • {item.subLabel || item.category}</small>
            </span>
          </button>
        ))}
      </aside>
    </section>
  );
}

function Library({ videos, openVideo, toggleSave, savedIds, setShowAdd }) {
  return (
    <>
      <div className="libraryHero">
        <div>
          <span className="eyebrow">Your library</span>
          <h1>{videos.length} videos</h1>
          <p>Add YouTube links and keep them in your local GlassTube interface.</p>
        </div>
        <button onClick={() => setShowAdd(true)}>
          <Icon name="plus" />
          Add YouTube
        </button>
      </div>

      <VideoGrid
        title="All videos"
        subtitle="Everything available in your GlassTube library."
        videos={videos}
        openVideo={openVideo}
        toggleSave={toggleSave}
        savedIds={savedIds}
      />
    </>
  );
}

function BottomNav({ view, setView, setShowAdd }) {
  return (
    <nav className="bottomNav">
      <button className={view === "home" ? "active" : ""} onClick={() => setView("home")}><Icon name="home" /> Home</button>
      <button className={view === "saved" ? "active" : ""} onClick={() => setView("saved")}><Icon name="save" /> Saved</button>
      <button onClick={() => setShowAdd(true)}><Icon name="plus" /> Add</button>
      <button className={view === "history" ? "active" : ""} onClick={() => setView("history")}><Icon name="clock" /> History</button>
    </nav>
  );
}

export default function App() {
  const [customVideos, setCustomVideos] = useState(() => storageGet("gt-custom-videos", []));
  const allVideos = useMemo(() => [...customVideos, ...starterVideos], [customVideos]);

  const [view, setView] = useState("home");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState(() => allVideos[0]);
  const [savedIds, setSavedIds] = useState(() => storageGet("gt-saved", []));
  const [historyIds, setHistoryIds] = useState(() => storageGet("gt-history", []));
  const [likedIds, setLikedIds] = useState(() => storageGet("gt-liked", []));
  const [dark, setDark] = useState(() => storageGet("gt-dark", false));
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    storageSet("gt-custom-videos", customVideos);
  }, [customVideos]);

  useEffect(() => {
    storageSet("gt-saved", savedIds);
  }, [savedIds]);

  useEffect(() => {
    storageSet("gt-history", historyIds);
  }, [historyIds]);

  useEffect(() => {
    storageSet("gt-liked", likedIds);
  }, [likedIds]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    storageSet("gt-dark", dark);
  }, [dark]);

  const filteredVideos = useMemo(() => {
    const text = query.trim().toLowerCase();

    return allVideos.filter((video) => {
      const categoryMatch =
        category === "All" ||
        video.category === category ||
        (category === "Saved" && savedIds.includes(video.id)) ||
        (category === "History" && historyIds.includes(video.id));

      const searchMatch =
        !text ||
        video.title.toLowerCase().includes(text) ||
        video.channel.toLowerCase().includes(text) ||
        video.category.toLowerCase().includes(text);

      return categoryMatch && searchMatch;
    });
  }, [allVideos, category, query, savedIds, historyIds]);

  const savedVideos = savedIds.map((id) => allVideos.find((video) => video.id === id)).filter(Boolean);
  const historyVideos = historyIds.map((id) => allVideos.find((video) => video.id === id)).filter(Boolean);

  const suggestions = allVideos.filter((video) => video.id !== activeVideo.id).slice(0, 7);

  const openVideo = (video) => {
    setActiveVideo(video);
    setView("watch");
    setHistoryIds((current) => [video.id, ...current.filter((id) => id !== video.id)].slice(0, 50));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addVideo = (video) => {
    setCustomVideos((current) => [video, ...current]);
    setActiveVideo(video);
    setView("watch");
  };

  const toggleSave = (video) => {
    setSavedIds((current) =>
      current.includes(video.id)
        ? current.filter((id) => id !== video.id)
        : [video.id, ...current]
    );
  };

  const toggleLike = () => {
    setLikedIds((current) =>
      current.includes(activeVideo.id)
        ? current.filter((id) => id !== activeVideo.id)
        : [activeVideo.id, ...current]
    );
  };

  let page;

  if (view === "watch") {
    page = (
      <WatchPage
        video={activeVideo}
        suggestions={suggestions}
        openVideo={openVideo}
        toggleSave={toggleSave}
        savedIds={savedIds}
        liked={likedIds.includes(activeVideo.id)}
        toggleLike={toggleLike}
      />
    );
  } else if (view === "saved") {
    page = (
      <VideoGrid
        title="Saved videos"
        subtitle="Your saved YouTube embeds in a clean interface."
        videos={savedVideos}
        openVideo={openVideo}
        toggleSave={toggleSave}
        savedIds={savedIds}
      />
    );
  } else if (view === "history") {
    page = (
      <VideoGrid
        title="Watch history"
        subtitle="Recently opened videos stored on this browser."
        videos={historyVideos}
        openVideo={openVideo}
        toggleSave={toggleSave}
        savedIds={savedIds}
      />
    );
  } else if (view === "library") {
    page = (
      <Library
        videos={allVideos}
        openVideo={openVideo}
        toggleSave={toggleSave}
        savedIds={savedIds}
        setShowAdd={setShowAdd}
      />
    );
  } else {
    page = (
      <>
        <Hero featured={allVideos[0]} openVideo={openVideo} setShowAdd={setShowAdd} />
        <CategoryRail category={category} setCategory={setCategory} />
        <VideoGrid
          title={query ? "Search results" : "Featured videos"}
          subtitle={query ? `Showing videos matching “${query}”.` : "A fresh Apple-style interface with realistic creator channels and official YouTube embedded videos."}
          videos={filteredVideos}
          openVideo={openVideo}
          toggleSave={toggleSave}
          savedIds={savedIds}
        />
      </>
    );
  }

  return (
    <main className="app">
      <div className="ambient one" />
      <div className="ambient two" />
      <div className="ambient three" />

      <Sidebar
        view={view}
        setView={setView}
        category={category}
        setCategory={setCategory}
      />

      <section className="main">
        <TopBar
          query={query}
          setQuery={setQuery}
          dark={dark}
          setDark={setDark}
          setShowAdd={setShowAdd}
        />
        {page}
      </section>

      <BottomNav view={view} setView={setView} setShowAdd={setShowAdd} />

      <AddPanel show={showAdd} onClose={() => setShowAdd(false)} onAdd={addVideo} />
    </main>
  );
}
