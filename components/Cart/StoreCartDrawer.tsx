import { useAppTheme } from "@/hooks/useAppTheme";
import { CartItem as CartItemType, StoreCart } from "@/types/cart";
import React, { useEffect } from "react";
import { Dimensions, ScrollView, StyleSheet, View } from "react-native";
import Modal from "react-native-modal";
import { Button, Divider, Text } from "react-native-paper";
import { AppIcon } from "../common";
import CartItem from "./CartItem";

const { height } = Dimensions.get("window");

interface StoreCartDrawerProps {
    visible: boolean;
    storeCart: StoreCart | null;
    cartLoading: boolean;
    onClose: () => void;
    onCheckout: (storeId: string, locationId: string) => void;
    onUpdateQuantity: (item: CartItemType, quantity: number) => void;
}

const capitalizeWords = (str: string) =>
    str.replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

export default function StoreCartDrawer({
    visible,
    storeCart,
    cartLoading,
    onClose,
    onCheckout,
    onUpdateQuantity,
}: StoreCartDrawerProps) {
    const theme = useAppTheme();

    // Auto close if cart cleared
    useEffect(() => {
        if (!storeCart && visible) {
            onClose();
        }
    }, [storeCart, visible]);

    if (!storeCart) return null;

    return (
        <Modal
            isVisible={visible}
            onBackdropPress={onClose}
            onBackButtonPress={onClose}
            style={styles.modal}
            backdropOpacity={0.3}
        >
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: theme.colors.surface,
                        borderTopLeftRadius: theme.roundness * 2,
                        borderTopRightRadius: theme.roundness * 2,
                    },
                ]}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={[styles.iconBox, { backgroundColor: theme.colors.primary }]}>
                        <AppIcon size="LARGE" name="STORE" color={theme.colors.onPrimary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text variant="titleMedium" style={{ fontWeight: "700" }}>
                            {capitalizeWords(storeCart.store_name)}
                        </Text>
                        <Text variant="bodySmall" style={{ color: theme.colors.secondary }}>
                            {capitalizeWords(storeCart.location_name)}
                        </Text>
                    </View>
                </View>

                <Divider />

                {/* Items list */}
                <ScrollView
                    style={{ flex: 1, padding: theme.spacing.md }}
                    contentContainerStyle={{ paddingBottom: theme.spacing.lg }}
                >
                    {storeCart.items.map(item => (
                        <CartItem
                            key={item.id}
                            item={item}
                            cartLoading={cartLoading}
                            onUpdateQuantity={onUpdateQuantity}
                        />
                    ))}
                </ScrollView>

                {/* Footer */}
                <View style={[styles.footer, { borderColor: theme.colors.outlineVariant }]}>
                    <View style={styles.row}>
                        <Text>Items ({storeCart.items.length})</Text>
                        <Text style={{ fontWeight: "600" }}>₹{storeCart.sub_total.toLocaleString()}</Text>
                    </View>

                    {storeCart.total_tax_amount > 0 && (
                        <View style={styles.row}>
                            <Text>Tax & charges</Text>
                            <Text style={{ color: theme.semanticColors.warning, fontWeight: "600" }}>
                                ₹{storeCart.total_tax_amount.toLocaleString()}
                            </Text>
                        </View>
                    )}

                    <Divider style={{ marginVertical: theme.spacing.sm }} />

                    <View style={styles.row}>
                        <Text style={{ fontWeight: "700", fontSize: 18 }}>Total</Text>
                        <Text
                            style={{
                                fontWeight: "700",
                                fontSize: 20,
                                color: theme.colors.primary,
                            }}
                        >
                            ₹{storeCart.total.toLocaleString()}
                        </Text>
                    </View>

                    <Button
                        mode="contained"
                        loading={cartLoading}
                        onPress={() => onCheckout(storeCart.store_id, storeCart.location_id)}
                        style={{
                            marginTop: theme.spacing.md,
                            borderRadius: theme.borderRadius.large,
                            height: 56,
                            justifyContent: "center",
                        }}
                        labelStyle={{ fontSize: 16, fontWeight: "700" }}
                    >
                        Proceed to Checkout
                    </Button>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modal: {
        justifyContent: "flex-end",
        margin: 0,
    },
    container: {
        height: height * 0.8, // 80% of screen
        overflow: "hidden",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        marginRight: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 4,
    },
});
