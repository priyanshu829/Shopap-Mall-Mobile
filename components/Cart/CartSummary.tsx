import { useAppTheme } from "@/hooks/useAppTheme";
import { CustomerCart } from "@/types/cart";
import React from "react";
import { View } from "react-native";
import { Card, Text } from "react-native-paper";

interface CartSummaryProps {
    cart: CustomerCart;
    totalItems: number;
}

export default function CartSummary({ cart, totalItems }: CartSummaryProps) {
    const theme = useAppTheme();

    return (
        <Card
            style={{
                borderRadius: theme.spacing.md,
                marginBottom: 24,
                backgroundColor: theme.colors.surface,
                shadowColor: theme.colors.primary,
                shadowOpacity: 0.08,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 2 },
            }}
        >
            <Card.Content
                style={{ paddingVertical: 20, flexDirection: "row", justifyContent: "space-between" }}
            >
                <View>
                    <Text
                        style={{
                            fontSize: 14,
                            color: theme.semanticColors.success,
                            // fontWeight: "500",
                        }}
                    >
                        {cart.total_stores} Store{cart.total_stores > 1 ? "s" : ""} • {totalItems} Item
                        {totalItems > 1 ? "s" : ""}
                    </Text>
                    <Text style={{ fontSize: 12, color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                        Ready for checkout
                    </Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                    <Text style={{ fontSize: 12, color: theme.colors.onSurfaceVariant }}>
                        Total Amount
                    </Text>
                    <Text
                        style={{
                            fontSize: 24,
                            fontWeight: "600",
                            color: theme.semanticColors.info,
                        }}
                    >
                        ₹{cart.total_amount.toLocaleString()}
                    </Text>
                </View>
            </Card.Content>
        </Card>
    );
}
