import ProductCard from "@/components/Product/ProductCard"; // mobile version
import { useAppTheme } from "@/hooks/useAppTheme";
import { Product } from "@/types/product";
import React from "react";
import { FlatList, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

type Props = {
    products: Product[];
    storeUrl: string;
    loading: boolean;
    loadingMore: boolean;
    hasMore: boolean;
    onLoadMore: () => void;
};

// Simple skeleton component matching ProductCard design
const ProductCardSkeleton = () => {
    const theme = useAppTheme();

    return (
        <View
            style={{
                margin: theme.spacing.sm,
                borderRadius: theme.roundness,
                backgroundColor: theme.colors.surface,
                flex: 1,
                width: "auto",
                flexDirection: "column",
                justifyContent: "space-between",
                elevation: 1, // Add subtle shadow like Card component
            }}
        >
            {/* Image skeleton */}
            <View
                style={{
                    width: "100%",
                    height: 120,
                    backgroundColor: theme.colors.surfaceVariant,
                    borderTopLeftRadius: theme.roundness,
                    borderTopRightRadius: theme.roundness,
                }}
            />

            {/* Content skeleton */}
            <View style={{ padding: theme.spacing.sm }}>
                {/* Product name skeleton */}
                <View
                    style={{
                        height: 16,
                        backgroundColor: theme.colors.surfaceVariant,
                        borderRadius: 4,
                        marginBottom: theme.spacing.xs,
                    }}
                />

                {/* Price skeleton */}
                <View
                    style={{
                        height: 14,
                        width: "60%",
                        backgroundColor: theme.colors.surfaceVariant,
                        borderRadius: 4,
                    }}
                />
            </View>

            {/* Button skeleton */}
            <View
                style={{
                    paddingHorizontal: theme.spacing.sm,
                    paddingBottom: theme.spacing.sm,
                }}
            >
                <View
                    style={{
                        height: 36,
                        backgroundColor: theme.colors.surfaceVariant,
                        borderRadius: theme.roundness,
                    }}
                />
            </View>
        </View>
    );
};

export default function ProductGrid({
    products,
    storeUrl,
    loading,
    loadingMore,
    hasMore,
    onLoadMore,
}: Props) {
    const theme = useAppTheme();

    // Show skeleton when loading
    if (loading) {
        const skeletonData = Array.from({ length: 6 }, (_, index) => ({ id: index }));

        return (
            <FlatList
                data={skeletonData}
                numColumns={2}
                keyExtractor={(item) => `skeleton-${item.id}`}
                renderItem={() => (
                    <View
                        style={{
                            flex: 1,
                            margin: theme.spacing.sm / 2,
                        }}
                    >
                        <ProductCardSkeleton />
                    </View>
                )}
                contentContainerStyle={{
                    padding: theme.spacing.sm,
                    paddingBottom: theme.spacing.lg,
                }}
                scrollEnabled={false} // Disable scrolling during loading
            />
        );
    }

    // Empty state
    if (products.length === 0 && !loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    padding: theme.spacing.lg,
                }}
            >
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "600",
                        color: theme.colors.onSurfaceVariant,
                        marginBottom: theme.spacing.sm,
                    }}
                >
                    No products found
                </Text>
                <Text style={{ color: theme.colors.onSurfaceVariant }}>
                    Try adjusting your filters or search terms.
                </Text>
            </View>
        );
    }

    return (
        <FlatList
            data={products}
            numColumns={2}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item }) => (
                <View
                    style={{
                        flex: 1,
                    }}
                >
                    <ProductCard product={item} storeUrl={storeUrl} />
                </View>
            )}
            contentContainerStyle={{
                padding: theme.spacing.sm,
                paddingBottom: theme.spacing.lg,
            }}
            ListFooterComponent={
                loadingMore ? (
                    <View style={{ padding: theme.spacing.md, alignItems: "center" }}>
                        <ActivityIndicator animating color={theme.colors.primary} />
                        <Text style={{ marginTop: 8, color: theme.colors.onSurfaceVariant }}>
                            Loading more products...
                        </Text>
                    </View>
                ) : !hasMore && products.length > 0 ? (
                    <View
                        style={{
                            padding: theme.spacing.md,
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ color: theme.colors.onSurfaceVariant }}>
                            🎉 You've seen all products in this category!
                        </Text>
                    </View>
                ) : null
            }
            onEndReachedThreshold={0.5}
            onEndReached={() => {
                if (hasMore && !loadingMore) {
                    onLoadMore();
                }
            }}
        />
    );
}
