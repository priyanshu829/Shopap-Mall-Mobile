// hooks/useProductSections.ts
import api from "@/lib/api";
import { Product } from "@/types/product";
import { StoreDetailsResponse } from "@/types/store";
import { useCallback, useEffect, useMemo, useState } from "react";

interface ProductsResponse {
  products: Product[];
}

export function useProductSections(store: StoreDetailsResponse | null | undefined) {
  const [sections, setSections] = useState<{ title: string; products: Product[] }[]>([]);
  const [loading, setLoading] = useState(false);

  const productSections = useMemo(
    () => store?.store_settings?.shopap_mall_settings?.home_page?.product_sections || [],
    [store?.store_settings?.shopap_mall_settings?.home_page?.product_sections]
  );

  const enabledSections = useMemo(
    () => productSections.filter(section => section.enabled),
    [productSections]
  );

  const fetchProductsByIds = useCallback(async (ids: string[]): Promise<Product[]> => {
    if (ids.length === 0) return [];
    try {
      const res: ProductsResponse = await api.post("/products/by-ids", { product_ids: ids });
      return res.products || [];
    } catch (err) {
      console.error("Failed to fetch products by ids:", err);
      return [];
    }
  }, []);

  useEffect(() => {
    if (!store || enabledSections.length === 0) return;

    const fetchSections = async () => {
      setLoading(true);
      try {
        const results = await Promise.all(
          enabledSections.map(async section => {
            const products = await fetchProductsByIds(section.products || []);
            return { title: section.title, products };
          })
        );
        setSections(results);
      } catch (err) {
        console.error("Failed to fetch section products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, [store, enabledSections, fetchProductsByIds]);

  return { sections, loading };
}


// import api from "@/lib/api";
// import { Product } from "@/types/product";
// import { StoreDetailsResponse } from "@/types/store";
// import { useCallback, useEffect, useMemo, useState } from "react";

// interface ProductsResponse {
//   products: Product[];
//   total?: number;
// }

// export function useProductSections(store: StoreDetailsResponse | null | undefined) {
//   const [allProducts, setAllProducts] = useState<Product[]>([]);
//   const [allProductsTotal, setAllProductsTotal] = useState(0);
//   const [loadingAll, setLoadingAll] = useState(false);

//   const [sections, setSections] = useState<{ title: string; products: Product[] }[]>([]);
//   const [loadingSections, setLoadingSections] = useState(false);

//   const productSections = useMemo(
//     () => store?.store_settings?.shopap_mall_settings?.home_page?.product_sections || [],
//     [store?.store_settings?.shopap_mall_settings?.home_page?.product_sections]
//   );

//   const enabledSections = useMemo(
//     () => productSections.filter(section => section.enabled),
//     [productSections]
//   );

//   // fetch all products
//   useEffect(() => {
//     if (!store) return;

//     const fetchAllProducts = async () => {
//       setLoadingAll(true);
//       try {
//         const res: ProductsResponse = await api.get(`/store/${store.store_domain}/products?limit=8&page=1`);
//         setAllProducts(res.products || []);
//         setAllProductsTotal(res.total || 0);
//       } catch (err) {
//         console.error("Failed to fetch all products:", err);
//       } finally {
//         setLoadingAll(false);
//       }
//     };

//     fetchAllProducts();
//   }, [store]);

//   // fetch section products
//   const fetchProductsByIds = useCallback(async (ids: string[]): Promise<Product[]> => {
//     if (ids.length === 0) return [];
//     try {
//       const res: ProductsResponse = await api.post("/products/by-ids", { product_ids: ids });
//       return res.products || [];
//     } catch (err) {
//       console.error("Failed to fetch products by ids:", err);
//       return [];
//     }
//   }, []);

//   useEffect(() => {
//     if (!store || enabledSections.length === 0) return;

//     const fetchSections = async () => {
//       setLoadingSections(true);
//       try {
//         const results = await Promise.all(
//           enabledSections.map(async section => {
//             const products = await fetchProductsByIds(section.products || []);
//             return { title: section.title, products };
//           })
//         );
//         setSections(results);
//       } catch (err) {
//         console.error("Failed to fetch section products:", err);
//       } finally {
//         setLoadingSections(false);
//       }
//     };

//     fetchSections();
//   }, [store, enabledSections, fetchProductsByIds]);

//   return {
//     allProducts,
//     allProductsTotal,
//     loadingAll,
//     sections,
//     loadingSections,
//   };
// }
