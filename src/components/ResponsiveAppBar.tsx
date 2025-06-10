import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";

const menuItems = [
  { label: "Home", icon: <HomeIcon /> },
  { label: "Projetos", icon: <BusinessCenterIcon /> },
  { label: "Contato", icon: <AlternateEmailIcon /> },
];

const ResponsiveAppBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <AppBar
        position="fixed"
        color="primary"
        elevation={3}
        sx={{ backgroundColor: " #283e51" }}
      >
        <Toolbar
          sx={{
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            width: "100%",
            pt: 1,
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontFamily: "Roboto, sans-serif",
              }}
            >
              Lucas Souza
            </Typography>

            {isMobile && (
              <IconButton color="inherit" onClick={handleDrawerToggle} >
                <MenuIcon sx={{ backgroundColor: " #283e51" }} />
              </IconButton>
            )}
          </Box>

          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                flexDirection: { sm: "row" },
              }}
            >
              {menuItems.map(({ label, icon }, index) => (
                <Button
                  key={index}
                  color="inherit"
                  startIcon={icon}
                  sx={{
                    px: 2,
                    "&:hover": {
                      backgroundColor: "rgba(253, 253, 253, 0.1)",
                    },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerToggle}>
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={handleDrawerToggle}
          onKeyDown={handleDrawerToggle}
            
        >
          <List >
            {menuItems.map(({ label, icon }, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton>
                  <ListItemIcon>{icon}</ListItemIcon>
                  <ListItemText primary={label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default ResponsiveAppBar;
