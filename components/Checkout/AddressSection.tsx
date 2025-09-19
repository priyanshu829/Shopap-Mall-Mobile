import { useAppTheme } from "@/hooks/useAppTheme"; // <- your custom hook
import { Address } from "@/types/customer";
import React from "react";
import { View } from "react-native";
import { Button, Card, Chip, Text } from "react-native-paper";
import { AppIcon } from "../common";

interface AddressSectionProps {
    selectedAddress: Address | null;
    addresses: Address[];
    onSelectAddress: () => void;
}

export default function AddressSection({
    selectedAddress,
    addresses,
    onSelectAddress,
}: AddressSectionProps) {
    const theme = useAppTheme();

    return (
        <Card
            mode="outlined"
            style={{
                marginBottom: theme.spacing.md,
                borderRadius: theme.borderRadius.large,
                borderColor: theme.colors.outlineVariant,
            }}
        >
            {/* Header */}
            <Card.Title
                title="Delivery Address"
                titleStyle={{
                    fontWeight: "600",
                    fontSize: 16,
                    color: theme.colors.onSurface,
                }}
                left={() => (
                    <AppIcon
                        name="LOCATION"
                        color={theme.semanticColors.info}
                    />
                )}
                style={{
                    borderBottomWidth: 1,
                    borderBottomColor: theme.colors.outlineVariant,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.sm,
                }}
            />

            {/* Content */}
            <Card.Content style={{ padding: theme.spacing.md }}>
                {selectedAddress ? (
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                        {/* Address Info */}
                        <View style={{ flex: 1, marginRight: theme.spacing.sm }}>
                            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.xs }}>
                                <Text
                                    variant="bodyLarge"
                                    style={{ fontWeight: "600", color: theme.colors.onSurface }}
                                >
                                    {selectedAddress.name}
                                </Text>
                                {selectedAddress.is_default && (
                                    <Chip
                                        mode="outlined"
                                        compact
                                        style={{
                                            marginLeft: theme.spacing.xs,
                                            borderRadius: theme.roundness,
                                            backgroundColor: theme.semanticColors.infoContainer,
                                            borderColor: theme.semanticColors.info,
                                        }}
                                        textStyle={{
                                            fontSize: 10,
                                            color: theme.semanticColors.info,
                                            paddingVertical: 0,
                                        }}
                                    >
                                        Default
                                    </Chip>
                                )}
                            </View>

                            {/* Address lines */}
                            {selectedAddress.street1 && (
                                <Text variant="bodyMedium" style={{ marginBottom: 2 }}>
                                    {selectedAddress.street1}
                                </Text>
                            )}
                            {selectedAddress.street2 && (
                                <Text variant="bodyMedium" style={{ marginBottom: 2 }}>
                                    {selectedAddress.street2}
                                </Text>
                            )}
                            {selectedAddress.formatted_address && (
                                <Text variant="bodyMedium" style={{ marginBottom: 2 }}>
                                    {selectedAddress.formatted_address}
                                </Text>
                            )}
                            <Text variant="bodyMedium" style={{ marginBottom: 2 }}>
                                {selectedAddress.city}, {selectedAddress.state} -{" "}
                                {selectedAddress.postal_code}
                            </Text>
                            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                                {selectedAddress.country}
                            </Text>
                        </View>

                        {/* Change Button */}
                        <Button
                            mode="outlined"
                            onPress={onSelectAddress}
                            icon="pencil"
                            style={{
                                borderRadius: theme.borderRadius.medium,
                                alignSelf: "flex-start",
                            }}
                            labelStyle={{ fontSize: 13 }}
                        >
                            Change
                        </Button>
                    </View>
                ) : (
                    <View
                        style={{
                            alignItems: "center",
                            justifyContent: "center",
                            paddingVertical: theme.spacing.lg,
                        }}
                    >
                        <AppIcon
                            name="LOCATION"
                            size={42}
                            color={theme.colors.outline}
                            style={{ marginBottom: theme.spacing.sm }}
                        />
                        <Text
                            variant="titleSmall"
                            style={{ color: theme.colors.onSurfaceVariant, marginBottom: theme.spacing.xs }}
                        >
                            No Address Selected
                        </Text>
                        <Text
                            variant="bodySmall"
                            style={{ color: theme.colors.onSurfaceVariant, marginBottom: theme.spacing.md }}
                        >
                            Choose a delivery address to continue
                        </Text>
                        <Button
                            mode="contained"
                            icon="plus"
                            onPress={onSelectAddress}
                            style={{
                                borderRadius: theme.borderRadius.medium,
                            }}
                            labelStyle={{ fontSize: 14 }}
                        >
                            Select Address
                        </Button>
                    </View>
                )}
            </Card.Content>

            {/* Footer info (saved addresses count) */}
            {addresses.length > 0 && (
                <View
                    style={{
                        borderTopWidth: 1,
                        borderTopColor: theme.colors.outlineVariant,
                        padding: theme.spacing.md,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <AppIcon
                            name="information"
                            size={18}
                            color={theme.semanticColors.info}
                            style={{ marginRight: theme.spacing.xs }}
                        />
                        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                            You have {addresses.length} saved address
                            {addresses.length > 1 ? "es" : ""} available
                        </Text>
                    </View>
                    <Button mode="text" onPress={onSelectAddress} labelStyle={{ fontSize: 13 }}>
                        View All
                    </Button>
                </View>
            )}
        </Card>
    );
}
