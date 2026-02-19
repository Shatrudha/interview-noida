"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useState } from "react";
import { getTheme } from "@/theme/theme";
import { Toaster } from "react-hot-toast";


export default function RootLayout({ children }) {
  const [mode, setMode] = useState("light");

  return (
    <html>
      <body>
        <SessionProvider>
          <ThemeProvider theme={getTheme(mode)}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </SessionProvider>
        <Toaster />

      </body>
    </html>
  );
}
