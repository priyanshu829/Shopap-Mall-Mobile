import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { FlatList, Image, View } from "react-native";
import { Text } from "react-native-paper";
import CategorySectionSkeleton from "./Skeleton/CategorySectionSkeleton";

type Category = {
  id: string;
  name: string;
  icon_url: string;
};

type Props = {
  title: string;
  categories: Category[]
  loading?: boolean
}

export default function CategorySection({title, categories, loading}: Props) {
  const theme = useAppTheme();

  if (loading) {
    return <CategorySectionSkeleton title={title} />;
  }

  if (!categories || categories.length === 0) {
    return null;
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
              source={{ uri: item.icon_url }}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30, // circle
                marginBottom: theme.spacing.xs,
              }}
            />
            <Text
              style={{
                fontSize: 14,
                textAlign: "center",
              }}
              numberOfLines={1}
            >
              {item.name}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
