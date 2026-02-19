"use client";

import { signIn } from "next-auth/react";
import { Container, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });

  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Admin Login</Typography>

      <TextField
        label="Username"
        fullWidth
        margin="normal"
        onChange={(e) => setData({ ...data, username: e.target.value })}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <Button
        fullWidth
        variant="contained"
        onClick={() =>
          signIn("credentials", { ...data, callbackUrl: "/dashboard" })
        }
      >
        Login
      </Button>
    </Container>
  );
}
