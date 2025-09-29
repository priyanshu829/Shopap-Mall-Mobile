import CategorySideBar from "@/components/Category/CategorySidebar";
import ProductFilter from "@/components/Category/ProductFilter";
import ProductGrid from "@/components/Category/ProductGrid";
import ProductSort from "@/components/Category/ProductSort";
import { AppIcon } from "@/components/common";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useDebounce } from "@/hooks/useDebounce";
import api from "@/lib/api";
import { Category } from "@/types/category";
import { Product, ProductFilters, ProductsResponse } from "@/types/product";
import { useRoute } from "@react-navigation/native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    Image,
    ScrollView,
    TextInput,
    View
} from "react-native";
import { ActivityIndicator, IconButton, Modal, Portal, Text } from "react-native-paper";

export default function CategoryPageMobile() {
    const route = useRoute<any>();
    const { domain, slug } = route.params;

    const theme = useAppTheme();

    const [categories, setCategories] = useState<Category[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [currentCategory, setCurrentCategory] = useState<Category | null>(null);

    const [loading, setLoading] = useState(true);
    const [productsLoading, setProductsLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
    const [sortDrawerOpen, setSortDrawerOpen] = useState(false);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 20,
        total: 0,
        has_next: false,
    });

    const [filters, setFilters] = useState<ProductFilters>({
        search: "",
        min_price: 0,
        max_price: 0,
        product_type: "",
        brand: "",
        sort_by: "name",
        sort_order: "asc",
    });

    const debouncedSearch = useDebounce(filters.search, 500);
    const initialLoadComplete = useRef(false);


    const fetchProductsData = useCallback(
        async (
            categoryId: string,
            page: number,
            reset: boolean,
            currentFilters: ProductFilters
        ) => {
            try {
                if (reset) setProductsLoading(true);
                else setLoadingMore(true);

                const queryParams = new URLSearchParams({
                    page: page.toString(),
                    limit: "20",
                });

                if (currentFilters.search)
                    queryParams.append("search", currentFilters.search);
                if (currentFilters.min_price > 0)
                    queryParams.append("min_price", currentFilters.min_price.toString());
                if (currentFilters.max_price > 0)
                    queryParams.append("max_price", currentFilters.max_price.toString());
                if (currentFilters.product_type)
                    queryParams.append("product_type", currentFilters.product_type);
                if (currentFilters.brand)
                    queryParams.append("brand", currentFilters.brand);
                if (currentFilters.sort_by)
                    queryParams.append("sort_by", currentFilters.sort_by);
                if (currentFilters.sort_order)
                    queryParams.append("sort_order", currentFilters.sort_order);

                const response: ProductsResponse = await api.get(
                    `/store/${domain}/categories/${categoryId}/products?${queryParams.toString()}`
                );

                if (reset) setProducts(response.products);
                else setProducts((prev) => [...prev, ...response.products]);

                setPagination({
                    page: response.page,
                    limit: response.limit,
                    total: response.total,
                    has_next: response.has_next,
                });
            } catch (err) {
                console.error("Failed to fetch products:", err);
            } finally {
                setProductsLoading(false);
                setLoadingMore(false);
            }
        },
        [domain]
    );

    // Initial load
    useEffect(() => {
        const fetchInitial = async () => {
            try {
                setLoading(true);
                const categoriesResponse = await api.get(
                    `/store/${domain}/categories/all`
                );
                setCategories(categoriesResponse.categories);

                const current = categoriesResponse.categories.find(
                    (c: Category) => c.url === slug
                );
                setCurrentCategory(current || null);

                if (current) {
                    await fetchProductsData(current.id, 1, true, filters);
                    initialLoadComplete.current = true;
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchInitial();
    }, [domain, slug]);

    // Filters effect
    useEffect(() => {
        if (currentCategory && initialLoadComplete.current) {
            const withSearch = { ...filters, search: debouncedSearch };
            fetchProductsData(currentCategory.id, 1, true, withSearch);
        }
    }, [
        debouncedSearch,
        filters.min_price,
        filters.max_price,
        filters.product_type,
        filters.brand,
        filters.sort_by,
        filters.sort_order,
        currentCategory,
    ]);

    const handleCategoryChange = (category: Category | null) => {
        setCurrentCategory(category);
        if (category) {
            console.log('Changing category 2', category);
            fetchProductsData(category.id, 1, true, filters);
            setProducts([]); // Clear products when changing category
            setPagination({
                page: 1,
                limit: 20,
                total: 0,
                has_next: false,
            });
            initialLoadComplete.current = true;
        }
    };

    const handleLoadMore = () => {
        if (currentCategory && pagination.has_next && !loadingMore) {
            const withSearch = { ...filters, search: debouncedSearch };
            fetchProductsData(
                currentCategory.id,
                pagination.page + 1,
                false,
                withSearch
            );
        }
    };

    const handleFiltersChange = (f: ProductFilters) => setFilters(f);

    const handleClearFilters = () =>
        setFilters({
            search: "",
            min_price: 0,
            max_price: 0,
            product_type: "",
            brand: "",
            sort_by: "name",
            sort_order: "asc",
        });

    const activeFiltersCount = [
        filters.search.length > 0,
        filters.min_price > 0,
        filters.max_price > 0,
        filters.product_type.length > 0,
        filters.brand.length > 0,
    ].filter(Boolean).length;

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.background }}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, flexDirection: "row", backgroundColor: theme.colors.background }}>
            {/* Category Tabs */}
            <CategorySideBar
                categories={categories}
                activeCategory={currentCategory}
                storeUrl={domain}
                handleCategoryChange={handleCategoryChange}
            />

            <View style={{ flex: 1 }}>
                {/* Header */}
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: theme.spacing.md,
                        borderBottomWidth: 1,
                        borderBottomColor: theme.colors.outlineVariant,
                        backgroundColor: theme.colors.background,
                    }}
                >
                    <Text style={{ fontSize: 18, fontWeight: "600", color: theme.colors.onBackground }}>
                        {currentCategory?.name || "Products"}
                    </Text>
                </View>
                {/* Search and Filter/Sort Bar - Single Row Layout */}
                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.sm,
                        borderBottomWidth: 1,
                        borderBottomColor: theme.colors.outlineVariant,
                        backgroundColor: theme.colors.background,

                    }}
                >
                    {/* Search Input */}
                    <View
                        style={{
                            flex: 1, // flexible width
                            flexDirection: "row",
                            alignItems: "center",
                            borderWidth: 1,
                            borderColor: theme.colors.outlineVariant,
                            borderRadius: theme.roundness,
                            backgroundColor: theme.colors.surface,
                            paddingHorizontal: theme.spacing.sm,
                            height: 40,
                        }}
                    >
                        <AppIcon name="SEARCH" />
                        <TextInput
                            placeholder="Search products..."
                            placeholderTextColor={theme.colors.onSurfaceVariant}
                            value={filters.search}
                            onChangeText={(txt) =>
                                handleFiltersChange({ ...filters, search: txt })
                            }
                            style={{
                                flex: 1,
                                fontSize: 14,
                                color: theme.colors.onSurface,
                                paddingVertical: 0,
                                marginLeft: theme.spacing.xs,
                            }}
                        />
                    </View>

                    {/* Filter Button */}

                    <IconButton
                        icon={({ color, size }) => (
                            <AppIcon name={"FILTER"} size={size} color={theme.colors.primary} />
                        )}
                        onPress={() => setFilterDrawerOpen(true)}
                        style={{
                            marginLeft: theme.spacing.sm,
                            borderWidth: 1,
                            borderRadius: theme.roundness,
                            width: 40,
                            height: 40,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    />

                    {/* Sort Button */}

                    <IconButton
                        icon={({ color, size }) => (
                            <AppIcon name={"SORT"} size={size} color={theme.colors.primary} />
                        )}
                        onPress={() => setSortDrawerOpen(true)}
                        style={{
                            marginLeft: theme.spacing.sm,
                            borderWidth: 1,
                            borderRadius: theme.roundness,
                            width: 40,
                            height: 40,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    />
                </View>


                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: theme.spacing.xl }}
                >
                    {/* Banner */}
                    {currentCategory?.img_url && (
                        <Image
                            source={{ uri: currentCategory.img_url }}
                            style={{
                                marginHorizontal: theme.spacing.md,
                                width: "100%",
                                height: 200,
                                resizeMode: "cover",
                                backgroundColor: theme.colors.surfaceVariant,
                            }}
                        />
                    )}

                    {/* Count */}
                    <View style={{ padding: theme.spacing.md }}>
                        <Text style={{ color: theme.colors.onSurfaceVariant }}>
                            {loading || productsLoading ? "Loading..." : `${pagination.total} product${pagination.total !== 1 ? "s" : ""} found`}
                        </Text>
                    </View>

                    {/* Product grid */}
                    <ProductGrid
                        products={products}
                        storeUrl={domain}
                        loading={productsLoading}
                        loadingMore={loadingMore}
                        hasMore={pagination.has_next}
                        onLoadMore={handleLoadMore}
                    />
                </ScrollView>

                {/* Filter Drawer */}
                <Portal>
                    <Modal
                        visible={filterDrawerOpen}
                        onDismiss={() => setFilterDrawerOpen(false)}
                        contentContainerStyle={{
                            backgroundColor: theme.colors.surface,
                            flex: 1,
                            marginTop: 60,
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                        }}
                    >
                        <ProductFilter
                            filters={filters}
                            onFiltersChange={handleFiltersChange}
                            onClearFilters={handleClearFilters}
                            loading={productsLoading}
                        />
                    </Modal>
                </Portal>

                {/* Sort Drawer */}
                <Portal>
                    <Modal
                        visible={sortDrawerOpen}
                        onDismiss={() => setSortDrawerOpen(false)}
                        contentContainerStyle={{
                            backgroundColor: theme.colors.surface,
                            flex: 1,
                            marginTop: 60,
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                        }}
                    >
                        <ProductSort
                            filters={filters}
                            onFiltersChange={handleFiltersChange}
                            onClose={() => setSortDrawerOpen(false)}
                        />
                    </Modal>
                </Portal>
            </View>
        </View>
    );
}
