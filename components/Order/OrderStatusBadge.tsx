// OrderStatusBadge.tsx
import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { Chip } from "react-native-paper";

interface OrderStatusBadgeProps {
    status: string;
}

const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status }) => {
    const theme = useAppTheme();

    const getStatusConfig = (status: string) => {
        switch (status.toLowerCase()) {
            case "pending":
                return { color: theme.semanticColors.warning, label: "Pending" };
            case "confirmed":
                return { color: theme.colors.primary, label: "Confirmed" };
            case "preparing":
                return { color: theme.utilityColors.checkoutPrimary, label: "Preparing" };
            case "ready":
                return { color: "#9C27B0", label: "Ready" }; // purple
            case "out_for_delivery":
                return { color: theme.utilityColors.expressDelivery, label: "Out for Delivery" };
            case "delivered":
                return { color: theme.semanticColors.success, label: "Delivered" };
            case "cancelled":
                return { color: theme.semanticColors.error, label: "Cancelled" };
            default:
                return { color: theme.colors.outline, label: status };
        }
    };

    const config = getStatusConfig(status);

    return (
        <Chip
            mode="outlined"
            style={{
                height: 26,
                borderRadius: 16,
                borderColor: config.color,
                backgroundColor: "transparent",
            }}
            textStyle={{
                color: config.color,
                fontSize: 12,
                fontWeight: "500",
            }}
        >
            {config.label}
        </Chip>
    );
};

export default OrderStatusBadge;
