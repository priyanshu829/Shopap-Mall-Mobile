import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api"; // same api helper you used in web
import { CategoriesResponse, Category } from "@/types/category";
import { StoreDetail } from "@/types/store";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Image, View } from "react-native";
import { Text } from "react-native-paper";
import CategorySectionSkeleton from "./Skeleton/CategorySectionSkeleton";

type Props = {
  store: StoreDetail;
  title?: string; // optional, can override default title
};

export default function FeaturedCategoriesMobile({ store, title }: Props) {
  const theme = useAppTheme();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  // Extract featured category IDs from store (memoized)
  const featuredCategories = useMemo(
    () => store.store_settings.shopap_mall_settings.home_page.featured_categories || [],
    [store.store_settings.shopap_mall_settings.home_page.featured_categories]
  );

  useEffect(() => {
    if (featuredCategories.length === 0) return;

    const fetchCategories = async () => {
      setLoading(true);
      try {
        const data: CategoriesResponse = await api.post("/categories/by-ids", {
          category_ids: featuredCategories,
        });
        setCategories(data.categories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [featuredCategories]);

  if (featuredCategories.length === 0) {
    return null;
  }

  if (loading) {
    return <CategorySectionSkeleton title={title} />;
  }

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          paddingHorizontal: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        }}
      >
        {title}
      </Text>

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: theme.spacing.md }}
        renderItem={({ item }) => (
          <View
            style={{
              alignItems: "center",
              marginRight: theme.spacing.lg,
              width: 80,
            }}
          >
            <Image
              source={{ uri: item.icon_url || item.img_url }}
              style={{
                width: 60,
                height: 60,
                borderRadius: theme.spacing.sm, // rectangle with rounded corners like web
                marginBottom: theme.spacing.xs,
                backgroundColor: "#f8f8f8",
              }}
              resizeMode="cover"
            />
            <Text
              style={{
                fontSize: 12,
                textAlign: "center",
              }}
              numberOfLines={2}
            >
              {item.name}
            </Text>
          </View>
        )}
      />
    </View>
  );
}


// import { useAppTheme } from "@/hooks/useAppTheme";
// import React from "react";
// import { FlatList, Image, View } from "react-native";
// import { Text } from "react-native-paper";
// import CategorySectionSkeleton from "./Skeleton/CategorySectionSkeleton";

// type Category = {
//   id: string;
//   name: string;
//   icon_url: string;
// };

// type Props = {
//   title: string;
//   categories: Category[]
//   loading?: boolean
// }

// export default function CategorySection({title, categories, loading}: Props) {
//   const theme = useAppTheme();

//   if (loading) {
//     return <CategorySectionSkeleton title={title} />;
//   }

//   if (!categories || categories.length === 0) {
//     return null;
//   }

//   return (
//     <View style={{ marginTop: theme.spacing.lg }}>
//       <Text
//         style={{
//           fontSize: 16,
//           fontWeight: "bold",
//           paddingHorizontal: theme.spacing.md,
//           marginBottom: theme.spacing.sm,
//         }}
//       >
//         {title}
//       </Text>

//       <FlatList
//         data={categories}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ paddingHorizontal: theme.spacing.md }}
//         renderItem={({ item }) => (
//           <View
//             style={{
//               alignItems: "center",
//               marginRight: theme.spacing.lg,
//               width: 80,
//             }}
//           >
//             <Image
//               source={{ uri: item.icon_url }}
//               style={{
//                 width: 60,
//                 height: 60,
//                 borderRadius: 30, // circle
//                 marginBottom: theme.spacing.xs,
//               }}
//             />
//             <Text
//               style={{
//                 fontSize: 14,
//                 textAlign: "center",
//               }}
//               numberOfLines={1}
//             >
//               {item.name}
//             </Text>
//           </View>
//         )}
//       />
//     </View>
//   );
// }


