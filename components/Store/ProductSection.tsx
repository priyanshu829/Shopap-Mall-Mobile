import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { FlatList, Image, View } from "react-native";
import { Button, Card, Chip, Text } from "react-native-paper";
import ProductSectionSkeleton from "./Skeleton/ProductSectionSkeleton";

type Product = {
  id: string;
  name: string;
  images: string[];
  selling_price: number;
  max_retail_price: number;
  discount_percent: number;
};

type Props = {
  title: string,
  products: Product[];
  loading?:boolean;
};



export default function ProductSection({title, products, loading}:Props) {
  const theme = useAppTheme();

  
  if(loading) return (
      <ProductSectionSkeleton />
  )

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          paddingHorizontal: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        }}
      >
        {title}
      </Text>

      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: theme.spacing.md }}
        renderItem={({ item }) => (
          <Card
            style={{
              marginRight: theme.spacing.md,
              borderRadius: theme.roundness,
              overflow: "hidden",
              width: 180,
            }}
          >
            {/* Product Image with Discount Chip */}
            <View style={{ position: "relative" }}>
              <Image
                source={{ uri: item.images[0] }}
                style={{
                  width: "100%",
                  height: 120,
                }}
              />
              {item.discount_percent > 0 && (
                <Chip
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    backgroundColor: theme.colors.primary + "dd",
                  }}
                  textStyle={{ color: "white", fontSize: 12 }}
                >
                  {item.discount_percent}% OFF
                </Chip>
              )}
            </View>

            {/* Info Section */}
            <View style={{ padding: theme.spacing.sm }}>
              <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                {item.name}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "bold",
                    color: theme.colors.primary,
                    marginRight: theme.spacing.xs,
                  }}
                >
                  ₹{item.selling_price}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    textDecorationLine: "line-through",
                    color: theme.colors.onSurfaceDisabled,
                  }}
                >
                  ₹{item.max_retail_price}
                </Text>
              </View>

              <Button
                mode="contained"
                style={{
                  marginTop: theme.spacing.sm,
                  borderRadius: theme.roundness,
                }}
                onPress={() => console.log("Add to cart", item.id)}
              >
                Add to Cart
              </Button>
            </View>
          </Card>
        )}
      />  
      
    </View>
  );
}
