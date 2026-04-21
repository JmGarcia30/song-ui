import { Button, CircularProgress, TextField } from "@mui/material";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#12141a",
    borderRadius: "8px",
    color: "#fff",
    "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
    "&:hover fieldset": { borderColor: "rgba(255,255,255,0.2)" },
    "&.Mui-focused fieldset": { borderColor: "#ff3b5c" },
  },
  "& input::placeholder": { color: "#6a6d7a", opacity: 1, fontSize: "0.85rem" },
};

export default function AddSongForm({ newSong, setNewSong, onAddSong, isSubmitting }) {
  return (
    <>
      <TextField
        placeholder="Song Title *"
        size="small"
        value={newSong.title}
        onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />
      <TextField
        placeholder="Artist Name"
        size="small"
        value={newSong.artist}
        onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />
      <TextField
        placeholder="Album Name"
        size="small"
        value={newSong.album}
        onChange={(e) => setNewSong({ ...newSong, album: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />
      <TextField
        placeholder="Genre"
        size="small"
        value={newSong.genre}
        onChange={(e) => setNewSong({ ...newSong, genre: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />
      <TextField
        placeholder="Video or YouTube URL *"
        size="small"
        value={newSong.videoUrl}
        onChange={(e) => setNewSong({ ...newSong, videoUrl: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />
      <TextField
        placeholder="Custom Thumbnail URL"
        size="small"
        value={newSong.thumbnailUrl}
        onChange={(e) => setNewSong({ ...newSong, thumbnailUrl: e.target.value })}
        sx={textFieldStyles}
        disabled={isSubmitting}
      />

      <Button
        variant="contained"
        onClick={onAddSong}
        disabled={isSubmitting}
        fullWidth
        startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <AddBoxOutlinedIcon />}
        sx={{
          mt: 1,
          bgcolor: "#ff3b5c",
          fontWeight: 600,
          borderRadius: "8px",
          "&:hover": { bgcolor: "#ff2248" },
          "&.Mui-disabled": { bgcolor: "#ff3b5c", opacity: 0.7, color: "#fff" },
        }}
      >
        {isSubmitting ? "Saving..." : "Add Song"}
      </Button>
    </>
  );
}