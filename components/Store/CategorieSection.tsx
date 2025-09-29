import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api"; // same api helper you used in web
import { CategoriesResponse, Category } from "@/types/category";
import { StoreDetail } from "@/types/store";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Image, Pressable, View } from "react-native";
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
  const params = useLocalSearchParams<{ domain: string }>();
  const domain = params.domain as string;
  const router = useRouter();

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
        {title ?? "Featured Categories"}
      </Text>

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: theme.spacing.md }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push(`/store/${domain}/category/${item.url}`)
            }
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
                borderRadius: theme.spacing.sm,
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
          </Pressable>
        )}
      />
    </View>
  );
}
