import { useAppTheme } from "@/hooks/useAppTheme";
import { DeliveryType, PaymentMethod } from "@/types/checkout";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
    Banner,
    Card,
    Chip,
    Divider,
    HelperText,
    RadioButton,
    Text,
    TextInput,
} from "react-native-paper";

interface PaymentMethodOption {
    id: PaymentMethod;
    name: string;
    icon: string; // MaterialCommunityIcons name
    description: string;
    availableFor: DeliveryType[];
    tag?: string;
    tagColor?: string;
    recommended?: boolean;
}

interface PaymentSectionProps {
    selectedPayment: PaymentMethod | null;
    onPaymentSelect: (paymentId: PaymentMethod) => void;
    orderNotes: string;
    onOrderNotesChange: (notes: string) => void;
    selectedDelivery: DeliveryType | null;
}

const paymentMethods: PaymentMethodOption[] = [
    {
        id: PaymentMethod.CashOnDelivery,
        name: "Cash on Delivery",
        icon: "cash",
        description: "Pay when your order arrives",
        availableFor: [DeliveryType.ExpressDelivery, DeliveryType.NormalDelivery],
        tag: "POPULAR",
        tagColor: "green",
    },
    {
        id: PaymentMethod.OnlinePayment,
        name: "Online Payment",
        icon: "credit-card-outline",
        description: "Secure payment via PayU gateway",
        availableFor: [
            DeliveryType.InStorePickup,
            DeliveryType.ExpressDelivery,
            DeliveryType.NormalDelivery,
        ],
        tag: "SECURE",
        tagColor: "blue",
        recommended: true,
    },
    {
        id: PaymentMethod.UpiLinks,
        name: "UPI Payment",
        icon: "cellphone",
        description: "Pay via GPay, PhonePe, Paytm",
        availableFor: [
            DeliveryType.InStorePickup,
            DeliveryType.ExpressDelivery,
            DeliveryType.NormalDelivery,
        ],
        tag: "INSTANT",
        tagColor: "purple",
    },
    {
        id: PaymentMethod.Cash,
        name: "Cash at Store",
        icon: "wallet",
        description: "Pay cash when you pickup",
        availableFor: [DeliveryType.InStorePickup],
        tag: "PICKUP ONLY",
        tagColor: "orange",
    },
];

export default function PaymentSection({
    selectedPayment,
    onPaymentSelect,
    orderNotes,
    onOrderNotesChange,
    selectedDelivery,
}: PaymentSectionProps) {
    const theme = useAppTheme();

    const availablePaymentMethods = selectedDelivery
        ? paymentMethods.filter((m) => m.availableFor.includes(selectedDelivery))
        : [];

    return (
        <Card style={[styles.card, { padding: theme.spacing.md, borderRadius: theme.roundness }]}>
            {/* Header */}
            <Text variant="titleMedium" style={{ marginBottom: theme.spacing.sm }}>
                <MaterialCommunityIcons
                    name="credit-card-outline"
                    size={20}
                    color={theme.semanticColors.info}
                />{" "}
                Payment Method
            </Text>

            <Text variant="bodySmall" style={{ marginBottom: theme.spacing.md }}>
                {selectedDelivery === DeliveryType.InStorePickup
                    ? "Choose how to pay for your pickup order"
                    : "Choose your preferred payment method"}
            </Text>

            {/* Warning if no delivery selected */}
            {!selectedDelivery && (
                <Banner
                    visible
                    icon="alert-circle-outline"
                    style={{ marginBottom: theme.spacing.md }}
                >
                    Select delivery option first. Payment methods will appear after choosing your delivery preference.
                </Banner>
            )}

            {selectedDelivery && availablePaymentMethods.length > 0 && (
                <RadioButton.Group
                    onValueChange={(val) => onPaymentSelect(val as PaymentMethod)}
                    value={selectedPayment ?? undefined}
                >
                    {availablePaymentMethods.map((method) => {
                        const selected = selectedPayment === method.id;
                        return (
                            <Card
                                key={method.id}
                                mode="outlined"
                                style={[
                                    styles.methodCard,
                                    {
                                        borderColor: selected
                                            ? theme.semanticColors.info
                                            : theme.colors.outline,
                                        backgroundColor: selected
                                            ? theme.semanticColors.infoContainer
                                            : theme.colors.surface,
                                    },
                                ]}
                                onPress={() => onPaymentSelect(method.id)}
                            >
                                <View style={styles.methodRow}>
                                    <MaterialCommunityIcons
                                        name={method.icon}
                                        size={28}
                                        color={selected ? theme.semanticColors.info : theme.colors.onSurface}
                                        style={{ marginRight: theme.spacing.sm }}
                                    />
                                    <View style={{ flex: 1 }}>
                                        <View style={styles.methodTitleRow}>
                                            <Text
                                                variant="bodyLarge"
                                                style={{
                                                    color: selected
                                                        ? theme.semanticColors.info
                                                        : theme.colors.onSurface,
                                                }}
                                            >
                                                {method.name}
                                            </Text>
                                            {method.tag && (
                                                <Chip
                                                    mode="outlined"
                                                    compact
                                                    style={{
                                                        marginLeft: theme.spacing.md,
                                                        borderRadius: theme.borderRadius.small, // smaller radius
                                                        paddingVertical: 0,                     // tighten top/bottom
                                                    }}
                                                    textStyle={{
                                                        fontSize: 10,
                                                        lineHeight: 14,                         // keeps text centered vertically
                                                        paddingVertical: 0,
                                                    }}
                                                >
                                                    {method.tag}
                                                </Chip>

                                            )}
                                        </View>
                                        <Text
                                            variant="bodySmall"
                                            style={{ color: theme.colors.onSurfaceVariant }}
                                        >
                                            {method.description}
                                        </Text>
                                    </View>

                                    {/* Force Radio to use info color */}
                                    <RadioButton value={method.id} color={theme.semanticColors.info} />
                                </View>

                                {method.recommended && (
                                    <Chip
                                        compact
                                        style={[
                                            styles.recommendedChip,
                                            { backgroundColor: theme.utilityColors.verified },
                                        ]}
                                        textStyle={{ fontSize: 10, color: "white" }}
                                    >
                                        RECOMMENDED
                                    </Chip>
                                )}
                            </Card>
                        );
                    })}
                </RadioButton.Group>
            )}


            {/* Alerts based on payment type */}
            {selectedDelivery === DeliveryType.InStorePickup &&
                selectedPayment === PaymentMethod.Cash && (
                    <Banner visible icon="cash" style={styles.infoBanner}>
                        💰 Cash payment at store. Please bring exact change or be prepared for change at the counter.
                    </Banner>
                )}

            {selectedPayment === PaymentMethod.CashOnDelivery && (
                <Banner visible icon="cash" style={styles.infoBanner}>
                    💵 Cash on Delivery. Please keep exact change ready. COD charges may apply as per delivery partner policy.
                </Banner>
            )}

            {selectedPayment === PaymentMethod.OnlinePayment && (
                <Banner visible icon="shield-lock" style={styles.successBanner}>
                    🔒 Secure Online Payment. Your payment is protected and processed through PayU gateway.
                </Banner>
            )}

            <Divider style={{ marginVertical: theme.spacing.md }} />

            {/* Order Notes */}
            <Text variant="bodyMedium" style={{ marginBottom: theme.spacing.xs }}>
                📝 Order Notes (Optional)
            </Text>
            <HelperText type="info">
                Any special instructions for your order
            </HelperText>

            <TextInput
                mode="outlined"
                multiline
                numberOfLines={3}
                value={orderNotes}
                onChangeText={onOrderNotesChange}
                placeholder={
                    selectedDelivery === DeliveryType.InStorePickup
                        ? "e.g., 'Call when ready', 'Preferred pickup time 2–4 PM'"
                        : "e.g., 'Ring the doorbell', 'Leave at door', 'Call before delivery'"
                }
                maxLength={200}
                style={{
                    fontSize: 14,
                    lineHeight: 20,
                    paddingVertical: 6
                }}
                placeholderTextColor={theme.colors.onSurfaceVariant}
                outlineStyle={{
                    borderRadius: theme.borderRadius.medium,
                    borderWidth: 1,
                }}
                theme={{
                    colors: {
                        primary: theme.colors.primary, // focused border
                        outline: theme.colors.outline, // unfocused border
                        onSurfaceVariant: theme.colors.onSurfaceVariant, // placeholder + helper
                    },
                }}
            />
            <HelperText type="info">{orderNotes.length}/200</HelperText>

            {/* Trust indicators */}
            {selectedPayment && (
                <View style={styles.trustRow}>
                    <Text style={styles.trustText}>🔒 Secure</Text>
                    <Text style={styles.trustText}>⚡ Fast Processing</Text>
                    <Text style={styles.trustText}>🛡️ Protected</Text>
                </View>
            )}
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 16
    },
    methodCard: {
        marginBottom: 12,
        borderRadius: 12,
        overflow: "hidden",
    },
    methodRow: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
    },
    methodTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 2,
    },
    recommendedChip: {
        position: "absolute",
        top: -8,
        zIndex: 1,
        right: -6,
    },
    infoBanner: {
        marginVertical: 12,
        borderRadius: 8,
    },
    successBanner: {
        marginVertical: 12,
        borderRadius: 8,
    },
    trustRow: {
        marginTop: 16,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    trustText: {
        fontSize: 12,
        color: "#4CAF50",
        fontWeight: "500",
    },
});
