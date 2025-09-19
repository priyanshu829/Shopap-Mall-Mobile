import HomeSlider from "@/components/HomeUI/HomeSlider";

import LocationBar from "@/components/HomeUI/LocationBar";
import SearchStoreInput from "@/components/HomeUI/SearchStoreInput";
import FilterDrawer from "@/components/HomeUI/StoreFilterDrawer";
import StoresList from "@/components/HomeUI/StoresList";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useHomeLogic } from "@/hooks/useHome";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  IconButton,
  Surface,
  Text
} from "react-native-paper";
export default function HomeScreen() {
  const theme = useAppTheme();
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const {
    stores,
    categories,
    filters,
    loading,
    handleFiltersChange,
    handleClearFilters,
    activeFiltersCount,
  } = useHomeLogic();

  useEffect(() => {
    console.log('Filter Drawer Open:', filterDrawerOpen);
  }, [filterDrawerOpen]);

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Location */}
      <LocationBar />

      {/* Slider */}
      <HomeSlider />

      {/* Search + Filter Row */}
      <View style={styles.searchFilterRow}>
        {/* Search Input */}
        <View style={{ flex: 1 }}>
          <SearchStoreInput filters={filters} handleFiltersChange={handleFiltersChange} />
        </View>

        {/* Filter IconButton */}
        <View >
          <IconButton
            icon="filter-variant"
            onPress={() => setFilterDrawerOpen(true)}
            style={styles.filterIconButton}
            containerColor={theme.colors.surface}
            iconColor={theme.colors.onSurface}
          />
          {activeFiltersCount > 0 && (
            <View
              style={[
                styles.filterBadge,
                { backgroundColor: theme.colors.error },
              ]}
            >
              <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
            </View>
          )}
        </View>
      </View>



      {/* Store List */}
      <StoresList stores={stores} loading={loading} />

      {/* Filter Drawer */}

      {filterDrawerOpen && (
        <FilterDrawer
          onClose={() => setFilterDrawerOpen(false)}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
          loading={loading}
          categories={categories}
        />
      )}

    </Surface>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  },
  searchFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginVertical: 8,
  },
  filterIconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  filterBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },
  drawerContainer: {
    alignSelf: "flex-start",
    height: "100%",
    width: "80%",
    paddingVertical: 20,
  },
  drawerTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    paddingHorizontal: 16,
  },
});
