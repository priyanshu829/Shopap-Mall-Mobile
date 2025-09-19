import { useAppTheme } from "@/hooks/useAppTheme";
import { FilterOptions } from "@/types/home";
import Slider from "@react-native-community/slider";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Chip, Divider, List, RadioButton, Switch, Text } from "react-native-paper";

interface Categories {
    product_categories: string[];
    service_categories: string[];
}

export interface StoreFiltersProps {
    filters: FilterOptions;
    onFiltersChange: (filters: FilterOptions) => void;
    onClearFilters: () => void;
    loading?: boolean;
    categories: Categories;
}

const sortOptions = [
    { value: "distance", label: "Distance" },
    { value: "rating", label: "Rating" },
    { value: "name", label: "Name" },
    { value: "relevance", label: "Relevance" },
];

export default function StoreFilters({
    filters,
    onFiltersChange,
    onClearFilters,
    loading = false,
    categories,
}: StoreFiltersProps) {
    const theme = useAppTheme();

    const updateFilter = (key: keyof FilterOptions, value: any) => {
        onFiltersChange({ ...filters, [key]: value });
    };

    const hasActiveFilters =
        filters.categories.length > 0 ||
        filters.onlineOnly ||
        filters.verifiedOnly ||
        filters.openNow ||
        filters.minRating > 0;

    const formatCategoryName = (category: string) =>
        category
            .split("_")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

    return (
        <ScrollView
            style={[
                styles.container,
                { backgroundColor: theme.colors.background },
            ]}
            contentContainerStyle={{ padding: theme.spacing.md }}
        >
            {/* Header */}
            <View style={styles.header}>
                <Text variant="titleMedium" style={{ color: theme.colors.onBackground }}>
                    Filters
                </Text>
                {hasActiveFilters && (
                    <Button
                        mode="text"
                        textColor={theme.colors.error}
                        onPress={onClearFilters}
                        disabled={loading}
                    >
                        Clear All
                    </Button>
                )}
            </View>

            {/* Product Categories */}
            <List.Subheader>Product Categories</List.Subheader>
            <View style={styles.chips}>
                {categories.product_categories.map(cat => (
                    <Chip
                        key={cat}
                        mode="outlined"
                        selected={filters.categories.includes(cat)}
                        onPress={() => {
                            const newCategories = filters.categories.includes(cat)
                                ? filters.categories?.filter(c => c !== cat)
                                : [...filters.categories, cat];
                            updateFilter("categories", newCategories);
                        }}
                        style={{ margin: 4 }}
                    >
                        {formatCategoryName(cat)}
                    </Chip>
                ))}
            </View>

            {/* Service Categories */}
            <List.Subheader>Service Categories</List.Subheader>
            <View style={styles.chips}>
                {categories.service_categories.map(cat => (
                    <Chip
                        key={cat}
                        mode="outlined"
                        selected={filters.categories.includes(cat)}
                        onPress={() => {
                            const newCategories = filters.categories.includes(cat)
                                ? filters.categories?.filter(c => c !== cat)
                                : [...filters.categories, cat];
                            updateFilter("categories", newCategories);
                        }}
                        style={{ margin: 4 }}
                    >
                        {formatCategoryName(cat)}
                    </Chip>
                ))}
            </View>

            <Divider style={styles.divider} />

            {/* Rating */}
            <List.Subheader>Rating</List.Subheader>
            <View style={styles.chips}>
                {[4, 3.5, 3, 2.5].map(r => (
                    <Chip
                        key={r}
                        mode="outlined"
                        selected={filters.minRating === r}
                        onPress={() => updateFilter("minRating", filters.minRating === r ? 0 : r)}
                        style={{ margin: 4 }}
                    >
                        {r}+ ⭐
                    </Chip>
                ))}
            </View>

            <Divider style={styles.divider} />

            {/* Distance */}
            <List.Subheader>Distance Range</List.Subheader>
            <Slider
                value={filters.radius || 10}
                onValueChange={v => updateFilter("radius", Math.round(v))}
                minimumValue={1}
                maximumValue={50}
                step={1}
                minimumTrackTintColor={theme.colors.primary}
                maximumTrackTintColor={theme.colors.outline}
                style={{ marginHorizontal: 8 }}
            />
            <Text
                style={{
                    textAlign: "center",
                    color: theme.colors.onSurfaceVariant,
                    marginTop: 4,
                }}
            >
                Within {filters.radius || 10} km
            </Text>

            <Divider style={styles.divider} />

            {/* Sort */}
            <List.Subheader>Sort By</List.Subheader>
            <RadioButton.Group
                onValueChange={val => updateFilter("sortBy", val)}
                value={filters.sortBy}
            >
                {sortOptions.map(opt => (
                    <RadioButton.Item
                        key={opt.value}
                        label={opt.label}
                        value={opt.value}
                        color={theme.colors.primary}
                        labelStyle={{ color: theme.colors.onSurface }}
                    />
                ))}
            </RadioButton.Group>

            <Divider style={styles.divider} />

            {/* Quick Filters */}
            <List.Subheader>Quick Filters</List.Subheader>
            <List.Item
                title="Online Stores Only"
                right={() => (
                    <Switch
                        value={filters.onlineOnly}
                        onValueChange={v => updateFilter("onlineOnly", v)}
                    />
                )}
            />
            <List.Item
                title="Verified Stores Only"
                right={() => (
                    <Switch
                        value={filters.verifiedOnly}
                        onValueChange={v => updateFilter("verifiedOnly", v)}
                    />
                )}
            />
            <List.Item
                title="Currently Open"
                right={() => (
                    <Switch
                        value={filters.openNow}
                        onValueChange={v => updateFilter("openNow", v)}
                    />
                )}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 12,
        marginLeft: 8
    },
    chips: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    divider: {
        marginVertical: 12,
    },
});
