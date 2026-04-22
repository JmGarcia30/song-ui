// src/components/RelatedVideos.jsx
import { Avatar, Box, Typography } from "@mui/material";
import { FALLBACK_THUMB, LOCAL_FALLBACKS, extractYouTubeId, getArtist, getInitials, getThumb, getTitle, getVideoUrl } from "../utils/helpers.js";

export default function RelatedVideos({ videos, onSelect }) {
  return (
    <Box sx={{ flex: "1 1 30%", minWidth: 320, maxWidth: 450 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {videos.map((song, idx) => (
          <Box
            key={song.id || idx}
            onClick={() => onSelect(song)}
            sx={{
              cursor: "pointer",
              "&:hover .rel-thumb": { transform: "scale(1.05)" },
            }}
          >
            <Box sx={{ borderRadius: "12px", overflow: "hidden", aspectRatio: "16/9", mb: 1.5 }}>
              <Box
                component="img"
                className="rel-thumb"
                src={getThumb(song, idx + 1)}
                alt={getTitle(song, idx)}
                onError={(e) => {
                  const current = e.currentTarget.src;
                  if (current.includes("maxresdefault.jpg")) {
                    const id = extractYouTubeId(getVideoUrl(song));
                    if (id) {
                      e.currentTarget.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
                      return;
                    }
                  }
                  e.currentTarget.src = LOCAL_FALLBACKS[(idx + 1) % LOCAL_FALLBACKS.length] || FALLBACK_THUMB;
                }}
                sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
              />
            </Box>
            <Typography sx={{ fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.3, mb: 0.5 }}>
              {getTitle(song, idx)}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar sx={{ width: 18, height: 18, fontSize: 8, bgcolor: "background.paper", color: "text.primary" }}>
                {getInitials(getArtist(song))}
              </Avatar>
              <Typography sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
                {getArtist(song)} <Box component="span" sx={{ fontSize: "0.7rem" }}>✓</Box>
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}