import { Avatar, Box, IconButton, InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VideoCallOutlinedIcon from '@mui/icons-material/VideoCallOutlined';
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export default function Header({ query, setQuery, onHomeClick, view, mode, toggleMode }) {
  return (
    <Box
      sx={{
        minHeight: 80, // Taller header so nothing is squished against the top
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 4, 
        bgcolor: "background.default",
        borderBottom: "1px solid", // Helps separate the header from the content
        borderColor: "divider",
        flexShrink: 0
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '60px' }}>
         {view === "player" && (
           <IconButton onClick={onHomeClick} sx={{ color: "text.primary" }}>
              <ArrowBackIcon />
           </IconButton>
         )}
      </Box>

      <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
          <TextField
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            variant="outlined"
            size="small" // Keeps the bar itself a clean, manageable size
            sx={{
              width: "100%",
              maxWidth: 600,
              "& .MuiOutlinedInput-root": {
                bgcolor: mode === "dark" ? "#121212" : "#f1f1f1",
                borderRadius: "40px",
                color: mode === "dark" ? "#fff" : "#000",
                px: 1,
                "& fieldset": { borderColor: mode === "dark" ? "#303030" : "#ccc" },
                "&:hover fieldset": { borderColor: mode === "dark" ? "#303030" : "#bbb" },
                "&.Mui-focused fieldset": { borderColor: "#1c62b9" },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "text.secondary", ml: 1 }} />
                </InputAdornment>
              ),
            }}
          />
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton onClick={toggleMode} sx={{ color: "text.primary" }}>
           {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        
        <IconButton sx={{ color: "text.primary" }}>
          <VideoCallOutlinedIcon />
        </IconButton>
        <IconButton sx={{ color: "text.primary", position: "relative" }}>
          <NotificationsNoneOutlinedIcon />
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 8,
              height: 8,
              bgcolor: "#cc0000",
              borderRadius: "50%",
            }}
          />
        </IconButton>
        <Avatar sx={{ width: 32, height: 32, bgcolor: "#ff3b5c", ml: 1, fontSize: 14 }}>US</Avatar>
      </Box>
    </Box>
  );
}