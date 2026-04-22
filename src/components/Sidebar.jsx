// src/components/Sidebar.jsx
import { Box, Divider, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import LibraryMusicOutlinedIcon from "@mui/icons-material/LibraryMusicOutlined";
import AddSongForm from "./AddSongForm.jsx";

export default function Sidebar({ newSong, setNewSong, onAddSong, isSubmitting, onHomeClick }) {
  return (
    <Box
      sx={{
        width: 240, // Slightly narrower, closer to YouTube
        flexShrink: 0,
        bgcolor: "background.default",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        "&::-webkit-scrollbar": { width: "8px" },
        "&::-webkit-scrollbar-thumb": { backgroundColor: "#717171", borderRadius: "4px" },
        "&:hover::-webkit-scrollbar-thumb": { backgroundColor: "#a0a0a0" }
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 2, pl: 3, gap: 2 }}>
        <MenuIcon sx={{ color: "text.primary", cursor: "pointer" }} />
        {/* Clickable Logo Area */}
        <Box 
          sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}
          onClick={onHomeClick}
        >
          <PlayCircleFilledIcon sx={{ color: "#ff0000", fontSize: 30 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: "-1px", fontSize: "20px" }}>
            SongTube
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: 2, py: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, color: "text.primary", mb: 1, px: 1 }}>
          <LibraryMusicOutlinedIcon />
          <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
            Library
          </Typography>
        </Box>

        <Box sx={{ bgcolor: "background.paper", p: 2, borderRadius: 2 }}>
             <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.5, color: "text.secondary", mb: 2 }}>
                ADD NEW VIDEO
              </Typography>
            <AddSongForm
              newSong={newSong}
              setNewSong={setNewSong}
              onAddSong={onAddSong}
              isSubmitting={isSubmitting}
            />
        </Box>
      </Box>
    </Box>
  );
}