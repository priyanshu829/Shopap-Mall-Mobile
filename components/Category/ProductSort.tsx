import React, { useState } from "react";
import { View } from "react-native";
import { Button, Divider, Menu, Text, useTheme } from "react-native-paper";

interface ProductFilters {
    search: string;
    min_price: number;
    max_price: number;
    product_type: string;
    brand: string;
    sort_by: string;
    sort_order: string;
}

interface ProductSortProps {
    filters: ProductFilters;
    onFiltersChange: (filters: ProductFilters) => void;
    onClose: () => void;
}

export default function ProductSort({
    filters,
    onFiltersChange,
}: ProductSortProps) {
    const theme = useTheme();
    const [sortByMenuVisible, setSortByMenuVisible] = useState(false);
    const [sortOrderMenuVisible, setSortOrderMenuVisible] = useState(false);

    const updateFilter = (key: keyof ProductFilters, value: any) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const sortByOptions = [
        { value: "name", label: "Name" },
        { value: "selling_price", label: "Price" },
    ];

    const sortOrderOptions = [
        { value: "asc", label: "Ascending" },
        { value: "desc", label: "Descending" },
    ];

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.surface,
                padding: 16,
            }}
        >
            {/* Header */}
            <View style={{ marginBottom: 24 }}>
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "600",
                        color: theme.colors.onSurface,
                    }}
                >
                    Sort By
                </Text>
            </View>

            {/* Sort By Field */}
            <View style={{ marginBottom: 16 }}>
                <Menu
                    visible={sortByMenuVisible}
                    onDismiss={() => setSortByMenuVisible(false)}
                    anchor={
                        <Button
                            mode="outlined"
                            onPress={() => setSortByMenuVisible(true)}
                            style={{ justifyContent: "flex-start" }}
                        >
                            {sortByOptions.find((o) => o.value === filters.sort_by)?.label ||
                                "Select sort field"}
                        </Button>
                    }
                >
                    {sortByOptions.map((option) => (
                        <Menu.Item
                            key={option.value}
                            onPress={() => {
                                updateFilter("sort_by", option.value);
                                setSortByMenuVisible(false);
                            }}
                            title={option.label}
                        />
                    ))}
                </Menu>
            </View>

            <Divider style={{ marginVertical: 8 }} />

            {/* Sort Order Field */}
            <View>
                <Menu
                    visible={sortOrderMenuVisible}
                    onDismiss={() => setSortOrderMenuVisible(false)}
                    anchor={
                        <Button
                            mode="outlined"
                            onPress={() => setSortOrderMenuVisible(true)}
                            style={{ justifyContent: "flex-start" }}
                        >
                            {sortOrderOptions.find((o) => o.value === filters.sort_order)
                                ?.label || "Select sort order"}
                        </Button>
                    }
                >
                    {sortOrderOptions.map((option) => (
                        <Menu.Item
                            key={option.value}
                            onPress={() => {
                                updateFilter("sort_order", option.value);
                                setSortOrderMenuVisible(false);
                            }}
                            title={option.label}
                        />
                    ))}
                </Menu>
            </View>
        </View>
    );
}
