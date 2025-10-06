"use client";

import * as React from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  ThemeProvider,
  createTheme,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import Image from "next/image";
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";

// Theme (keeps your branding; responsive spacing handled via sx)
const theme = createTheme({
  palette: {
    primary: { main: "#3b66ab" },
    secondary: { main: "#a64b32" },
    background: { default: "#fcf9f3", paper: "#eeeeef" },
  },
  typography: {
    h3: { fontWeight: 500 },
    h4: { fontWeight: 500 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500 },
  },
  spacing: 4,
});

export default function Page() {
  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 6 },
            py: { xs: 4, md: 9 },
            bgcolor: "background.default",
          }}
        >
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={8} textAlign={{ xs: "center", md: "left" }}>
              <Typography variant="h3">Introduction to</Typography>
              <Typography variant="h3">LinkedIn Ads</Typography>
            </Grid>

            <Grid
              item
              xs={12}
              md={4}
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "flex-end" },
                mt: { xs: 2, md: 0 },
              }}
            >
              {/* responsive image: limit maxWidth but allow fluid scaling */}
              <Box sx={{ width: { xs: "100%", sm: 420, md: 500 }, maxWidth: "100%" }}>
                <Image
                  src={pic1}
                  alt="LinkedIn Ads"
                  width={1000}
                  height={600}
                  style={{ width: "100%", height: "auto", objectFit: "contain" }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Blue Section */}
        <Box sx={{ bgcolor: "primary.main", p: { xs: 2, md: 3 }, textAlign: "center" }}>
          <Typography variant="h4" color="white">
            Why LinkedIn Ads?
          </Typography>
        </Box>

        {/* Gray Section: Building Blocks */}
        <Box sx={{ bgcolor: "background.paper", p: { xs: 3, md: 6 }, textAlign: "center" }}>
          <Typography variant="h5" color="primary.main" mb={2}>
            Building Blocks for Marketing Success
          </Typography>

          <Typography
            variant="h6"
            color="primary.main"
            mb={4}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            • Choose the right Objectives • Select the right Ad Formats
          </Typography>

          <Grid container direction="column" spacing={3} alignItems="center">
            <Grid item sx={{ width: { xs: "100%", sm: 560 } }}>
              <Image
                src={pic2}
                alt="Ad Objective"
                width={1000}
                height={600}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </Grid>
            <Grid item sx={{ width: { xs: "100%", sm: 560 } }}>
              <Image
                src={pic3}
                alt="Ad Format"
                width={1000}
                height={600}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Red Section */}
        <Box sx={{ bgcolor: "secondary.main", p: { xs: 2, md: 3 }, textAlign: "center" }}>
          <Typography variant="h4" color="white">
            More About LinkedIn Ads
          </Typography>
        </Box>

        {/* 3-CARD SECTION: Responsive across all breakpoints */}
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Grid container spacing={3} alignItems="stretch">
            {/* Responsive rule: xs=12 (1-col), sm=6 (2-col), md=4 (3-col) */}
            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: { xs: "auto", md: 320 },
                }}
                elevation={2}
              >
                <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ color: "#a64b32" }}>
                      01
                    </Typography>
                    <Typography variant="h5" sx={{ color: "#a64b32" }}>
                      Sponsored Content
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <List dense>
                      {[
                        "Single Image Ad",
                        "Video Ad",
                        "Carousel Ad",
                        "Document Ad",
                        "Thought Leader Ad",
                      ].map((item, idx) => (
                        <ListItem key={idx} disablePadding>
                          <ListItemText
                            primary={item}
                            primaryTypographyProps={{ sx: { color: "#a64b32", fontSize: { xs: 13, sm: 14 } } }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box mt="auto" pt={1}>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="body2" sx={{ color: "#a64b32" }}>
                      Media-rich ads that appear in targeted members’ feeds on desktop, tablet, and mobile devices.
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: { xs: "auto", md: 320 },
                }}
                elevation={2}
              >
                <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ color: "#a64b32" }}>
                      02
                    </Typography>
                    <Typography variant="h5" sx={{ color: "#a64b32" }}>
                      Sponsored Messaging
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <List dense>
                      {["Message Ad", "Conversation Ad"].map((item, idx) => (
                        <ListItem key={idx} disablePadding>
                          <ListItemText
                            primary={item}
                            primaryTypographyProps={{ sx: { color: "#a64b32", fontSize: { xs: 13, sm: 14 } } }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box mt="auto" pt={1}>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="body2" sx={{ color: "#a64b32" }}>
                      Direct messages sent to your target audience through LinkedIn Messaging.
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: { xs: "auto", md: 320 },
                }}
                elevation={2}
              >
                <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ color: "#a64b32" }}>
                      03
                    </Typography>
                    <Typography variant="h5" sx={{ color: "#a64b32" }}>
                      Dynamic Ads
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                  </Box>

                  <Box mt="auto" pt={1}>
                    <Typography variant="body2" sx={{ color: "#a64b32" }}>
                      Personalized ads at scale.
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
