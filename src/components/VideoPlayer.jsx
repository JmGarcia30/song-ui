// src/components/VideoPlayer.jsx
import { Avatar, Box, Button, Divider, Typography } from "@mui/material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { getArtist, getInitials, getTitle, getVideoUrl, isYouTubeUrl, toYouTubeEmbed } from "../utils/helpers.js";

export default function VideoPlayer({ song }) {
  return (
    <Box sx={{ flex: "1 1 70%", minWidth: 0, maxWidth: 1000 }}>
      <Box
        sx={{
          width: "100%",
          aspectRatio: "16/9",
          bgcolor: "#000",
          borderRadius: "16px",
          overflow: "hidden",
          mb: 2.5,
          boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        {getVideoUrl(song) ? (
          isYouTubeUrl(getVideoUrl(song)) ? (
            <iframe
              src={toYouTubeEmbed(getVideoUrl(song))}
              title={song.title || "YouTube player"}
              className="w-full h-full"
              style={{ width: "100%", height: "100%", border: "none" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video src={getVideoUrl(song)} controls autoPlay style={{ width: "100%", height: "100%" }} />
          )
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#6a6d7a" }}>
            No playable URL found
          </Box>
        )}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            {getTitle(song, 0)}
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
            {song.album && song.genre ? `${song.album} • ${song.genre}` : song.album || song.genre || "Added to your library"}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Button startIcon={<BookmarkBorderIcon />} sx={{ color: "text.secondary" }}>
            Save
          </Button>
          <Button startIcon={<FavoriteBorderIcon />} sx={{ color: "primary.main" }}>
            6.8k
          </Button>
        </Box>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <Avatar sx={{ width: 48, height: 48, bgcolor: "background.paper", color: "text.primary" }}>
          {getInitials(getArtist(song))}
        </Avatar>
        <Box sx={{ flexGrow: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Box>
              <Typography sx={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 0.5 }}>
                {getArtist(song)}
                <Box component="span" sx={{ fontSize: "0.75rem", color: "text.secondary" }}>
                  ✓
                </Box>
              </Typography>
            </Box>
            <Button
              variant="outlined"
              sx={{
                color: "text.primary",
                borderColor: "divider",
                borderRadius: "8px",
                px: 3,
                fontWeight: 600,
                "&:hover": { borderColor: "text.primary" },
              }}
            >
              Subscribe
            </Button>
          </Box>

          <Typography sx={{ color: "text.secondary", fontSize: "0.9rem", lineHeight: 1.6 }}>
            A beautiful listening experience added to your library. Sit back, relax, and enjoy the music.
            <Box component="span" sx={{ display: "block", mt: 1, cursor: "pointer", fontWeight: 600 }}>
              SHOW MORE
            </Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}