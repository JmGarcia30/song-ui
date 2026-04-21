const API_BASE = import.meta.env.VITE_API_BASE || "";
const API_URL = import.meta.env.VITE_API_URL || "";

const FALLBACK_THUMB =
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop";

const LIGAYA_THUMB =
  "https://thepopblogph.com/wp-content/uploads/2025/11/tpb-cover-5.png";

const SHAKE_YER_HEAD_THUMB =
  "https://i.ytimg.com/vi/BPoY0yxZGFA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCyiZF6kd8YZioIwjZ08K8VwtmqzQ";

const LOCAL_FALLBACKS = [
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1200&auto=format&fit=crop",
];

const THUMB_FIELDS = ["thumbnailUrl", "thumbnail", "thumb", "imageUrl", "image", "coverUrl", "cover", "poster"];

function normalizeSongs(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.songs)) return payload.songs;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function getVideoUrl(song) {
  return (
    song?.url ||
    song?.videoUrl ||
    song?.video_url ||
    song?.link ||
    song?.youtubeUrl ||
    song?.youtube_url ||
    song?.video ||
    ""
  );
}

function getTitle(song, idx) {
  return song?.title || song?.name || song?.songName || `Song ${idx + 1}`;
}

function getArtist(song) {
  return song?.artist || song?.singer || song?.author || "Unknown Artist";
}

function getGenre(song) {
  return song?.genre || song?.category || "Music";
}

function absolutizeUrl(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (!API_BASE) return url;
  if (url.startsWith("/")) return `${API_BASE}${url}`;
  return `${API_BASE}/${url}`;
}

function extractYouTubeId(url = "") {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.replace("/", "") || "";
    const v = u.searchParams.get("v");
    if (v) return v;
    const match = u.pathname.match(/\/embed\/([^/?]+)/);
    if (match?.[1]) return match[1];
    return "";
  } catch {
    return "";
  }
}

function getYouTubeThumbFromVideoUrl(videoUrl = "") {
  const id = extractYouTubeId(videoUrl);
  if (!id) return "";
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}

function getThumb(song, idx = 0) {
  const title = (song?.title || song?.name || song?.songName || "").trim().toLowerCase();

  if (title === "ligaya") return LIGAYA_THUMB;
  if (title === "shake yer head") return SHAKE_YER_HEAD_THUMB;

  for (const field of THUMB_FIELDS) {
    if (song?.[field]) return absolutizeUrl(song[field]);
  }

  const ytThumb = getYouTubeThumbFromVideoUrl(getVideoUrl(song));
  if (ytThumb) return ytThumb;

  return LOCAL_FALLBACKS[idx % LOCAL_FALLBACKS.length] || FALLBACK_THUMB;
}

function getInitials(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function isYouTubeUrl(url = "") {
  return /(?:youtube\.com|youtu\.be)/i.test(url);
}

function toYouTubeEmbed(url = "") {
  const id = extractYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : "";
}

export {
  API_BASE,
  API_URL,
  FALLBACK_THUMB,
  LIGAYA_THUMB,
  SHAKE_YER_HEAD_THUMB,
  LOCAL_FALLBACKS,
  THUMB_FIELDS,
  normalizeSongs,
  getVideoUrl,
  getTitle,
  getArtist,
  getGenre,
  absolutizeUrl,
  extractYouTubeId,
  getYouTubeThumbFromVideoUrl,
  getThumb,
  getInitials,
  isYouTubeUrl,
  toYouTubeEmbed,
};