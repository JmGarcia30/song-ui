import { Avatar, Box, IconButton, InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import AppsIcon from "@mui/icons-material/Apps";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

export default function Header({ query, setQuery }) {
  return (
    <Box
      sx={{
        height: 72,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 4,
        borderBottom: "1px solid rgba(255,255,255,0.02)",
      }}
    >
      <TextField
        placeholder="Type to search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        variant="outlined"
        size="small"
        sx={{
          width: 480,
          "& .MuiOutlinedInput-root": {
            bgcolor: "#1a1d24",
            borderRadius: "12px",
            color: "#fff",
            "& fieldset": { border: "none" },
          },
          "& input::placeholder": { color: "#6a6d7a", opacity: 1 },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#6a6d7a" }} />
            </InputAdornment>
          ),
        }}
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton sx={{ color: "text.secondary" }}>
          <AddBoxOutlinedIcon />
        </IconButton>
        <IconButton sx={{ color: "text.secondary" }}>
          <AppsIcon />
        </IconButton>
        <IconButton sx={{ color: "text.secondary", position: "relative" }}>
          <NotificationsNoneOutlinedIcon />
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 8,
              height: 8,
              bgcolor: "#ff0000",
              borderRadius: "50%",
            }}
          />
        </IconButton>
        <Avatar sx={{ width: 32, height: 32, bgcolor: "#ff3b5c", ml: 1, fontSize: 14 }}>US</Avatar>
      </Box>
    </Box>
  );
}