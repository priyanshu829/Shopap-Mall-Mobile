import { useAppTheme } from "@/hooks/useAppTheme";
import { Category } from "@/types/category";
import React from "react";
import { Image, Pressable, ScrollView, View } from "react-native";
import { Text } from "react-native-paper";

type Props = {
    categories: Category[];
    activeCategory: Category | null;
    handleCategoryChange: (category: Category | null) => void;
    storeUrl: string;
};

export default function CategorySidebar({
    categories,
    activeCategory,
    handleCategoryChange,
}: Props) {
    const theme = useAppTheme();

    return (
        <View
            style={{
                width: 80, // fixed width like web sidebar (adjust as needed)
                borderRightWidth: 1,
                borderRightColor: theme.colors.outlineVariant,
                backgroundColor: theme.colors.surface,
            }}
        >
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingVertical: theme.spacing.sm,
                }}
            >
                {categories.map((category) => {
                    const isActive = activeCategory?.id === category.id;
                    return (
                        <Pressable
                            key={category.id}
                            onPress={() => handleCategoryChange(category)}
                            style={{
                                alignItems: "center",
                                paddingVertical: theme.spacing.md,
                                paddingHorizontal: theme.spacing.sm,
                                backgroundColor: isActive
                                    ? theme.colors.primaryContainer
                                    : "transparent",
                                borderLeftWidth: 4,
                                borderLeftColor: isActive ? theme.colors.primary : "transparent",
                            }}
                        >
                            {/* Icon */}
                            <View
                                style={{
                                    width: 40,
                                    height: 40,
                                    borderRadius: 20,
                                    marginBottom: theme.spacing.xs,
                                    overflow: "hidden",
                                    borderWidth: 1,
                                    borderColor: isActive
                                        ? theme.colors.primary
                                        : theme.colors.outlineVariant,
                                    justifyContent: "center",
                                    alignItems: "center",
                                    backgroundColor: "#f0f0f0",
                                }}
                            >
                                {category.img_url || category.icon_url ? (
                                    <Image
                                        source={{ uri: category.img_url || category.icon_url }}
                                        style={{ width: "100%", height: "100%" }}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <Text style={{ fontSize: 16 }}>📦</Text>
                                )}
                            </View>

                            {/* Label */}
                            <Text
                                style={{
                                    fontSize: 10,
                                    fontWeight: isActive ? "600" : "400",
                                    color: isActive ? theme.colors.primary : theme.colors.onSurface,
                                    textAlign: "center",
                                }}
                                numberOfLines={2}
                            >
                                {category.name}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
}
