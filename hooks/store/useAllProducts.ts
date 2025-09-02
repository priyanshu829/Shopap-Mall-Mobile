// hooks/useAllProducts.ts
import api from "@/lib/api";
import { Product } from "@/types/product";
import { useEffect, useState } from "react";

interface ProductsResponse {
  products: Product[];
  total?: number;
}

export function useAllProducts(storeDomain?: string | null) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!storeDomain) return;

    const fetchAllProducts = async () => {
      setLoading(true);
      try {
        const res: ProductsResponse = await api.get(
          `/store/${storeDomain}/products?limit=8&page=1`
        );
        setProducts(res.products || []);
        setTotal(res.total || 0);
      } catch (err) {
        console.error("Failed to fetch all products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, [storeDomain]);

  return { products, total, loading };
}
