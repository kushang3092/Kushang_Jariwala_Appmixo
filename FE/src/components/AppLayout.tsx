import { Box, AppBar, Toolbar, Typography, Container } from "@mui/material";

import { RateReviewOutlined } from "@mui/icons-material";

import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <RateReviewOutlined color="primary" sx={{ mr: 1.5 }} />

          <Typography
            sx={{
              fontWeight: 700,
              color: "text.primary",
              fontSize: 18,
            }}
          >
            ReviewFlow Moderation Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth={false}
        sx={{
          py: { xs: 2.5, sm: 4 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Outlet />
      </Container>
    </Box>
  );
};

export default AppLayout;
