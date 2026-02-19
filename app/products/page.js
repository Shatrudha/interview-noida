"use client";

import { useEffect } from "react";
import { useProductStore } from "@/store/productStore";
import {
  Grid, Card, CardContent, Select, MenuItem
} from "@mui/material";
import Link from "next/link";

export default function Products() {
  const { products, fetchProducts, categories, fetchCategories } =
    useProductStore();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <>
      <Select onChange={(e) => fetchProducts(0, e.target.value)}>
        {categories.map((c) => (
          <MenuItem key={c}>{c}</MenuItem>
        ))}
      </Select>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid item xs={12} md={4} key={p.id}>
            <Card>
              <CardContent>
                <Link href={`/products/${p.id}`}>{p.title}</Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
