"use client";

import axios from "@/utils/axiosInstance";
import { useEffect, useState } from "react";

export default function ProductDetail({ params }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`/products/${params.id}`).then((res) => setProduct(res.data));
  }, []);

  if (!product) return <p>Loading...</p>;

  return <h2>{product.title} - ${product.price}</h2>;
}
