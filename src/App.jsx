import React, { useEffect, useMemo, useState } from "react";
import { Alert, Box, CircularProgress, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Header from "./components/Header.jsx";
import RelatedVideos from "./components/RelatedVideos.jsx";
import Sidebar from "./components/Sidebar.jsx";
import VideoPlayer from "./components/VideoPlayer.jsx";
import { API_URL, getArtist, getTitle, normalizeSongs } from "./utils/helpers.js";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1c1e26",
      paper: "#242731",
    },
    text: {
      primary: "#ffffff",
      secondary: "#a0a3b1",
    },
    primary: {
      main: "#ff3b5c",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: "none",
    },
  },
});

const emptySongForm = {
  title: "",
  artist: "",
  videoUrl: "",
  thumbnailUrl: "",
  genre: "",
  album: "",
};

export default function App() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [newSong, setNewSong] = useState(emptySongForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadSongs() {
      try {
        setLoading(true);
        setErr("");
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`API failed: ${res.status}`);
        const json = await res.json();
        const list = normalizeSongs(json);
        if (mounted) setSongs(list);
      } catch (e) {
        if (mounted) setErr(e.message || "Failed to load songs");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    if (API_URL) {
      loadSongs();
    } else {
      setLoading(false);
    }

    return () => {
      mounted = false;
    };
  }, []);

  const handleAddSong = async () => {
    if (!newSong.title.trim() || !newSong.videoUrl.trim()) {
      alert("Please provide at least a Title and a Video URL.");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      title: newSong.title,
      artist: newSong.artist || "Unknown Artist",
      url: newSong.videoUrl,
      thumbnailUrl: newSong.thumbnailUrl || null,
      genre: newSong.genre || null,
      album: newSong.album || null,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server responded with a ${res.status} error.`);
      }

      const savedResponse = await res.json();
      const savedSong = savedResponse.data || savedResponse;

      setSongs((prev) => [savedSong, ...prev]);
      setNewSong(emptySongForm);
    } catch (error) {
      console.error("Failed to save to backend:", error);
      alert("Could not save song to the database: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter((s, i) => {
      const title = getTitle(s, i).toLowerCase();
      const artist = getArtist(s).toLowerCase();
      return title.includes(q) || artist.includes(q);
    });
  }, [songs, query]);

  const currentVideo = selected || (songs.length > 0 ? songs[0] : null);
  const relatedVideos = filtered.filter((s) => s !== currentVideo);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", overflow: "hidden", bgcolor: "background.default" }}>
        <Sidebar
          newSong={newSong}
          setNewSong={setNewSong}
          onAddSong={handleAddSong}
          isSubmitting={isSubmitting}
        />

        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Header query={query} setQuery={setQuery} />

          <Box
            sx={{
              flexGrow: 1,
              overflowY: "auto",
              display: "flex",
              p: 4,
              gap: 4,
              "&::-webkit-scrollbar": { width: "8px" },
              "&::-webkit-scrollbar-thumb": { backgroundColor: "#3a3d46", borderRadius: "10px" },
            }}
          >
            {loading && (
              <Box sx={{ display: "flex", justifyContent: "center", width: "100%", pt: 10 }}>
                <CircularProgress sx={{ color: "#ff3b5c" }} />
              </Box>
            )}

            {err && (
              <Box sx={{ width: "100%" }}>
                <Alert severity="error">{err}</Alert>
              </Box>
            )}

            {!loading && !err && songs.length === 0 && (
              <Box sx={{ width: "100%", display: "flex", justifyContent: "center", pt: 10, color: "text.secondary" }}>
                <div>No songs found. Use the sidebar to add a new song!</div>
              </Box>
            )}

            {!loading && !err && currentVideo && (
              <>
                <VideoPlayer song={currentVideo} />
                <RelatedVideos videos={relatedVideos} onSelect={setSelected} />
              </>
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}