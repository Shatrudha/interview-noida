"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import LayoutWrapper from "@/components/LayoutWrapper";
import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <LayoutWrapper>
        <Grid container spacing={3}>
          {["Users", "Products", "Revenue"].map((item) => (
            <Grid item xs={12} md={4} key={item}>
              <Card>
                <CardContent>
                  <Typography variant="h5">{item}</Typography>
                  <Typography variant="h4">100</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
