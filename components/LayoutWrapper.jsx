"use client";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Box } from "@mui/material";

export default function LayoutWrapper({ children }) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <Navbar />
        <Box p={3}>{children}</Box>
      </Box>
    </Box>
  );
}
