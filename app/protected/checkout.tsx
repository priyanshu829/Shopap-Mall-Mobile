import CheckoutItems from "@/components/Checkout/CheckoutItems";
import CheckoutSummary from "@/components/Checkout/CheckoutSummary";
import DeliverySection from "@/components/Checkout/DeliverySection";
import PaymentSection from "@/components/Checkout/PaymentSection";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import api from "@/lib/api";
import {
    selectors as customerSelectors,
    setLoginModal,
} from "@/redux/slice/customerSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { StoreCart } from "@/types/cart";
import { DeliveryType, PaymentMethod } from "@/types/checkout";
import { Address } from "@/types/customer";
import { StoreDetail } from "@/types/store";

export default function CheckoutScreen() {
    const dispatch = useDispatch<AppDispatch>();
    const theme = useAppTheme();
    const router = useRouter();
    const { store: storeId, location: locationId } =
        useLocalSearchParams<{ store: string; location: string }>();

    const { fetchCart } = useCart();

    // Delivery
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
    const [selectedDelivery, setSelectedDelivery] = useState<DeliveryType | null>(
        DeliveryType.InStorePickup
    );
    const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(
        null
    );
    const [orderNotes, setOrderNotes] = useState("");
    const [loading, setLoading] = useState(false);

    const [usePoints, setUsePoints] = useState(false);
    const [storeDetails, setStoreDetails] = useState<StoreDetail | null>(null);

    // Redux selectors
    const cartState = useSelector((state: RootState) => state.cart);
    const cart = cartState?.cart;
    const isAuthenticated = useSelector(
        (state: RootState) => state.customer?.isAuthenticated
    );
    const customerPoints = useSelector(customerSelectors.selectCustomerPoints);

    const [orderPlaced, setOrderPlaced] = useState(false);
    const orderPlacedRef = useRef(false);

    // Snackbar for notifications
    const [snackbar, setSnackbar] = useState<{ visible: boolean; msg: string }>({
        visible: false,
        msg: "",
    });

    // Find specific store cart
    const storeCart = cart?.store_carts.find(
        (sc: StoreCart) => sc.store_id === storeId && sc.location_id === locationId
    );

    const fetchStoreDetails = async (storeDomain: string) => {
        try {
            const response = await api.get(`/store/${storeDomain}`);
            setStoreDetails(response);
        } catch (e) {
            setSnackbar({ visible: true, msg: "Failed to fetch store details" });
        }
    };

    useEffect(() => {
        if (orderPlaced || orderPlacedRef.current) return;

        if (!isAuthenticated) {
            dispatch(setLoginModal(true));
            router.push("/protected/cart");
            return;
        }

        if (!storeId || !locationId || !storeCart) {
            setSnackbar({
                visible: true,
                msg: "No store or location selected for checkout.",
            });
            router.push("/protected/cart");
            return;
        }

        fetchStoreDetails(storeCart.store_domain);
    }, [isAuthenticated, storeId, locationId, storeCart]);

    // Points discount
    const calculatePointsDiscount = () => {
        if (!usePoints || !customerPoints || !storeCart) return 0;
        const maxPointsUsable = Math.min(
            customerPoints.available_points,
            Math.floor(storeCart.total * 0.5)
        );
        return maxPointsUsable;
    };

    // Delivery charge
    const getDeliveryCharge = () => {
        if (!selectedDelivery || !storeDetails?.store_settings?.delivery_settings)
            return 0;

        const settings = storeDetails.store_settings.delivery_settings;
        switch (selectedDelivery) {
            case DeliveryType.ExpressDelivery:
                return settings.express_delivery_charge || 0;
            case DeliveryType.NormalDelivery:
                return settings.order_delivery_charge || 0;
            case DeliveryType.InStorePickup:
            default:
                return 0;
        }
    };

    // Final total
    const getFinalTotal = () => {
        if (!storeCart) return 0;
        const pointsDiscount = calculatePointsDiscount();
        const deliveryCharge = getDeliveryCharge();
        const subtotalAfterPoints = Math.max(0, storeCart.total - pointsDiscount);
        return subtotalAfterPoints + deliveryCharge;
    };

    // Add more products
    const handleAddMore = () => {
        if (storeCart?.store_domain) {
            router.push(`/store/${storeCart.store_domain}?location=${locationId}`);
        }
    };

    const requiresAddress =
        selectedDelivery === DeliveryType.ExpressDelivery ||
        selectedDelivery === DeliveryType.NormalDelivery;

    // Place order
    const handlePlaceOrder = async () => {
        if (!selectedDelivery) {
            setSnackbar({
                visible: true,
                msg: "Please select a delivery option.",
            });
            return;
        }

        if (requiresAddress && !selectedAddress) {
            setSnackbar({
                visible: true,
                msg: "Please select a delivery address.",
            });
            return;
        }

        if (!selectedPayment) {
            setSnackbar({
                visible: true,
                msg: "Please select a payment method.",
            });
            return;
        }

        if (!storeCart) {
            setSnackbar({
                visible: true,
                msg: "No items found in cart.",
            });
            return;
        }

        setLoading(true);
        try {
            const orderData = {
                store_cart_id: storeCart.id,
                payment_method: selectedPayment,
                use_points: usePoints,
                points_discount: calculatePointsDiscount(),
                delivery_type: selectedDelivery,
                delivery_address: requiresAddress ? selectedAddress : null,
                delivery_charge: getDeliveryCharge(),
                order_notes: orderNotes,
            };

            const response = await api.post("/order", orderData);
            if (response.order_id) {
                setOrderPlaced(true);
                orderPlacedRef.current = true;

                router.replace("/protected/orders");

                setTimeout(() => {
                    fetchCart();
                }, 1000);
            }
        } catch (error) {
            console.error("Order placement failed:", error);
            setSnackbar({
                visible: true,
                msg: "Failed to place order. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    // Show loader if no cart yet
    if (!storeCart && !orderPlaced) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" />
                <Text>Loading checkout...</Text>
            </View>
        );
    }

    if (orderPlaced && !storeCart) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" />
                <Text>Order placed successfully! Redirecting...</Text>
            </View>
        );
    }

    const canPlaceOrder =
        selectedDelivery &&
        selectedPayment &&
        (requiresAddress ? selectedAddress : true);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            {/* <CheckoutHeader storeCart={storeCart} onBack={onBack} /> */}

            {/* Scrollable content */}
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: theme.spacing.md, paddingBottom: 200 }}
                showsVerticalScrollIndicator={false}
            >
                <CheckoutItems storeCart={storeCart} onAddMore={handleAddMore} />

                <DeliverySection
                    deliverySettings={storeDetails?.store_settings.delivery_settings || null}
                    selectedDelivery={selectedDelivery}
                    onDeliverySelect={setSelectedDelivery}
                    selectedAddress={selectedAddress}
                    setSelectedAddress={setSelectedAddress}
                />

                <PaymentSection
                    selectedPayment={selectedPayment}
                    onPaymentSelect={setSelectedPayment}
                    orderNotes={orderNotes}
                    onOrderNotesChange={setOrderNotes}
                    selectedDelivery={selectedDelivery}
                />

                {storeCart && (
                    <CheckoutSummary
                        storeCart={storeCart}
                        usePoints={usePoints}
                        onUsePointsChange={setUsePoints}
                        customerPoints={customerPoints ?? undefined}
                        pointsDiscount={calculatePointsDiscount()}
                        selectedDelivery={selectedDelivery}
                        deliverySettings={
                            storeDetails?.store_settings?.delivery_settings || null
                        }
                    />
                )}
            </ScrollView>

            {/* Fixed bottom CTA */}
            <View style={[styles.bottomBar, { borderTopColor: theme.colors.outline }]}>
                {/* Price Summary */}
                <View
                    style={[
                        styles.priceSummary,
                        {
                            backgroundColor: theme.semanticColors.infoContainer,
                            borderRadius: theme.borderRadius.large,
                        },
                    ]}
                >
                    <View>
                        <Text style={{ fontSize: 14, color: theme.colors.onSurfaceVariant }}>
                            Total Amount
                        </Text>
                        <Text
                            style={{
                                fontSize: 20,
                                fontWeight: "700",
                                color: theme.semanticColors.info,
                                lineHeight: 24,
                            }}
                        >
                            ₹{getFinalTotal().toLocaleString()}
                        </Text>
                    </View>

                    <View style={{ alignItems: "flex-end" }}>
                        <Text style={{ fontSize: 12, color: theme.colors.onSurfaceVariant }}>
                            {storeCart?.total_items} items
                        </Text>
                        {selectedDelivery && (
                            <Text
                                style={{
                                    fontSize: 11,
                                    color: theme.semanticColors.info,
                                    marginTop: 2,
                                }}
                            >
                                {selectedDelivery === DeliveryType.InStorePickup
                                    ? "Pickup"
                                    : selectedDelivery === DeliveryType.ExpressDelivery
                                        ? "Express"
                                        : "Standard"}
                            </Text>
                        )}
                    </View>
                </View>

                <Button
                    mode="contained"
                    onPress={handlePlaceOrder}
                    loading={loading}
                    disabled={!canPlaceOrder}
                    style={[
                        styles.placeOrderBtn,
                        {
                            borderRadius: theme.borderRadius.large,
                            backgroundColor: !canPlaceOrder
                                ? theme.colors.surfaceVariant
                                : theme.utilityColors.checkoutPrimary,
                        },
                    ]}
                    labelStyle={{ fontSize: 16, fontWeight: "600" }}
                    contentStyle={{ height: 52 }}
                >
                    {loading ? "Placing Order..." : "Place Order"}
                </Button>

                {!canPlaceOrder && (
                    <Text
                        style={{
                            fontSize: 12,
                            color: '#ad6800',
                            textAlign: "center",
                            marginTop: theme.spacing.sm,
                        }}
                    >
                        {!selectedDelivery
                            ? "Select delivery option to continue"
                            : !selectedPayment
                                ? "Select payment method to continue"
                                : requiresAddress && !selectedAddress
                                    ? "Select delivery address to continue"
                                    : "Complete all fields to continue"}
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    summaryCard: {
        marginBottom: 80,
        borderWidth: 1,
        borderColor: "#f0f0f0",
        padding: 16,
    },
    bottomBar: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
        borderTopWidth: 1,
        backgroundColor: "#fff",
        elevation: 6,
    },
    priceSummary: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    placeOrderBtn: {
        width: "100%",
        elevation: 2,
    },
});
