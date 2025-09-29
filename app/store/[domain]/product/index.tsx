import { AppIcon, AppTextInput } from "@/components/common";
import { Dropdown } from "@/components/common/DropDown";
import { FilterDrawer } from "@/components/Product/FilterDrawer";
import ProductCard from "@/components/Product/ProductCard";
import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { Product, ProductsResponse } from "@/types/product";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { IconButton, Text } from "react-native-paper";

import { FlatList, View } from "react-native";

export default function ProductsPage() {
  const theme = useAppTheme();
  const router = useRouter();
  const currentParams = useLocalSearchParams();
  const domain = currentParams.domain as string;

  // UI states
  const [filterDrawerVisible, setFilterDrawerVisible] = useState(false);

  // Data states
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);

  // Filter states
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [productType, setProductType] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Category data for filters
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);

  // Get initial filters from URL (currentParams from expo-router)
  useEffect(() => {
    const page = parseInt((currentParams.page as string) || '1');
    const searchTerm = (currentParams.search as string) || '';
    const category = (currentParams.category_id as string) || '';
    const minPrice = parseInt((currentParams.min_price as string) || '0');
    const maxPrice = parseInt((currentParams.max_price as string) || '10000');
    const type = (currentParams.product_type as string) || '';
    const sort = (currentParams.sort_by as string) || 'name';
    const order = (currentParams.sort_order as string) || 'asc';

    setCurrentPage(page);
    setSearch(searchTerm);
    setCategoryId(category);
    setPriceRange([minPrice, maxPrice]);
    setProductType(type);
    setSortBy(sort);
    setSortOrder(order);
  }, []);

  // Fetch categories for filter
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await api.get(`/store/${domain}/categories`);
        setCategories(data.categories || []);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    fetchCategories();
  }, [domain]);

  const buildQueryParams = useCallback(() => {
    const queryParams: Record<string, string> = {};
    if (search) queryParams.search = search;
    if (categoryId) queryParams.category_id = categoryId;
    if (priceRange[0] > 0) queryParams.min_price = priceRange[0].toString();
    if (priceRange[1] < 10000) queryParams.max_price = priceRange[1].toString();
    if (productType) queryParams.product_type = productType;
    queryParams.limit = pageSize.toString();
    queryParams.sort_by = sortBy;
    queryParams.sort_order = sortOrder;
    return queryParams;
  }, [search, categoryId, priceRange, productType, pageSize, sortBy, sortOrder]);

  const updateQueryParams = useCallback(() => {
    // Build new params from state
    const newParams: Record<string, string> = {};

    if (search) newParams.search = search;
    if (categoryId) newParams.category_id = categoryId;
    if (priceRange[0] > 0) newParams.min_price = String(priceRange[0]);
    if (priceRange[1] < 10000) newParams.max_price = String(priceRange[1]);
    if (productType) newParams.product_type = productType;
    if (sortBy !== "name") newParams.sort_by = sortBy;
    if (sortOrder !== "asc") newParams.sort_order = sortOrder;

    // Current params (exclude domain since it's part of pathname)
    const { domain: _omitDomain, ...rest } = currentParams;

    // Compare objects instead of query strings
    const areEqual =
      Object.keys(newParams)?.length === Object.keys(rest)?.length &&
      Object.entries(newParams).every(([k, v]) => rest[k] === v);
    if (!areEqual) {
      router.setParams(newParams);
    }
  }, [router, search, categoryId, priceRange, productType, sortBy, sortOrder]);

  const fetchProducts = useCallback(
    async (page = 1, resetProducts = false) => {
      console.log('fetching products')
      if (loadingMore && !resetProducts) return;

      if (resetProducts) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const queryParams = buildQueryParams();
        queryParams.page = page.toString();

        const queryString = new URLSearchParams(queryParams).toString();
        const data: ProductsResponse = await api.get(
          `/store/${domain}/products?${queryString}`
        );

        if (page > 1 && (!data.products || data?.products?.length === 0)) {
          setHasMore(false);
          setLoadingMore(false);
          return;
        }

        const newProducts = data?.products || [];

        if (resetProducts) {
          setProducts(newProducts);
        } else {
          setProducts(prev => [...prev, ...newProducts]);
        }

        setTotal(data.total || 0);
        setHasMore(data.has_next);
        setCurrentPage(page);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [domain, buildQueryParams, loadingMore]
  );

  useEffect(() => {
    fetchProducts(1, true);
  }, [search, categoryId, priceRange, productType, sortBy, sortOrder]);


  useEffect(() => {
    const id = setTimeout(() => {
      updateQueryParams();
    }, 300);
    return () => clearTimeout(id);
  }, [updateQueryParams]);


  // Handlers
  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleSortChange = (field: string, order: string) => {
    setSortBy(field);
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handleFilter = () => {
    setFilterDrawerVisible(false);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setCategoryId('');
    setPriceRange([0, 10000]);
    setProductType('');
    setSortBy('name');
    setSortOrder('asc');
    setCurrentPage(1);

    router.push(`/store/${domain}/product`);
  };


  const loadMoreProducts = useCallback(() => {
    if (!loadingMore && hasMore) {
      const nextPage = currentPage + 1;
      fetchProducts(nextPage, false);
    }
  }, [fetchProducts, hasMore, loadingMore, currentPage]);


  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Search Bar */}
      <View style={{ padding: theme.spacing.md, flexDirection: "row", alignItems: "center" }}>
        <AppTextInput
          placeholder="Search products..."
          leftIcon="SEARCH"
          value={search}
          onChangeText={handleSearch}
          style={{ flex: 1 }}
        />
        <IconButton icon={({ color, size }) => (
          <AppIcon name={"FILTER"} size={size} color={theme.colors.primary}  />
        )}
          onPress={() => setFilterDrawerVisible(true)} />
      </View>

      {/* Sorting Dropdown */}

      <Dropdown
        options={[
          { label: "Name (A-Z)", value: "name-asc" },
          { label: "Name (Z-A)", value: "name-desc" },
          { label: "Price (Low to High)", value: "price-asc" },
          { label: "Price (High to Low)", value: "price-desc" },
        ]}
        selected={`${sortBy}-${sortOrder}`}
        onChange={(val) => {
          const [field, order] = (val as string).split("-");
          handleSortChange(field, order);
        }}
        style={{ marginHorizontal: theme.spacing.md, }}
      />

      {/* Products Grid */}
      {
        loading && products?.length === 0 ? (
          <View>
            <View>Loading products...</View>
          </View>
        ) : (
          <FlatList
            data={products?.filter((p) =>
              p.name.toLowerCase().includes(search.toLowerCase())
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={{ padding: theme.spacing.sm }}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                storeUrl={domain}
              />
            )}
            onEndReached={loadMoreProducts}
            onEndReachedThreshold={0.5}       // 0.5 = load more when scrolled 50% from bottom
            ListFooterComponent={
              loadingMore ? (
                <View style={{ padding: theme.spacing.md, alignItems: "center" }}>
                  <Text style={{ color: theme.colors.onSurfaceDisabled }}>Loading more...</Text>
                </View>
              ) : null
            }
          />
        )
      }
      <FilterDrawer
        visible={filterDrawerVisible}
        onClose={() => setFilterDrawerVisible(false)}
        categories={categories}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
        productType={productType}
        setProductType={setProductType}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        onApply={handleFilter}
        onReset={handleReset}
      />
    </View >
  );
}
