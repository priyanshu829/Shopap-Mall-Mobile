import api from "@/lib/api";
import { CategoriesResponse, Category } from "@/types/category";
import { StoreDetailsResponse } from "@/types/store";
import { useEffect, useMemo, useState } from "react";

export function useFeaturedCategories(store: StoreDetailsResponse | null | undefined) {
  const featuredIds = useMemo(
    () => store?.store_settings?.shopap_mall_settings?.home_page?.featured_categories || [],
    [store?.store_settings?.shopap_mall_settings?.home_page?.featured_categories]
  );

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!store) return;                 // ✅ don’t run if store is not fetched
    if (featuredIds.length === 0) return;

    const fetchCategories = async () => {
      setLoading(true);
      try {
        const data: CategoriesResponse = await api.post("/categories/by-ids", {
          category_ids: featuredIds,
        });
        setCategories(data.categories || []);
      } catch (error) {
        console.error("Failed to fetch featured categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [store, featuredIds]);

  return { categories, loading };
}
