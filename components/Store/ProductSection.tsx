import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { Product } from "@/types/product";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { ActivityIndicator, Button, Text } from "react-native-paper";
import ProductCard from "../Product/ProductCard";

type Props = {
    storeDomain: string;
};

interface ProductsResponse {
    products: Product[];
    total: number;
}

export default function AllProductsSection({ storeDomain }: Props) {
    const theme = useAppTheme();
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response: ProductsResponse = await api.get(
                    `/store/${storeDomain}/products?limit=8&page=1`
                );
                setProducts(response.products || []);
                setTotal(response.total || 0);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [storeDomain]);

    if (loading) {
        return (
            <View style={{ padding: theme.spacing.md, alignItems: "center" }}>
                <ActivityIndicator animating size="large" />
            </View>
        );
    }

    if (products.length === 0) {
        return null;
    }

    return (
        <View style={{ marginTop: theme.spacing.lg, paddingHorizontal: theme.spacing.md }}>
            {/* Header */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: theme.spacing.md,
                }}
            >
                <Text style={{ fontSize: 18, fontWeight: "600" }}>All Products</Text>
                <Button
                    mode="contained"
                    onPress={() => router.push(`/store/${storeDomain}/product`)}
                >
                    View All {total > 8 ? `(${total})` : ""}
                </Button>
            </View>

            {/* Products Grid */}
            <FlatList
                data={products.slice(0, 8)}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                ItemSeparatorComponent={() => <View style={{ height: theme.spacing.md }} />}
                renderItem={({ item }) => (
                    <View style={{ flex: 1, marginHorizontal: 4 }}>
                        <ProductCard storeUrl={storeDomain} product={item} />
                    </View>
                )}
            />
        </View>
    );
}
