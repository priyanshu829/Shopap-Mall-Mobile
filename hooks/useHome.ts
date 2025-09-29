import { useDebounce } from "@/hooks/useDebounce"
import api from "@/lib/api"
import { RootState } from "@/redux/store"
import { FilterOptions, StoreListingItem, StoreListingParams, StoreListingResponse } from "@/types/home"
import { useCallback, useEffect, useState } from "react"
import { useSelector } from "react-redux"

// ---------------- API CALLS ----------------
async function fetchStores(params?: StoreListingParams) {
    try {
        const queryParams = new URLSearchParams()

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    if (Array.isArray(value)) {
                        queryParams.append(key, value.join(","))
                    } else {
                        queryParams.append(key, value.toString())
                    }
                }
            })
        }

        const response = await api.get(`/home/stores?${queryParams.toString()}`)
        return response
    } catch (error) {
        console.error("Error fetching stores:", error)
        throw error
    }
}

async function fetchCategories() {
    try {
        return await api.get("/home/categories")
    } catch (error) {
        console.error("Error fetching categories:", error)
        throw error
    }
}

// ---------------- LOGIC HOOK ----------------
export function useHomeLogic() {
    const [stores, setStores] = useState<StoreListingItem[]>([])
    const [categories, setCategories] = useState({ product_categories: [], service_categories: [] })
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [initialLoad, setInitialLoad] = useState(true)

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
    })

    const [filters, setFilters] = useState<FilterOptions>({
        searchQuery: "",
        categories: [],
        storeTypes: [],
        onlineOnly: false,
        verifiedOnly: false,
        openNow: false,
        minRating: 0,
        sortBy: "distance",
        sortOrder: "asc",
        radius: 10,
    })

    // Location from Redux
    const location = useSelector((state: RootState) => state.app?.location)

    // Debounced search query
    const debouncedSearchQuery = useDebounce(filters.searchQuery, 500)

    // ---------------- Load Categories ----------------
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const categoryData = await fetchCategories()
                setCategories(categoryData)
            } catch (error) {
                console.error("Error loading categories:", error)
            }
        }
        loadCategories()
    }, [])

    // ---------------- Load Stores ----------------
    const loadStores = useCallback(
        async (page = 1, resetStores = false) => {
            if (resetStores) setLoading(true)
            else setLoadingMore(true)

            try {
                const params: StoreListingParams = {
                    page,
                    per_page: pagination.pageSize,
                    mall_listed_only: true,
                }

                // Add location
                if (location) {
                    params.latitude = location.lat
                    params.longitude = location.lng
                    // params.latitude = 12.93622047793457
                    // params.longitude = 77.6984100374739
                    params.radius = filters.radius || 10
                }

                // Add filters
                if (debouncedSearchQuery) params.search_query = debouncedSearchQuery
                if (filters.categories.length) params.product_categories = filters.categories
                if (filters.onlineOnly) params.online_only = true
                if (filters.verifiedOnly) params.verified_only = true
                if (filters.openNow) params.open_now = true
                if (filters.minRating > 0) params.min_rating = filters.minRating
                if (filters.sortBy) params.sort_by = filters.sortBy as any
                if (filters.sortOrder) params.sort_order = filters.sortOrder as any

                const response: StoreListingResponse = await fetchStores(params)

                if (resetStores) setStores(response.stores || [])
                else setStores(prev => [...prev, ...(response.stores || [])])

                setPagination({
                    current: response.pagination.current_page,
                    pageSize: response.pagination.per_page,
                    total: response.pagination.total_stores,
                    totalPages: response.pagination.total_pages,
                    hasNextPage: response.pagination.has_next_page,
                })

                if (initialLoad) setInitialLoad(false)
            } catch (error) {
                console.error("Error loading stores:", error)
                if (resetStores) setStores([])
            } finally {
                setLoading(false)
                setLoadingMore(false)
            }
        },
        [location, debouncedSearchQuery, filters, pagination.pageSize, initialLoad],
    )

    // Load More Stores
    const loadMoreStores = useCallback(() => {
        if (pagination.hasNextPage && !loadingMore) {
            loadStores(pagination.current + 1, false)
        }
    }, [pagination, loadingMore, loadStores])

    // Initial Load
    useEffect(() => {
        loadStores(1, true)
    }, [loadStores, location])

    // Reload when filters change
    useEffect(() => {
        if (!initialLoad) {
            loadStores(1, true)
        }
    }, [
        debouncedSearchQuery,
        filters.categories,
        filters.onlineOnly,
        filters.verifiedOnly,
        filters.openNow,
        filters.minRating,
        filters.sortBy,
        filters.sortOrder,
        filters.radius,
        initialLoad,
        loadStores,
    ])

    // Handle Filters
    const handleFiltersChange = (newFilters: FilterOptions) => {
        if (JSON.stringify(filters) === JSON.stringify(newFilters)) return;
        setFilters(newFilters);
    };



    const handleClearFilters = () => {
        setFilters({
            searchQuery: "",
            categories: [],
            storeTypes: [],
            onlineOnly: false,
            verifiedOnly: false,
            openNow: false,
            minRating: 0,
            sortBy: "distance",
            sortOrder: "asc",
            radius: 10,
        })
    }

    const activeFiltersCount = [
        filters.categories.length > 0,
        filters.onlineOnly,
        filters.verifiedOnly,
        filters.openNow,
        filters.minRating > 0,
        filters.radius !== 10,
    ].filter(Boolean).length


    // Add refresh functions
    const refetchStores = useCallback(async () => {
        try {
            setLoading(true);
            // Re-fetch stores with current filters
            await fetchStores(filters);
        } catch (error) {
            console.error('Failed to refetch stores:', error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    const refetchCategories = useCallback(async () => {
        try {
            // Re-fetch categories
            await fetchCategories();
        } catch (error) {
            console.error('Failed to refetch categories:', error);
        }
    }, []);

    return {
        stores,
        categories,
        filters,
        pagination,
        loading,
        loadingMore,
        handleFiltersChange,
        handleClearFilters,
        loadMoreStores,
        activeFiltersCount,
        refetchStores,
        refetchCategories,
    }
}
