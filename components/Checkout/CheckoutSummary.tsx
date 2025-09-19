import { useAppTheme } from "@/hooks/useAppTheme";
import { StoreCart } from "@/types/cart";
import { DeliveryType } from "@/types/checkout";
import { DeliverySettings } from "@/types/store";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    Card,
    Chip,
    Divider,
    Surface,
    Switch,
    Text,
} from "react-native-paper";

interface CheckoutSummaryProps {
    storeCart: StoreCart;
    usePoints: boolean;
    onUsePointsChange: (checked: boolean) => void;
    customerPoints?: { available_points: number };
    pointsDiscount: number;
    selectedDelivery: DeliveryType | null;
    deliverySettings: DeliverySettings | null;
}

export default function CheckoutSummary({
    storeCart,
    usePoints,
    onUsePointsChange,
    customerPoints,
    pointsDiscount,
    selectedDelivery,
    deliverySettings,
}: CheckoutSummaryProps) {
    const theme = useAppTheme();

    const getDeliveryCharge = () => {
        if (!selectedDelivery || !deliverySettings) return 0;

        switch (selectedDelivery) {
            case DeliveryType.ExpressDelivery:
                return deliverySettings.express_delivery_charge || 0;
            case DeliveryType.NormalDelivery:
                return deliverySettings.order_delivery_charge || 0;
            case DeliveryType.InStorePickup:
            default:
                return 0;
        }
    };

    const deliveryCharge = getDeliveryCharge();
    const subtotalAfterPoints = Math.max(0, storeCart.total - pointsDiscount);
    const totalWithDelivery = subtotalAfterPoints + deliveryCharge;

    const getDeliveryLabel = () => {
        switch (selectedDelivery) {
            case DeliveryType.ExpressDelivery:
                return "Express delivery";
            case DeliveryType.NormalDelivery:
                return "Standard delivery";
            case DeliveryType.InStorePickup:
                return "Store pickup";
            default:
                return "Delivery charges";
        }
    };

    const getDeliveryIcon = () => {
        switch (selectedDelivery) {
            case DeliveryType.InStorePickup:
                return (
                    <MaterialCommunityIcons
                        name="store-outline"
                        size={16}
                        color={theme.semanticColors.success}
                    />
                );
            default:
                return (
                    <MaterialCommunityIcons
                        name="truck-delivery-outline"
                        size={16}
                        color={theme.colors.primary}
                    />
                );
        }
    };

    return (
        <Card style={styles.card}>
            <Text variant="titleMedium" style={styles.title}>
                Order Summary
            </Text>

            {/* Items total */}
            <View style={styles.row}>
                <Text>Items total ({storeCart.total_items} items)</Text>
                <Text style={styles.bold}>
                    ₹{storeCart.sub_total.toLocaleString()}
                </Text>
            </View>

            {/* Tax */}
            {storeCart.total_tax_amount > 0 && (
                <View style={styles.row}>
                    <Text>Tax & charges</Text>
                    <Text style={styles.bold}>
                        ₹{storeCart.total_tax_amount.toLocaleString()}
                    </Text>
                </View>
            )}

            {/* Delivery charges */}
            {selectedDelivery && (
                <View style={styles.row}>
                    <View style={styles.rowLeft}>
                        {getDeliveryIcon()}
                        <Text>{getDeliveryLabel()}</Text>
                        {selectedDelivery !== DeliveryType.InStorePickup && (
                            <Chip
                                compact
                                style={{ marginLeft: theme.spacing.xs }}
                                textStyle={{ fontSize: 10 }}
                            >
                                {selectedDelivery === DeliveryType.ExpressDelivery
                                    ? "FAST"
                                    : "STANDARD"}
                            </Chip>
                        )}
                    </View>
                    {deliveryCharge > 0 ? (
                        <Text style={styles.bold}>
                            ₹{deliveryCharge.toLocaleString()}
                        </Text>
                    ) : (
                        <Chip compact style={styles.freeChip}>
                            FREE
                        </Chip>
                    )}
                </View>
            )}

            <Divider style={{ marginVertical: theme.spacing.md }} />

            {/* Subtotal */}
            <View style={styles.row}>
                <Text variant="titleSmall" style={styles.bold}>
                    Subtotal
                </Text>
                <Text variant="titleSmall" style={styles.bold}>
                    ₹{(storeCart.total + deliveryCharge).toLocaleString()}
                </Text>
            </View>

            {/* Points Section */}
            {customerPoints && customerPoints.available_points > 0 && (
                <Surface
                    style={[
                        styles.pointsCard,
                        {
                            borderColor: usePoints
                                ? theme.semanticColors.success
                                : theme.colors.surface,
                        },
                    ]}
                >
                    <View style={styles.row}>
                        <View style={styles.rowLeft}>
                            <MaterialCommunityIcons
                                name="gift-outline"
                                size={20}
                                color={usePoints ? theme.semanticColors.success : "#999"}
                            />
                            <View>
                                <Text style={styles.bold}>
                                    Use{" "}
                                    {Math.min(
                                        customerPoints.available_points,
                                        Math.floor(storeCart.total * 0.5)
                                    )}{" "}
                                    points
                                </Text>
                                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                                    Save ₹
                                    {Math.min(
                                        customerPoints.available_points,
                                        Math.floor(storeCart.total * 0.5)
                                    )}{" "}
                                    on this order
                                </Text>
                            </View>
                        </View>
                        <Switch value={usePoints} onValueChange={onUsePointsChange} />
                    </View>
                    <Text variant="bodySmall" style={styles.pointsHint}>
                        You have {customerPoints.available_points.toLocaleString()} points available
                    </Text>
                </Surface>
            )}

            {/* Points discount */}
            {usePoints && pointsDiscount > 0 && (
                <>
                    <View style={styles.row}>
                        <Text style={{ color: theme.semanticColors.success }}>
                            Points discount
                        </Text>
                        <Text
                            style={[styles.bold, { color: theme.semanticColors.success }]}
                        >
                            -₹{pointsDiscount.toLocaleString()}
                        </Text>
                    </View>
                    <Divider style={{ marginVertical: theme.spacing.sm }} />
                </>
            )}

            {/* Final Total */}
            <Surface style={[styles.totalCard, { borderColor: theme.semanticColors.info, backgroundColor: theme.semanticColors.infoContainer }]}>
                <View style={styles.row}>
                    <Text
                        style={[
                            styles.bold,
                            { fontSize: 16, color: theme.semanticColors.info },
                        ]}
                    >
                        Total Amount
                    </Text>
                    <Text
                        style={[
                            styles.bold,
                            { fontSize: 18, color: theme.semanticColors.info },
                        ]}
                    >
                        ₹{totalWithDelivery.toLocaleString()}
                    </Text>
                </View>
            </Surface>

            {/* Savings Indicator */}
            {
                pointsDiscount > 0 && (
                    <Card style={styles.savingsCard}>
                        <Text
                            style={{
                                fontSize: 12,
                                color: theme.semanticColors.success,
                                fontWeight: "500",
                            }}
                        >
                            🎉 You saved ₹{pointsDiscount.toLocaleString()} on this order!
                        </Text>
                    </Card>
                )
            }
        </Card >
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        marginBottom: 16,
        padding: 16,
    },
    title: {
        marginBottom: 12,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    rowLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    bold: {
        fontWeight: "600",
    },
    pointsCard: {
        borderRadius: 12,
        marginVertical: 8,
        padding: 12,
    },
    pointsHint: {
        marginTop: 4,
        color: "#999",
    },
    totalCard: {
        marginTop: 12,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
    },
    savingsCard: {
        marginTop: 8,
        borderRadius: 8,
        padding: 8,
        backgroundColor: "#f6ffed",
        borderWidth: 1,
        borderColor: "#d9f7be",
    },
});
