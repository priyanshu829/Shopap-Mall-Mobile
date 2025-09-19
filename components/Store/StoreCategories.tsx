import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { CategoriesResponse, Category } from "@/types/category";
import React, { useEffect, useState } from "react";
import { FlatList, Image, TouchableOpacity, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

type Props = {
    store_domain: string;
};

export default function StoreCategories({ store_domain }: Props) {
    const theme = useAppTheme();
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            try {
                const data: CategoriesResponse = await api.get(
                    `/store/${store_domain}/categories/all`
                );
                setCategories(data.categories);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [store_domain]);

    if (categories.length === 0) {
        return null;
    }

    if (loading) {
        return (
            <View style={{ padding: theme.spacing.lg, alignItems: "center" }}>
                <ActivityIndicator animating size="large" />
            </View>
        );
    }

    return (
        <View style={{ marginTop: theme.spacing.lg }}>
            <Text
                style={{
                    fontSize: 16,
                    fontWeight: "bold",
                    marginBottom: theme.spacing.md,
                    color: theme.colors.onBackground,
                    paddingHorizontal: theme.spacing.md,
                }}
            >
                Shop By Categories
            </Text>

            <FlatList
                data={categories}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{
                    paddingHorizontal: theme.spacing.md,
                }}
                ItemSeparatorComponent={() => <View style={{ width: theme.spacing.md }} />}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => {
                            // TODO: navigate to category page
                            // navigation.navigate("CategoryScreen", { url: item.url });
                        }}
                        style={{
                            alignItems: "center",
                            width: 80, // consistent card width
                        }}
                    >
                        <View
                            style={{
                                width: 60,
                                height: 60,
                                borderRadius: 8,
                                backgroundColor: "#f8f8f8",
                                justifyContent: "center",
                                alignItems: "center",
                                marginBottom: theme.spacing.xs,
                                overflow: "hidden",
                                borderWidth: 1,
                                borderColor: "#f0f0f0",
                            }}
                        >
                            {item.img_url || item.icon_url ? (
                                <Image
                                    source={{ uri: item.img_url || item.icon_url }}
                                    style={{ width: 60, height: 60, borderRadius: 8 }}
                                    resizeMode="cover"
                                />
                            ) : (
                                <Text style={{ fontSize: 24 }}>📦</Text>
                            )}
                        </View>

                        <Text
                            style={{
                                fontSize: 12,
                                fontWeight: "500",
                                color: theme.colors.onSurface,
                                textAlign: "center",
                            }}
                            numberOfLines={2}
                        >
                            {item.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
