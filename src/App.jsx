// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Alert, Box, CircularProgress, CssBaseline, ThemeProvider, createTheme, Typography, Avatar, Fade } from "@mui/material";
import Header from "./components/Header.jsx";
import RelatedVideos from "./components/RelatedVideos.jsx";
import Sidebar from "./components/Sidebar.jsx";
import VideoPlayer from "./components/VideoPlayer.jsx";
import { API_URL, getArtist, getTitle, getThumb, normalizeSongs, getInitials } from "./utils/helpers.js";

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
  const [mode, setMode] = useState("dark");
  
  const [view, setView] = useState("home"); 
  const [fade, setFade] = useState(true);

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      ...(mode === "dark" ? {
        background: { default: "#0f0f0f", paper: "#212121" },
        text: { primary: "#f1f1f1", secondary: "#aaaaaa" },
        primary: { main: "#ff0000" },
        divider: "rgba(255,255,255,0.1)",
      } : {
        background: { default: "#ffffff", paper: "#f9f9f9" },
        text: { primary: "#0f0f0f", secondary: "#606060" },
        primary: { main: "#ff0000" },
        divider: "rgba(0,0,0,0.1)",
      })
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      button: { textTransform: "none" },
    },
  }), [mode]);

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
      setTimeout(() => {
         if (mounted) setLoading(false);
      }, 1000);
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Server responded with a ${res.status} error.`);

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

  const toggleMode = () => setMode((prev) => (prev === "dark" ? "light" : "dark"));

  const handleVideoSelect = (song) => {
    setFade(false); 
    setTimeout(() => {
      setSelected(song);
      setView("player");
      setFade(true); 
    }, 300); 
  };

  const handleGoHome = () => {
    if (view === "home") return;
    setFade(false);
    setTimeout(() => {
      setView("home");
      setSelected(null);
      setFade(true);
    }, 300);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", overflow: "hidden", bgcolor: "background.default" }}>
        <Sidebar
          newSong={newSong}
          setNewSong={setNewSong}
          onAddSong={handleAddSong}
          isSubmitting={isSubmitting}
          onHomeClick={handleGoHome}
        />

        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          
          <Header 
            query={query} 
            setQuery={setQuery} 
            mode={mode} 
            toggleMode={toggleMode} 
            onHomeClick={handleGoHome} 
            view={view} 
          />

          <Box
            sx={{
              flexGrow: 1,
              overflowY: "auto",
              display: "flex",
              p: view === "home" ? { xs: 2, sm: 3, md: 4 } : 4,
              "&::-webkit-scrollbar": { width: "8px" },
              "&::-webkit-scrollbar-thumb": { backgroundColor: theme.palette.divider, borderRadius: "10px" },
            }}
          >
            {loading && (
               <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>
                  <CircularProgress size={60} thickness={4} sx={{ color: "primary.main", mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">Loading System...</Typography>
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

            <Fade in={fade} timeout={300}>
              <Box sx={{ width: "100%", maxWidth: view === "home" ? "2200px" : "100%", margin: "0 auto" }}>
                
                {!loading && !err && songs.length > 0 && view === "home" && (
                  <Box 
                    sx={{ 
                      display: "grid", 
                      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", 
                      gap: 3 
                    }}
                  >
                    {filtered.map((song, idx) => (
                      <Box
                        key={song.id || idx}
                        onClick={() => handleVideoSelect(song)}
                        sx={{
                          cursor: "pointer",
                          display: "flex",
                          flexDirection: "column",
                          height: "100%",
                          width: "100%"
                        }}
                      >
                        <Box sx={{ 
                            width: "100%",
                            position: "relative",
                            paddingTop: "56.25%", 
                            mb: 1.5,
                            bgcolor: "background.paper",
                            borderRadius: "12px", 
                            overflow: "hidden", 
                          }}>
                          <Box
                            component="img"
                            src={getThumb(song, idx + 1)}
                            alt={getTitle(song, idx)}
                            sx={{ 
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%", 
                              height: "100%", 
                              objectFit: "cover", 
                              transition: "border-radius 0.2s ease",
                              "&:hover": { borderRadius: "0px" } 
                            }}
                          />
                        </Box>

                        <Box sx={{ display: "flex", gap: 1.5, pr: 2 }}>
                            <Avatar sx={{ width: 36, height: 36, fontSize: 14, bgcolor: "background.paper", color: "text.primary" }}>
                              {getInitials(getArtist(song))}
                            </Avatar>
                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                              <Typography sx={{ 
                                  fontWeight: 600, 
                                  fontSize: "1rem", 
                                  lineHeight: 1.3, 
                                  mb: 0.5, 
                                  display: '-webkit-box', 
                                  overflow: 'hidden', 
                                  WebkitBoxOrient: 'vertical', 
                                  WebkitLineClamp: 2 
                                }}>
                                {getTitle(song, idx)}
                              </Typography>
                              <Typography sx={{ color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.2 }}>
                                {getArtist(song)}
                              </Typography>
                            </Box>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}

                {!loading && !err && view === "player" && selected && (
                  <Box sx={{ display: 'flex', gap: 4, width: '100%', flexDirection: { xs: 'column', lg: 'row' }, mt: 2 }}>
                    <VideoPlayer song={selected} />
                    <RelatedVideos videos={filtered.filter((s) => s !== selected)} onSelect={handleVideoSelect} />
                  </Box>
                )}

              </Box>
            </Fade>

          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}