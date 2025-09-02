import CategorySection from "@/components/Store/CategorieSection";
import ProductSection from "@/components/Store/ProductSection";
import StoreDetailsSkeleton from "@/components/Store/Skeleton/StoreDetailsSkeleton";
import StoreHeader from "@/components/Store/StoreHeader";
import StoreInfo from "@/components/Store/StoreInfo";
import StoreNotExist from "@/components/Store/storeNotExist";
import { useAllProducts } from "@/hooks/store/useAllProducts";
import { useFeaturedCategories } from "@/hooks/store/useFeaturedCategories";
import { useProductSections } from "@/hooks/store/useProductSections";
import { useStoreCategories } from "@/hooks/store/useStoreCategories";
import { useStoreDetails } from "@/hooks/store/useStoreDetails";
import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function StoreDetail() {
  const theme = useAppTheme();
  const { store, selectedLocationId, setSelectedLocationId, loading: storeLoading, error } = useStoreDetails();
  const { categories: featuredCategories, loading: loadingFeatured } = useFeaturedCategories(store);
  const { categories: allCategories, loading: loadingAllCategories } = useStoreCategories(store?.store_domain);
  const { products, total, loading: loadingAllProducts } = useAllProducts(store?.store_domain);
  const { sections, loading: loadingProductSections } = useProductSections(store);

  if(storeLoading){
    return <StoreDetailsSkeleton />
  }

  if(!store){
    return <StoreNotExist />
  }
    
  return (
    <ScrollView style={{ flex: 1 , backgroundColor: theme.colors.background }}>
      <StoreHeader loading={storeLoading} store={store} />
      <StoreInfo loading={storeLoading} store={store} selectedLocationId={selectedLocationId} onLocationChange={setSelectedLocationId} />
      <CategorySection
        title="Featured Categories"
        categories={featuredCategories}
        loading={loadingFeatured}
      />
      {/* Dynamic Sections */}
      {sections.map((section, index) => (
        <ProductSection
          key={index}
          title={section.title}
          products={section.products}
          loading={loadingProductSections}
        />
      ))}
      <CategorySection
        title="Shop By Categories"
        categories={allCategories}
        loading={loadingAllCategories}
      />
      {/* All Products */}
      <ProductSection title="All Products" products={products} loading={loadingAllProducts} />
    </ScrollView>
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
