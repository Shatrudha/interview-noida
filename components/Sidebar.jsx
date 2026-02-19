"use client";

import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  return (
    <Drawer variant="permanent">
      <List>
        <ListItem button onClick={() => router.push("/dashboard")}>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem button onClick={() => router.push("/users")}>
          <ListItemText primary="Users" />
        </ListItem>

        <ListItem button onClick={() => router.push("/products")}>
          <ListItemText primary="Products" />
        </ListItem>
      </List>
    </Drawer>
  );
}
