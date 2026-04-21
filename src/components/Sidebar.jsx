import { Box, Divider, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import LibraryMusicOutlinedIcon from "@mui/icons-material/LibraryMusicOutlined";
import AddSongForm from "./AddSongForm.jsx";

export default function Sidebar({ newSong, setNewSong, onAddSong, isSubmitting }) {
  return (
    <Box
      sx={{
        width: 260,
        flexShrink: 0,
        bgcolor: "#1a1d24",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid rgba(255,255,255,0.05)",
        overflowY: "auto",
        "&::-webkit-scrollbar": { width: "6px" },
        "&::-webkit-scrollbar-thumb": { backgroundColor: "#3a3d46", borderRadius: "10px" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 3, gap: 2 }}>
        <MenuIcon sx={{ color: "text.secondary", cursor: "pointer" }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <PlayCircleFilledIcon sx={{ color: "#ff0000", fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: "-0.5px" }}>
            SongTube
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: 3, py: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary", mb: 1 }}>
          <LibraryMusicOutlinedIcon fontSize="small" />
          <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>
            ADD TO LIBRARY
          </Typography>
        </Box>

        <AddSongForm
          newSong={newSong}
          setNewSong={setNewSong}
          onAddSong={onAddSong}
          isSubmitting={isSubmitting}
        />
      </Box>

      <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.05)" }} />
    </Box>
  );
}