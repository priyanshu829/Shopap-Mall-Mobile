import { useAppTheme } from "@/hooks/useAppTheme";
import React, { useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import DropDown from "react-native-paper-dropdown";

interface ProductFilters {
    search: string;
    min_price: number;
    max_price: number;
    product_type: string;
    brand: string;
    sort_by: string;
    sort_order: string;
}

interface ProductSortMobileProps {
    filters: ProductFilters;
    onFiltersChange: (filters: ProductFilters) => void;
    onClose: () => void;
}

export default function ProductSortMobile({
    filters,
    onFiltersChange,
}: ProductSortMobileProps) {
    const theme = useAppTheme();

    const [showSortBy, setShowSortBy] = useState(false);
    const [showSortOrder, setShowSortOrder] = useState(false);

    const updateFilter = (key: keyof ProductFilters, value: string) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const sortByOptions = [
        { label: "Name", value: "name" },
        { label: "Price", value: "selling_price" },
        { label: "Discount", value: "discount_percent" },
        { label: "Date", value: "created_at" },
    ];

    const sortOrderOptions = [
        { label: "Ascending", value: "asc" },
        { label: "Descending", value: "desc" },
    ];

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
            }}
        >
            {/* Header */}
            <View style={{ marginBottom: theme.spacing.lg }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "600",
                        color: theme.colors.onBackground,
                    }}
                >
                    Sort By
                </Text>
            </View>

            {/* Sort By Dropdown */}
            <View style={{ marginBottom: theme.spacing.lg }}>
                <DropDown
                    label="Select sort field"
                    mode="outlined"
                    value={filters.sort_by}
                    setValue={(value: string) => updateFilter("sort_by", value)}
                    list={sortByOptions}
                    visible={showSortBy}
                    showDropDown={() => setShowSortBy(true)}
                    onDismiss={() => setShowSortBy(false)}
                    inputProps={{
                        style: {
                            backgroundColor: theme.colors.surfaceVariant,
                            borderRadius: 12,
                            fontSize: 16,
                        },
                    }}
                />
            </View>

            {/* Sort Order Dropdown */}
            <View>
                <DropDown
                    label="Select sort order"
                    mode="outlined"
                    value={filters.sort_order}
                    setValue={(value: string) => updateFilter("sort_order", value)}
                    list={sortOrderOptions}
                    visible={showSortOrder}
                    showDropDown={() => setShowSortOrder(true)}
                    onDismiss={() => setShowSortOrder(false)}
                    inputProps={{
                        style: {
                            backgroundColor: theme.colors.surfaceVariant,
                            borderRadius: 12,
                            fontSize: 16,
                        },
                    }}
                />
            </View>
        </View>
    );
}
