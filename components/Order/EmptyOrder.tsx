// EmptyOrders.tsx
import { useAppTheme } from "@/hooks/useAppTheme";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router"; // assuming expo-router, change if using react-navigation
import React from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";

interface EmptyOrdersProps {
    onRefresh?: () => void;
}

const EmptyOrders: React.FC<EmptyOrdersProps> = ({ onRefresh }) => {
    const theme = useAppTheme();
    const router = useRouter();

    return (
        <View
            style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                padding: theme.spacing.lg,
            }}
        >
            {/* Shopping Icon */}
            <AntDesign
                name="shoppingcart"
                size={48}
                color={theme.colors.primary}
                style={{ marginBottom: theme.spacing.md }}
            />

            {/* Title */}
            <Text
                variant="titleMedium"
                style={{
                    fontWeight: "600",
                    marginBottom: theme.spacing.xs,
                    color: theme.colors.onBackground,
                }}
            >
                Your cart is empty
            </Text>

            {/* Description */}
            <Text
                variant="bodyMedium"
                style={{
                    color: theme.colors.onSurfaceVariant,
                    textAlign: "center",
                    marginBottom: theme.spacing.lg,
                }}
            >
                Add items to your cart to see them here.
            </Text>

            {/* Start Shopping Button */}
            <Button
                mode="contained"
                onPress={() => router.push("/")}
                style={{
                    borderRadius: theme.borderRadius.medium,
                    paddingHorizontal: theme.spacing.lg,
                }}
            >
                Start Shopping
            </Button>
        </View>
    );
};

export default EmptyOrders;
