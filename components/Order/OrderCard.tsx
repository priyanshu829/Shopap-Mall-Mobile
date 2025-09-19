import { useAppTheme } from "@/hooks/useAppTheme";
import { formatCurrency } from "@/lib/utils";
import { Order } from "@/types/order";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, TouchableOpacity, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { AppIcon } from "../common";
import OrderStatusBadge from "./OrderStatusBadge";

interface OrderCardProps {
    order: Order;
    onPress: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onPress }) => {
    const theme = useAppTheme();
    const router = useRouter();

    const formatDate = (timestamp: number) => {
        return new Date(timestamp * 1000).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
        });
    };


    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case "delivered":
                return (
                    <AppIcon
                        name="CHECK_CIRCLE_OUTLINE"
                        color={theme.semanticColors.success}
                    />
                );
            case "cancelled":
            case "failed":
                return (
                    <AppIcon
                        name="CLOSE_CIRCLE_OUTLINE"
                        color={theme.semanticColors.error}
                    />
                );
            default:
                return (
                    <AppIcon
                        name="CLOCK_OUTLINE"
                        color={theme.semanticColors.warning}
                    />
                );
        }
    };


    const getStatusText = (status: string) => {
        switch (status.toLowerCase()) {
            case "delivered":
                return "Delivered";
            case "confirmed":
                return "Confirmed";
            case "pending":
                return "Pending";
            case "cancelled":
                return "Cancelled";
            case "failed":
                return "Failed";
            default:
                return status;
        }
    };

    const handleVisitStore = () => {
        router.push(`/store/${order.store_domain}`)
    }
    const handleRateOrder = () => {
        console.log('Order Rated')
    }

    const displayItems = order.order_items.slice(0, 4);
    const remainingItems = order.order_items.length - 4;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={{
                marginBottom: theme.spacing.md,
                borderRadius: theme.borderRadius.large,
                borderWidth: 1,
                borderColor: theme.colors.outlineVariant,
                overflow: "hidden",
                backgroundColor: theme.colors.surface,
                elevation: 2,
            }}
        >
            {/* Order Header */}
            <View
                style={{
                    backgroundColor: theme.colors.primary,
                    padding: theme.spacing.md,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                }}
            >
                <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                    {getStatusIcon(order.order_status)}
                    <View style={{ marginLeft: theme.spacing.sm }}>
                        <Text
                            variant="titleMedium"
                            style={{ color: theme.colors.onPrimary, fontWeight: "600" }}
                        >
                            {getStatusText(order.order_status)}
                        </Text>
                        <Text
                            variant="bodySmall"
                            style={{ color: "rgba(255,255,255,0.8)" }}
                        >
                            {order.order_number}
                        </Text>
                    </View>
                </View>

                <OrderStatusBadge status={order.order_status} />
            </View>

            {/* Store Info */}
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.sm,
                    backgroundColor: theme.colors.surfaceVariant,
                }}
            >
                <AppIcon name="STORE" color={theme.colors.primary} style={{ marginRight: 4 }} />
                <Text
                    variant="bodyMedium"
                    style={{ textTransform: "capitalize", fontWeight: "500" }}
                >
                    {order.store_domain.replace("-", " ")}
                </Text>
            </View>

            {/* Order Stats */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: theme.spacing.md,
                }}
            >
                <View
                    style={{
                        flex: 1,
                        alignItems: "center",
                        backgroundColor: theme.semanticColors.infoContainer,
                        padding: theme.spacing.sm,
                        borderRadius: theme.borderRadius.medium,
                        marginRight: theme.spacing.sm,
                    }}
                >
                    <Text
                        variant="labelSmall"
                        style={{ color: theme.semanticColors.info, fontWeight: "500" }}
                    >
                        ITEMS
                    </Text>
                    <Text
                        variant="titleMedium"
                        style={{ color: theme.semanticColors.info, fontWeight: "600" }}
                    >
                        {order.order_items.length}
                    </Text>
                </View>

                <View
                    style={{
                        flex: 1,
                        alignItems: "center",
                        backgroundColor: "#f6ffed",
                        padding: theme.spacing.sm,
                        borderRadius: theme.borderRadius.medium,
                        marginRight: theme.spacing.sm,
                    }}
                >
                    <Text
                        variant="labelSmall"
                        style={{ color: theme.semanticColors.success, fontWeight: "500" }}
                    >
                        TOTAL
                    </Text>
                    <Text
                        variant="titleMedium"
                        style={{ color: theme.semanticColors.success, fontWeight: "600" }}
                    >
                        {formatCurrency(order.total_amount)}
                    </Text>
                </View>

                <View
                    style={{
                        flex: 1,
                        alignItems: "center",
                        backgroundColor: "#fff7e6",
                        padding: theme.spacing.sm,
                        borderRadius: theme.borderRadius.medium,
                    }}
                >
                    <MaterialCommunityIcons
                        name="calendar"
                        size={14}
                        color={theme.semanticColors.warning}
                        style={{ marginBottom: 2 }}
                    />
                    <Text
                        variant="labelSmall"
                        style={{ color: theme.semanticColors.warning }}
                    >
                        {formatDate(order.metadata.created_at)}
                    </Text>
                </View>
            </View>

            {/* Items Preview */}
            <View style={{ paddingHorizontal: theme.spacing.md }}>
                <Text
                    variant="labelSmall"
                    style={{
                        color: theme.colors.onSurfaceVariant,
                        marginBottom: theme.spacing.sm,
                    }}
                >
                    Items Preview
                </Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                    {displayItems.map((item) => (
                        <View
                            key={item.id}
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 8,
                                overflow: "hidden",
                                backgroundColor: "#f5f5f5",
                                marginRight: 6,
                                marginBottom: 6,
                            }}
                        >
                            <Image
                                source={{ uri: item.product_image }}
                                style={{ width: 40, height: 40 }}
                                resizeMode="cover"
                            />
                            {item.quantity > 1 && (
                                <View
                                    style={{
                                        position: "absolute",
                                        top: -2,
                                        right: -2,
                                        backgroundColor: theme.colors.primary,
                                        borderRadius: 50,
                                        width: 14,
                                        height: 14,
                                        justifyContent: "center",
                                        alignItems: "center",
                                        borderWidth: 1,
                                        borderColor: theme.colors.surface,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 8,
                                            color: theme.colors.onPrimary,
                                            fontWeight: "600",
                                        }}
                                    >
                                        {item.quantity}
                                    </Text>
                                </View>
                            )}
                        </View>
                    ))}
                    {remainingItems > 0 && (
                        <View
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 8,
                                borderWidth: 1,
                                borderColor: theme.colors.outlineVariant,
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 10,
                                    color: theme.colors.onSurfaceVariant,
                                    fontWeight: "600",
                                }}
                            >
                                +{remainingItems}
                            </Text>
                        </View>
                    )}
                </View>
            </View>

            {/* Action Buttons */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: theme.spacing.md,
                }}
            >
                <Button
                    mode="outlined"
                    style={{ flex: 1, marginRight: theme.spacing.sm }}
                    textColor={theme.semanticColors.success}
                    onPress={(e) => {
                        e.stopPropagation();
                        handleVisitStore();
                    }}
                >
                    Visit Store
                </Button>
                <Button
                    mode="outlined"
                    style={{ flex: 1 }}
                    textColor={theme.semanticColors.warning}
                    onPress={(e) => {
                        e.stopPropagation();
                        handleRateOrder();
                    }}
                >
                    Rate Order
                </Button>
            </View>
        </TouchableOpacity>
    );
};

export default OrderCard;
