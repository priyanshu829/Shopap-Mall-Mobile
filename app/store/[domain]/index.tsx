import CategorySection from "@/components/Store/CategorieSection";
import FloatingCartWidget from "@/components/Store/FloatingCartWidget";
import AllProductsSection from "@/components/Store/ProductSection";
import ProductSections from "@/components/Store/ProductSections";
import StoreDetailsSkeleton from "@/components/Store/Skeleton/StoreDetailsSkeleton";
import StoreCategories from "@/components/Store/StoreCategories";
import StoreHeader from "@/components/Store/StoreHeader";
import StoreInfo from "@/components/Store/StoreInfo";
import StoreNotExist from "@/components/Store/storeNotExist";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useStore } from "@/hooks/useStore";
import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function StoreDetail() {
  const theme = useAppTheme();
  const { store, loading, selectedLocationId, handleLocationChange } = useStore();

  const searchParams = useLocalSearchParams<{ location?: string }>();
  const router = useRouter();
  const pathname = usePathname();


  useEffect(() => {
    const location = searchParams.location;
    if (location) {
      // ✅ Update Redux state just like on web
      handleLocationChange(location);

      // ✅ Clean up the URL to remove location query param
      const { location: _omit, ...rest } = searchParams;
      const query = Object.entries(rest)
        .map(([k, v]) => `${k}=${v}`)
        .join("&");

      const newUrl = query ? `${pathname}?${query}` : pathname;
      router.replace(newUrl);
    }
  }, [searchParams, handleLocationChange, router, pathname]);

  if (loading) {
    return <StoreDetailsSkeleton />
  }

  if (!store) {
    return <StoreNotExist error={'Store does not exist'} />
  }

  return (
    <>
      <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background, paddingBottom: 50 }}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        <StoreHeader loading={loading} store={store} />
        <StoreInfo loading={loading} store={store} selectedLocationId={selectedLocationId} onLocationChange={handleLocationChange} />
        <CategorySection
          title="Featured Categories"
          store={store}
        />
        {/* Dynamic Sections */}
        <ProductSections store={store} />
        <StoreCategories store_domain={store.store_domain} />
        {/* All Products */}
        <AllProductsSection storeDomain={store.store_domain} />

      </ScrollView>
      <FloatingCartWidget storeId={store.id} locationId={selectedLocationId} />
    </>
  );
}



const styles = StyleSheet.create({
  banner: { height: 180 },
  bannerImage: { width: "100%", height: "100%", resizeMode: "cover" },
  backBtn: {
    position: "absolute",
    top: 20,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  optionCard: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    marginRight: 12,
    minWidth: 140,
  },
  optionText: { fontSize: 12 },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  actionIcon: { marginHorizontal: 8 },
});
