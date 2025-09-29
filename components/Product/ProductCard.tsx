import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useStore } from "@/hooks/useStore";
import { cartSelectors } from "@/redux/slice/cartSlice";
import { RootState } from "@/redux/store";
import { Product } from "@/types/product";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Pressable, View } from "react-native";
import { Button, Card, Chip, IconButton, Portal, Snackbar, Text } from "react-native-paper";
import { useSelector } from "react-redux";
import ProductOptionsDrawer from "./ProductOptionsDrawer";

type Props = {
  product: Product;
  storeUrl: string;
  horizontalList?: boolean;
};

export default function ProductCard({ product, storeUrl, horizontalList }: Props) {
  const theme = useAppTheme();
  const router = useRouter();
  const { selectedLocationId } = useStore();
  const {
    addToCart,
    updateCartItem,
    buttonLoading,
    snackbarVisible,
    snackbarMessage,
    setSnackbarVisible
  } = useCart();
  const [showOptionsDrawer, setShowOptionsDrawer] = useState(false)

  const cartLoading = useSelector(cartSelectors.selectCartLoading);
  const cartItem = useSelector((state: RootState) =>
    cartSelectors.selectCartItem(product.id, selectedLocationId || "")(state)
  );

  const hasProductOptions = (product: Product) =>
    product?.product_options && product?.product_options?.length > 0;

  const handleAddToCart = async () => {
    if (hasProductOptions(product)) {
      setShowOptionsDrawer(true)
    } else {
      try {
        await addToCart({
          productId: product.id,
          quantity: 1,
          locationId: selectedLocationId || "",
        });
      } catch (error) {
        console.error("Failed to add to cart:", error);
      }
    }
  };

  const handleUpdateQuantity = async (newQuantity: number) => {
    if (newQuantity < 0 || !cartItem) return;

    try {
      await updateCartItem(cartItem.id, newQuantity);
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const handleNavigate = () => {
    router.push(`/store/${storeUrl}/product/${product.url}`);
  };

  // ✅ Cart button rendering logic
  const renderCartButton = () => {
    if (hasProductOptions(product)) {
      return (
        <Button
          mode="contained"
          loading={cartLoading}
          onPress={handleAddToCart}
          style={{ borderRadius: theme.roundness }}
        >
          Add • {product.product_options?.length} options
        </Button>
      );
    }

    if (cartItem && cartItem.quantity > 0) {
      return (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: theme.colors.surfaceVariant,
            borderRadius: theme.roundness,
            paddingHorizontal: theme.spacing.sm,
          }}
        >
          <IconButton
            icon="minus"
            size={20}
            onPress={() => handleUpdateQuantity(cartItem.quantity - 1)}
            disabled={buttonLoading || cartLoading}
          />
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            {cartItem.quantity}
          </Text>
          <IconButton
            icon="plus"
            size={20}
            onPress={() => handleUpdateQuantity(cartItem.quantity + 1)}
            disabled={buttonLoading || cartLoading}
          />
        </View>
      );
    }

    return (
      <Button
        mode="contained"
        loading={buttonLoading || cartLoading}
        onPress={handleAddToCart}
        style={{ borderRadius: theme.roundness }}
      >
        Add to Cart
      </Button>
    );
  };

  return (
    <>
      <Card
        style={{
          margin: theme.spacing.sm,
          borderRadius: theme.roundness,
          overflow: "hidden",
          flex: 1,
          // width: horizontalList ? 180 : "auto",
          maxWidth: 180,
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Whole card is pressable except Cart actions */}
        <Pressable onPress={handleNavigate}>
          {/* Product Image + Discount */}
          <View style={{ position: "relative" }}>
            <Image
              source={{ uri: product.images[0] }}
              style={{ width: "100%", height: 120 }}
            />
            {product.discount_percent > 0 && (
              <Chip
                style={{
                  position: "absolute",
                  top: 8,
                  left: 8,
                  backgroundColor: theme.colors.primary + "dd",
                }}
                textStyle={{ color: "white", fontSize: 12 }}
              >
                {product.discount_percent}% OFF
              </Chip>
            )}
          </View>

          {/* Product Info */}
          <View style={{ padding: theme.spacing.sm }}>
            <Text style={{ fontSize: 14, fontWeight: "bold" }}>
              {product.name}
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
                ₹{product.selling_price}
              </Text>
              {product.max_retail_price &&
                product.max_retail_price > product.selling_price && (
                  <Text
                    style={{
                      fontSize: 12,
                      textDecorationLine: "line-through",
                      color: theme.colors.onSurfaceDisabled,
                    }}
                  >
                    ₹{product.max_retail_price}
                  </Text>
                )}
            </View>
          </View>
        </Pressable>

        {/* Cart Actions */}
        <View
          style={{
            paddingHorizontal: theme.spacing.sm,
            paddingBottom: theme.spacing.sm,
          }}
        >
          {renderCartButton()}
        </View>
      </Card>
      <ProductOptionsDrawer
        open={showOptionsDrawer}
        onClose={() => setShowOptionsDrawer(false)}
        product={product}
        locationId={selectedLocationId || ''}
      />
      <Portal>
        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={3000}
          style={{
            position: 'absolute',
            bottom: 40,
            left: 16,
            right: 16,
          }}
          action={{
            label: 'OK',
            onPress: () => setSnackbarVisible(false),
          }}
        >
          {snackbarMessage}
        </Snackbar>
      </Portal>
    </>
  );
}
