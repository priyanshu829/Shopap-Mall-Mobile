import { useAppTheme } from "@/hooks/useAppTheme";
import { ScrollView } from "react-native";
import CategorySectionSkeleton from "./CategorySectionSkeleton";
import ProductSectionSkeleton from "./ProductSectionSkeleton";
import StoreHeaderSkeleton from "./StoreHeaderSkeleton";
import StoreInfoSkeleton from "./storeInfoSkeleton";

export default function StoreDetailsSkeleton() {
  const theme  = useAppTheme()
  return (
    <ScrollView style={{ flex: 1 , backgroundColor: theme.colors.background }}>
      <StoreHeaderSkeleton />
      <StoreInfoSkeleton />
      <CategorySectionSkeleton />
      <ProductSectionSkeleton />
    </ScrollView>
  )
}

