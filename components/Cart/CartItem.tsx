import { useAppTheme } from "@/hooks/useAppTheme";
import { CartItem as CartItemType } from "@/types/cart";
import React, { memo } from "react";
import { Image, StyleSheet, View } from "react-native";
import { Chip, IconButton, Text } from "react-native-paper";

interface CartItemProps {
    item: CartItemType;
    cartLoading: boolean;
    onUpdateQuantity: (item: CartItemType, quantity: number) => void;
}

function CartItem({ item, cartLoading, onUpdateQuantity }: CartItemProps) {
    const theme = useAppTheme();

    const discountPercent =
        item.max_retail_price > item.selling_price
            ? Math.round(
                ((item.max_retail_price - item.selling_price) / item.max_retail_price) * 100
            )
            : 0;

    return (
        <View
            style={[
                styles.card,
                {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.outlineVariant,
                },
            ]}
        >
            {/* Product Image */}
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: item.product_image || "" }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {item.product_type === "service" && (
                    <Chip
                        style={styles.serviceTag}
                        textStyle={{ fontSize: 10, lineHeight: 14 }}
                        compact
                    >
                        Service
                    </Chip>
                )}

                {discountPercent > 0 && (
                    <View style={[styles.discountBadge, { backgroundColor: theme.colors.error }]}>
                        <Text style={styles.discountText}>{discountPercent}% OFF</Text>
                    </View>
                )}
            </View>

            {/* Product Details */}
            <View style={styles.details}>
                <Text
                    style={{
                        fontSize: 15,
                        fontWeight: "600",
                        color: theme.colors.onSurface,
                    }}
                >
                    {item.product_name}
                </Text>

                <View style={styles.priceRow}>
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: theme.colors.primary,
                        }}
                    >
                        ₹{item.selling_price.toLocaleString()}
                    </Text>

                    {item.max_retail_price > item.selling_price && (
                        <Text
                            style={{
                                fontSize: 13,
                                color: theme.colors.onSurfaceVariant,
                                textDecorationLine: "line-through",
                                marginLeft: 6,
                            }}
                        >
                            ₹{item.max_retail_price.toLocaleString()}
                        </Text>
                    )}
                </View>
            </View>

            {/* Quantity Controls */}
            <View style={styles.qtyControls}>
                <IconButton
                    mode="outlined"
                    icon="minus"
                    size={16}
                    onPress={() => onUpdateQuantity(item, item.quantity - 1)}
                    disabled={cartLoading}
                    style={styles.qtyBtn}
                />
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                    {item.quantity}
                </Text>
                <IconButton
                    icon="plus"
                    mode="outlined"
                    size={16}
                    onPress={() => onUpdateQuantity(item, item.quantity + 1)}
                    disabled={cartLoading}
                    style={styles.qtyBtn}
                />
            </View>
        </View>
    );
}

export default memo(CartItem);

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        padding: 8,
        marginBottom: 6,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: "center",
        elevation: 1,
    },
    imageContainer: {
        width: 70,
        height: 70,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#f5f5f5",
        position: "relative",
        marginRight: 12,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    serviceTag: {
        position: "absolute",
        top: 4,
        left: 4,
    },
    discountBadge: {
        position: "absolute",
        bottom: 4,
        right: 4,
        borderRadius: 4,
        paddingHorizontal: 4,
        paddingVertical: 2,
    },
    discountText: {
        fontSize: 10,
        fontWeight: "600",
        color: "white",
    },
    details: {
        flex: 1,
    },
    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    qtyControls: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 8,
    },
    qtyBtn: {
        minWidth: 32,
        height: 32,
        justifyContent: "center",
        borderRadius: 8,
    },
    qtyValue: {
        minWidth: 40,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderRadius: 8,
        marginHorizontal: 6,
        paddingVertical: 4,
        paddingHorizontal: 8,
    },
});
