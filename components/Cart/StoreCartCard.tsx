import { useAppTheme } from "@/hooks/useAppTheme";
import { StoreCart } from "@/types/cart";
import React from "react";
import { Image, View } from "react-native";
import { Card, IconButton, Text } from "react-native-paper";
import { AppIcon } from "../common";

interface StoreCartCardProps {
    storeCart: StoreCart;
    cartLoading: boolean;
    onClick: (storeCart: StoreCart) => void;
    onClearStore: (storeCartId: string) => void;
}

export default function StoreCartCard({
    storeCart,
    cartLoading,
    onClick,
    onClearStore,
}: StoreCartCardProps) {
    const theme = useAppTheme();

    return (
        <Card
            style={{
                marginBottom: 16,
                borderRadius: theme.spacing.md,
                overflow: "hidden",
                elevation: 2,
            }}
            onPress={() => onClick(storeCart)}
        >
            {/* Header */}
            <View
                style={{
                    backgroundColor: theme.colors.primary,
                    padding: 16,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <AppIcon name="STORE" color={theme.colors.onPrimary} />
                    <Text
                        style={{
                            marginLeft: 8,
                            fontSize: 18,
                            fontWeight: "600",
                            color: theme.colors.onPrimary,
                        }}
                    >
                        {storeCart.store_name}
                    </Text>
                </View>

                <IconButton
                    icon="delete"
                    size={20}
                    onPress={() => onClearStore(storeCart.id)}
                    disabled={cartLoading}
                    style={{
                        backgroundColor: "rgba(255,255,255,0.2)",
                    }}
                    iconColor={theme.colors.onPrimary}
                />
            </View>

            {/* Location */}
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    padding: 8,
                    backgroundColor: theme.colors.primaryContainer,
                }}
            >
                <AppIcon name="LOCATION" />
                <Text style={{ marginLeft: 4, fontSize: 13 }}>{storeCart.location_name}</Text>
            </View>

            {/* Stats */}
            <View style={{ flexDirection: "row", padding: 16, justifyContent: "space-between", gap: 8 }}>
                {/* Items */}
                <View
                    style={{
                        alignItems: "center",
                        flex: 1,
                        backgroundColor: theme.semanticColors.infoContainer,
                        borderRadius: theme.roundness,
                        paddingVertical: 12,
                        paddingHorizontal: 8,
                    }}
                >
                    <Text style={{ fontSize: 12, color: theme.semanticColors.info }}>Items</Text>
                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: "600",
                            color: theme.semanticColors.info,
                        }}
                    >
                        {storeCart.items.length}
                    </Text>
                </View>

                {/* Subtotal */}
                <View
                    style={{
                        alignItems: "center",
                        flex: 1,
                        backgroundColor: theme.semanticColors.successContainer,
                        borderRadius: theme.roundness,
                        paddingVertical: 12,
                        paddingHorizontal: 8,
                    }}
                >
                    <Text style={{ fontSize: 12, color: theme.semanticColors.success }}>Subtotal</Text>
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: theme.semanticColors.success,
                        }}
                    >
                        ₹{storeCart.sub_total.toLocaleString()}
                    </Text>
                </View>

                {/* Total */}
                <View
                    style={{
                        alignItems: "center",
                        flex: 1,
                        backgroundColor: theme.semanticColors.warningContainer,
                        borderRadius: theme.roundness,
                        paddingVertical: 12,
                        paddingHorizontal: 8,
                    }}
                >
                    <Text style={{ fontSize: 12, color: theme.semanticColors.warning }}>Total</Text>
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: theme.semanticColors.warning,
                        }}
                    >
                        ₹{storeCart.total.toLocaleString()}
                    </Text>
                </View>
            </View>

            {/* Product Preview */}
            <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
                <Text style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>Items Preview</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                    {storeCart.items.slice(0, 4).map((item) => (
                        <View
                            key={item.id}
                            style={{
                                width: 45,
                                height: 45,
                                borderRadius: 8,
                                marginRight: 8,
                                marginBottom: 8,
                                overflow: "hidden",
                                backgroundColor: "#f5f5f5",
                            }}
                        >
                            <Image
                                source={{ uri: item.product_image }}
                                style={{ width: 45, height: 45 }}
                                resizeMode="cover"
                            />
                            <View
                                style={{
                                    position: "absolute",
                                    top: 2,
                                    right: 2,
                                    backgroundColor: theme.colors.primary,
                                    borderRadius: 8,
                                    width: 16,
                                    height: 16,
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Text style={{ fontSize: 10, color: "white", fontWeight: "600" }}>
                                    {item.quantity}
                                </Text>
                            </View>
                        </View>
                    ))}

                    {storeCart.items.length > 4 && (
                        <View
                            style={{
                                width: 45,
                                height: 45,
                                borderRadius: 8,
                                backgroundColor: "#eee",
                                alignItems: "center",
                                justifyContent: "center",
                                borderWidth: 1,
                                borderStyle: "dashed",
                                borderColor: "#ccc",
                            }}
                        >
                            <Text style={{ fontSize: 10, color: "#888", fontWeight: "600" }}>
                                +{storeCart.items.length - 4}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </Card>
    );
}
