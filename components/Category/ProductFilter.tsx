import { ProductFilters } from "@/types/product";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Divider, Menu, Text, TextInput, useTheme } from "react-native-paper";

type Props = {
    filters: ProductFilters;
    onFiltersChange: (filters: ProductFilters) => void;
    onClearFilters: () => void;
    loading?: boolean;
};

export default function ProductFilter({
    filters,
    onFiltersChange,
    onClearFilters,
    loading = false,
}: Props) {
    const theme = useTheme();
    const [menuVisible, setMenuVisible] = useState(false);

    const updateFilter = (key: keyof ProductFilters, value: any) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const hasActiveFilters =
        (filters.search?.length ?? 0) > 0 ||
        (filters.min_price ?? 0) > 0 ||
        (filters.max_price ?? 0) > 0 ||
        (filters.product_type?.length ?? 0) > 0 ||
        (filters.brand?.length ?? 0) > 0;

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.surface,
                padding: 16,
            }}
        >
            {/* Header */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.colors.outlineVariant,
                    paddingBottom: 8,
                }}
            >
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold",
                    }}
                >
                    Filters
                </Text>
                {hasActiveFilters && (
                    <Button
                        mode="text"
                        onPress={onClearFilters}
                        disabled={loading}
                        textColor={theme.colors.error}
                        icon="close"
                    >
                        Clear All
                    </Button>
                )}
            </View>

            {/* Price Range */}
            <View style={{ marginBottom: 16 }}>
                <Text style={{ fontWeight: "600", marginBottom: 8, fontSize: 16 }}>
                    Price Range
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <TextInput
                        mode="outlined"
                        label="Min"
                        value={filters.min_price ? String(filters.min_price) : ""}
                        onChangeText={(val) =>
                            updateFilter("min_price", Number(val) || 0)
                        }
                        keyboardType="numeric"
                        style={{ flex: 1 }}
                    />
                    <Text>-</Text>
                    <TextInput
                        mode="outlined"
                        label="Max"
                        value={filters.max_price ? String(filters.max_price) : ""}
                        onChangeText={(val) =>
                            updateFilter("max_price", Number(val) || 0)
                        }
                        keyboardType="numeric"
                        style={{ flex: 1 }}
                    />
                </View>
            </View>

            <Divider style={{ marginVertical: 12 }} />

            {/* Product Type */}
            <View>
                <Text style={{ fontWeight: "600", marginBottom: 8, fontSize: 16 }}>
                    Product Type
                </Text>

                <Menu
                    visible={menuVisible}
                    onDismiss={() => setMenuVisible(false)}
                    anchor={
                        <Button
                            mode="outlined"
                            onPress={() => setMenuVisible(true)}
                            style={{ justifyContent: "flex-start" }}
                        >
                            {filters.product_type || "Select product type"}
                        </Button>
                    }
                >
                    <Menu.Item
                        onPress={() => {
                            updateFilter("product_type", "product");
                            setMenuVisible(false);
                        }}
                        title="Product"
                    />
                    <Menu.Item
                        onPress={() => {
                            updateFilter("product_type", "service");
                            setMenuVisible(false);
                        }}
                        title="Service"
                    />
                    <Menu.Item
                        onPress={() => {
                            updateFilter("product_type", "");
                            setMenuVisible(false);
                        }}
                        title="Clear"
                    />
                </Menu>
            </View>

            <Divider style={{ marginVertical: 12 }} />
        </View>
    );
}
