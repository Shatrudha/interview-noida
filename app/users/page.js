"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/userStore";
import {
  Table, TableRow, TableCell, Button, TextField
} from "@mui/material";
import Link from "next/link";

export default function Users() {
  const { users, fetchUsers } = useUserStore();
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers(skip);
  }, [skip]);

  return (
    <>
      <TextField label="Search" onChange={(e) => setSearch(e.target.value)} />
      <Button onClick={() => fetchUsers(0, search)}>Search</Button>

      <Table>
        {users.map((u) => (
          <TableRow key={u.id}>
            <TableCell>
              <Link href={`/users/${u.id}`}>{u.firstName}</Link>
            </TableCell>
            <TableCell>{u.email}</TableCell>
          </TableRow>
        ))}
      </Table>

      <Button onClick={() => setSkip(skip - 10)}>Prev</Button>
      <Button onClick={() => setSkip(skip + 10)}>Next</Button>
    </>
  );
}
