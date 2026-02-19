"use client";

import axios from "@/utils/axiosInstance";
import { useEffect, useState } from "react";

export default function UserDetail({ params }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get(`/users/${params.id}`).then((res) => setUser(res.data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return <h2>{user.firstName} - {user.email}</h2>;
}
