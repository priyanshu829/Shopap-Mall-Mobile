import { useAppTheme } from "@/hooks/useAppTheme";
import { selectors as customerSelectors } from "@/redux/slice/customerSlice";
import { DeliveryType } from "@/types/checkout";
import { Address } from "@/types/customer";
import { DeliverySettings } from "@/types/store";
import React, { useState } from "react";
import { View } from "react-native";
import {
    Card,
    Chip,
    RadioButton,
    Text
} from "react-native-paper";
import { useSelector } from "react-redux";
import { AppIcon } from "../common";
import AddressSection from "./AddressSection";
import AddressSelector from "./AddressSelector";

interface DeliverySectionProps {
    deliverySettings: DeliverySettings | null;
    selectedDelivery: DeliveryType | null;
    onDeliverySelect: (delivery: DeliveryType) => void;
    setSelectedAddress: (address: Address | null) => void;
    selectedAddress: Address | null;
}

export default function DeliverySection({
    deliverySettings,
    selectedDelivery,
    onDeliverySelect,
    setSelectedAddress,
    selectedAddress,
}: DeliverySectionProps) {
    const theme = useAppTheme();
    const addresses = useSelector(customerSelectors.selectCustomerAddresses);
    const defaultAddress = useSelector(customerSelectors.selectDefaultAddress);

    const [addressSelectorOpen, setAddressSelectorOpen] = useState(false);


    const handleAddressSelected = (address: Address) => {
        setSelectedAddress(address)
        setAddressSelectorOpen(false)
    }

    const handleDeliverySelect = (value: DeliveryType) => {
        switch (value) {
            case DeliveryType.InStorePickup:
                setSelectedAddress(null);
                break;
            case DeliveryType.ExpressDelivery:
            case DeliveryType.NormalDelivery:
                setSelectedAddress(defaultAddress ?? null);
                break;
        }
        onDeliverySelect(value);
    };

    const getDeliveryCharge = (type: DeliveryType) => {
        switch (type) {
            case DeliveryType.ExpressDelivery:
                return deliverySettings?.express_delivery_charge || 0;
            case DeliveryType.NormalDelivery:
                return deliverySettings?.order_delivery_charge || 0;
            default:
                return 0;
        }
    };

    const deliveryOptions = [
        {
            key: DeliveryType.InStorePickup,
            title: "In-Store Pickup",
            subtitle: "Pick up from store • 15-30 mins",
            icon: "STORE",
            charge: 0,
            enabled: true,
        },
        {
            key: DeliveryType.ExpressDelivery,
            title: "Express Delivery",
            subtitle: "Fast delivery • 30-60 mins",
            icon: "DELIVERY_OUTLINE",
            charge: getDeliveryCharge(DeliveryType.ExpressDelivery),
            enabled: deliverySettings?.allow_express_delivery,
        },
        {
            key: DeliveryType.NormalDelivery,
            title: "Normal Delivery",
            subtitle: "Standard delivery • 1-2 hours",
            icon: "DELIVERY_OUTLINE",
            charge: getDeliveryCharge(DeliveryType.NormalDelivery),
            enabled: deliverySettings?.allow_order_delivery,
        },
    ].filter((option) => option.enabled);

    return (
        <>
            <Card
                style={{
                    marginBottom: theme.spacing.md,
                    borderRadius: theme.borderRadius.large,
                }}
            >
                <Card.Content>
                    <View style={{ marginBottom: theme.spacing.md, }}>
                        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.xs }}>
                            <AppIcon
                                name={"CLOCK_OUTLINE"}
                                color={theme.semanticColors.info}
                                style={{ marginRight: theme.spacing.sm }}
                            />
                            <Text
                                variant="titleMedium"
                                style={{
                                    fontWeight: "700",
                                    marginBottom: theme.spacing.xs,
                                }}
                            >
                                Delivery Options
                            </Text>
                        </View>
                        <Text variant="bodySmall" style={{ color: theme.colors.outline }}>
                            Choose how you want to receive your order
                        </Text>
                    </View>

                    <RadioButton.Group
                        value={selectedDelivery ?? undefined}
                        onValueChange={(val) => handleDeliverySelect(val as DeliveryType)}
                    >
                        {deliveryOptions.map((option) => {
                            const selected = selectedDelivery === option.key;
                            return (
                                <Card
                                    key={option.key}
                                    mode="outlined"
                                    style={{
                                        marginBottom: theme.spacing.sm,
                                        borderColor: selected
                                            ? theme.semanticColors.info
                                            : theme.colors.outline,
                                        backgroundColor: selected
                                            ? theme.semanticColors.infoContainer
                                            : theme.colors.surface,
                                        borderRadius: theme.borderRadius.medium,
                                    }}
                                    onPress={() => handleDeliverySelect(option.key as DeliveryType)}
                                >
                                    <View
                                        style={{
                                            flexDirection: "row",
                                            alignItems: "center",
                                            padding: theme.spacing.md,
                                        }}
                                    >
                                        {/* Icon */}
                                        <AppIcon
                                            name={option.icon}
                                            color={selected ? theme.semanticColors.info : theme.colors.onSurface}
                                            style={{ marginRight: theme.spacing.sm }}
                                        />

                                        {/* Title + Subtitle */}
                                        <View style={{ flex: 1 }}>
                                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                                <Text
                                                    variant="bodyLarge"
                                                    style={{
                                                        color: selected
                                                            ? theme.semanticColors.info
                                                            : theme.colors.onSurface,
                                                        fontWeight: "600",
                                                    }}
                                                >
                                                    {option.title}
                                                </Text>
                                                {option.tag && (
                                                    <Chip
                                                        compact
                                                        style={{ marginLeft: theme.spacing.xs }}
                                                        textStyle={{ fontSize: 10 }}
                                                    >
                                                        {option.tag}
                                                    </Chip>
                                                )}
                                            </View>
                                            <Text
                                                variant="bodySmall"
                                                style={{ color: theme.colors.onSurfaceVariant }}
                                            >
                                                {option.subtitle}
                                            </Text>
                                        </View>

                                        {/* Charge / Free */}
                                        <View style={{ marginLeft: theme.spacing.sm, alignItems: "flex-end" }}>
                                            {option.charge > 0 ? (
                                                <Text
                                                    variant="bodyMedium"
                                                    style={{
                                                        color: theme.semanticColors.info,
                                                        fontWeight: "700",
                                                    }}
                                                >
                                                    ₹{option.charge}
                                                </Text>
                                            ) : (
                                                <Text
                                                    variant="bodyMedium"
                                                    style={{
                                                        color: theme.semanticColors.success,
                                                        fontWeight: "700",
                                                    }}
                                                >
                                                    FREE
                                                </Text>
                                            )}
                                        </View>

                                        {/* Radio */}
                                        <RadioButton value={option.key} color={selected ? theme.semanticColors.info : theme.colors.onSurface} />
                                    </View>
                                </Card>
                            );
                        })}
                    </RadioButton.Group>
                    {selectedDelivery !== DeliveryType.InStorePickup && (
                        <AddressSection
                            selectedAddress={selectedAddress || null}
                            addresses={addresses || []}
                            onSelectAddress={() => setAddressSelectorOpen(true)}
                        />
                    )}
                </Card.Content>
            </Card>
            <AddressSelector
                open={addressSelectorOpen}
                onClose={() => setAddressSelectorOpen(false)}
                onAddressSelected={handleAddressSelected}
                selectedAddressId={selectedAddress?.id}
            />
        </>
    );
}
