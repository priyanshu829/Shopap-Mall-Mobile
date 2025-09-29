import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { Product } from "@/types/product";
import { StoreDetail } from "@/types/store";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { Text } from "react-native-paper";
import ProductCard from "../Product/ProductCard";
import ProductSectionSkeleton from "./Skeleton/ProductSectionSkeleton";

type Props = {
  store: StoreDetail;
};

interface ProductsBySection {
  [sectionTitle: string]: Product[];
}

interface ProductsResponse {
  products: Product[];
}

export default function ProductSections({ store }: Props) {
  const theme = useAppTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ domain: string }>();
  const domain = params.domain as string;

  const [productsBySection, setProductsBySection] = useState<ProductsBySection>({});
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});

  const productSections = useMemo(
    () => store.store_settings.shopap_mall_settings.home_page.product_sections || [],
    [store.store_settings.shopap_mall_settings.home_page.product_sections]
  );

  const enabledSections = useMemo(
    () => productSections.filter((section) => section.enabled),
    [productSections]
  );

  const fetchProductsByIds = useCallback(async (productIds: string[]): Promise<Product[]> => {
    try {
      const data: ProductsResponse = await api.post("/products/by-ids", {
        product_ids: productIds,
      });
      return data.products || [];
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  }, []);

  const loadSectionProducts = useCallback(
    async (sectionTitle: string, productIds: string[]) => {
      if (productIds.length === 0) return;

      setLoading((prev) => ({ ...prev, [sectionTitle]: true }));
      try {
        const products = await fetchProductsByIds(productIds);
        setProductsBySection((prev) => ({
          ...prev,
          [sectionTitle]: products,
        }));
      } catch (error) {
        console.error(`Error loading products for section ${sectionTitle}:`, error);
      } finally {
        setLoading((prev) => ({ ...prev, [sectionTitle]: false }));
      }
    },
    [fetchProductsByIds]
  );

  useEffect(() => {
    if (enabledSections.length === 0) return;

    enabledSections.forEach((section) => {
      if (section.products && section.products.length > 0) {
        loadSectionProducts(section.title, section.products);
      }
    });
  }, [enabledSections, loadSectionProducts]);

  if (enabledSections.length === 0) {
    return null;
  }

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      {enabledSections.map((section, idx) => {
        const sectionProducts = productsBySection[section.title] || [];
        const isLoading = loading[section.title];

        return (
          <View key={idx} style={{ marginBottom: theme.spacing.xl }}>
            {/* Section Header */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: theme.spacing.md,
                marginBottom: theme.spacing.sm,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>{section.title}</Text>
              {section.title === "All Products" && (
                <Text
                  style={{
                    fontSize: 14,
                    color: theme.colors.primary,
                  }}
                  onPress={() => router.push(`/store/${domain}/product`)}
                >
                  View All
                </Text>
              )}
            </View>

            {/* Products List */}
            {isLoading ? (
              <ProductSectionSkeleton />
            ) : sectionProducts.length > 0 ? (
              <FlatList
                data={sectionProducts}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: theme.spacing.md }}
                ItemSeparatorComponent={() => <View style={{ width: theme.spacing.md }} />}
                renderItem={({ item }) => (
                  <View style={{ width: 180 }}>
                    <ProductCard storeUrl={domain} product={item} horizontalList={true} />
                  </View>
                )}
              />
            ) : (
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  padding: theme.spacing.lg,
                  backgroundColor: "#fafafa",
                  borderRadius: 8,
                  marginHorizontal: theme.spacing.md,
                }}
              >
                <Text style={{ color: theme.colors.onSurfaceVariant }}>
                  No products available in this section
                </Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}


// import { useAppTheme } from "@/hooks/useAppTheme";
// import { Product } from "@/types/product";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import React from "react";
// import { FlatList, View } from "react-native";
// import { Button, Text } from "react-native-paper";
// import ProductCard from "../Product/ProductCard";
// import ProductSectionSkeleton from "./Skeleton/ProductSectionSkeleton";

// type Props = {
//   title: string,
//   products: Product[];
//   loading?: boolean;
// };



// export default function ProductSection({ title, products, loading }: Props) {
//   const theme = useAppTheme();
//   const router = useRouter();
//   const params = useLocalSearchParams<{ domain: string }>();
//   const domain = params.domain as string;

//   if (loading) return (
//     <ProductSectionSkeleton />
//   )

//   return (
//     <View style={{ marginTop: theme.spacing.lg }}>
//       <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacing.md, }}>
//         <Text
//           style={{
//             fontSize: 16,
//             fontWeight: "bold",
//             marginBottom: theme.spacing.sm,
//           }}
//         >
//           {title}
//         </Text>
//         {title == "All Products" &&
//           <Button onPress={() => router.push(`/store/${domain}/product`)} >
//             View All
//           </Button>}
//       </View>

//       <FlatList
//         data={products}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ padding: theme.spacing.md }}
//         renderItem={({ item }) => (
//           <ProductCard storeUrl={domain} product={item} />
//         )}
//       />
//     </View>
//   );
// }
