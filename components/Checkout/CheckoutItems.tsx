import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { CartItem, StoreCart } from "@/types/cart";
import React from "react";
import { Image, View } from "react-native";
import { Button, Card, IconButton, Text } from "react-native-paper";

interface CheckoutItemsProps {
    storeCart: StoreCart | undefined;
    onAddMore: () => void;
}

export default function CheckoutItems({ storeCart, onAddMore }: CheckoutItemsProps) {
    const theme = useAppTheme();
    const { updateCartItem, removeFromCart } = useCart();

    const handleQuantityChange = async (itemId: string, quantity: number) => {
        if (quantity <= 0) {
            await removeFromCart(itemId);
        } else {
            await updateCartItem(itemId, quantity);
        }
    };

    if (!storeCart) return null;

    return (
        <Card
            style={{
                marginBottom: theme.spacing.md,
                borderRadius: theme.borderRadius.large,
                overflow: "hidden",
            }}
        >
            {/* Store Header */}
            <View
                style={{
                    padding: theme.spacing.md,
                    backgroundColor: theme.utilityColors.checkoutPrimary,
                }}
            >
                <Text
                    variant="titleMedium"
                    style={{ color: 'white', fontWeight: "bold" }}
                >
                    {storeCart.store_name}
                </Text>
                <Text
                    variant="bodySmall"
                    style={{ color: "white", opacity: 0.8 }}
                >
                    {storeCart.location_name} • {storeCart.items.length} items
                </Text>
            </View>

            {/* Items List */}
            {storeCart.items.map((item: CartItem, index: number) => (
                <View
                    key={item.id}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        padding: theme.spacing.md,
                        borderBottomWidth:
                            index < storeCart.items.length - 1 ? 1 : 0,
                        borderBottomColor: theme.colors.outlineVariant,
                    }}
                >
                    {/* Product Image */}
                    <Image
                        source={{
                            uri: item.product_image || "https://via.placeholder.com/60",
                        }}
                        style={{
                            width: 60,
                            height: 60,
                            borderRadius: theme.borderRadius.medium,
                            marginRight: theme.spacing.sm,
                        }}
                    />

                    {/* Product Info */}
                    <View style={{ flex: 1 }}>
                        <Text
                            variant="bodyMedium"
                            style={{ fontWeight: "600", marginBottom: 2 }}
                            numberOfLines={1}
                        >
                            {item.product_name}
                        </Text>
                        <Text variant="bodySmall" style={{ color: theme.colors.outline }}>
                            ₹{item.selling_price.toLocaleString()}
                        </Text>
                    </View>

                    {/* Price + Quantity Controls */}
                    <View style={{ alignItems: "flex-end" }}>
                        <Text
                            variant="bodyLarge"
                            style={{
                                fontWeight: "700",
                                color: theme.semanticColors.info,
                                marginBottom: theme.spacing.sm,
                            }}
                        >
                            ₹{item.total.toLocaleString()}
                        </Text>

                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                            }}
                        >
                            <IconButton
                                icon="minus"
                                size={20}
                                onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
                            />
                            <Text style={{ minWidth: 24, textAlign: "center" }}>
                                {item.quantity}
                            </Text>
                            <IconButton
                                icon="plus"
                                size={20}
                                onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
                            />
                        </View>
                    </View>
                </View>
            ))}

            {/* Add More Items Button */}
            <View
                style={{
                    borderTopWidth: 1,
                    borderTopColor: theme.colors.outlineVariant,
                    padding: theme.spacing.md,
                }}
            >
                <Button
                    mode="outlined"
                    icon="plus"
                    onPress={onAddMore}
                    style={{
                        borderRadius: theme.borderRadius.large,
                        borderColor: theme.semanticColors.info,
                    }}
                    textColor={theme.semanticColors.info}
                >
                    Add more items from {storeCart.store_name}
                </Button>
            </View>
        </Card>
    );
}
