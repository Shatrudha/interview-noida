"use client";

import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { signOut } from "next-auth/react";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>Admin Dashboard</Typography>
        <Button color="inherit" onClick={() => signOut()}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
