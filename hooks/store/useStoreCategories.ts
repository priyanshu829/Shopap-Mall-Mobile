import api from "@/lib/api";
import { CategoriesResponse, Category } from "@/types/category";
import { useEffect, useState } from "react";

export function useStoreCategories(store_domain: string | null | undefined) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!store_domain) return;

    const fetchCategories = async () => {
      setLoading(true);
      try {
        const data: CategoriesResponse = await api.get(`/store/${store_domain}/categories/all`);
        setCategories(data.categories || []);
      } catch (error) {
        console.error("Failed to fetch store categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [store_domain]);

  return { categories, loading };
}
