import CreateAddressDrawer from "@/components/LocationPicker/CreateAddressDrawer";
import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { selectors, updateProfile } from "@/redux/slice/customerSlice";
import { Address } from "@/types/customer";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Modal from "react-native-modal";
import {
    Button,
    Card,
    Chip,
    IconButton,
    RadioButton,
    Snackbar,
    Text,
} from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

interface AddressSelectorProps {
    open: boolean;
    onClose: () => void;
    onAddressSelected?: (address: Address) => void;
    selectedAddressId?: string;
}

const AddressSelector: React.FC<AddressSelectorProps> = ({
    open,
    onClose,
    onAddressSelected,
    selectedAddressId,
}) => {
    const theme = useAppTheme();
    const dispatch = useDispatch();
    const addresses = useSelector(selectors.selectCustomerAddresses) ?? [];
    const profile = useSelector(selectors.selectCustomerProfile);
    const [createDrawerOpen, setCreateDrawerOpen] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<string | undefined>(
        selectedAddressId
    );
    const [actionLoading, setActionLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarType, setSnackbarType] = useState<"success" | "error">(
        "success"
    );

    const getAddressIcon = (type: string) => {
        switch (type?.toLowerCase()) {
            case "home":
                return "home";
            case "work":
            case "office":
                return "office-building";
            default:
                return "map-marker";
        }
    };

    const handleAddressSelect = (address: Address) => {
        setSelectedAddress(address.id);
        onAddressSelected?.(address);
        onClose();
    };

    const handleAddAddress = async (newAddress: Address) => {
        try {
            setActionLoading(true);

            const addressWithId = {
                ...newAddress,
                is_default: addresses.length === 0,
            };

            const updatedAddresses = [...addresses, addressWithId];

            const response = await api.post("/customer/update", {
                ...profile,
                addresses: updatedAddresses,
                default_address_id: addressWithId.is_default
                    ? addressWithId.id
                    : profile?.default_address_id,
            });

            dispatch(updateProfile(response.customer));

            // ✅ Show success snackbar
            setSnackbarMessage("Address added successfully!");
            setSnackbarType("success");
            setSnackbarVisible(true);

            setCreateDrawerOpen(false);
        } catch (error: any) {
            console.error("Failed to add address:", error);

            // ❌ Show error snackbar
            setSnackbarMessage(
                "Failed to add address: " + (error.message || "Please try again")
            );
            setSnackbarType("error");
            setSnackbarVisible(true);
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <>
            <Modal
                isVisible={open}
                onBackdropPress={onClose}
                onBackButtonPress={onClose}
                style={{ margin: 0, justifyContent: "flex-end" }}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                useNativeDriver
            >
                <View
                    style={[
                        styles.modalContainer,
                        { backgroundColor: theme.colors.surface },
                    ]}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
                            Select Address
                        </Text>
                        <IconButton icon="close" onPress={onClose} />
                    </View>

                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        {/* Add new address */}
                        <Button
                            mode="outlined"
                            icon="plus"
                            onPress={() => setCreateDrawerOpen(true)}
                            loading={loading}
                            style={[
                                styles.addButton,
                                { borderColor: theme.semanticColors.success, borderRadius: theme.roundness },
                            ]}
                            labelStyle={{ color: theme.semanticColors.success }}
                        >
                            Add new address
                        </Button>

                        {/* Saved addresses */}
                        {addresses.length > 0 ? (
                            <View style={{ marginTop: theme.spacing.md }}>
                                <Text
                                    variant="titleMedium"
                                    style={{ color: theme.colors.onSurfaceVariant }}
                                >
                                    Your saved addresses
                                </Text>

                                {addresses.map((address) => (
                                    <Card
                                        key={address.id}
                                        style={[
                                            styles.addressCard,
                                            {
                                                borderColor:
                                                    selectedAddress === address.id
                                                        ? theme.colors.primary
                                                        : theme.colors.outlineVariant,
                                                backgroundColor:
                                                    selectedAddress === address.id
                                                        ? theme.colors.primaryContainer
                                                        : theme.colors.surface,
                                            },
                                        ]}
                                        onPress={() => setSelectedAddress(address.id)}
                                    >
                                        <View style={styles.cardContent}>
                                            <IconButton
                                                icon={getAddressIcon(address.type)}
                                                size={20}
                                                iconColor={theme.colors.primary}
                                            />
                                            <View style={{ flex: 1 }}>
                                                <View
                                                    style={{
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <Text variant="titleSmall">{address.name}</Text>
                                                    {address.is_default && (
                                                        <Chip

                                                            compact
                                                            style={{ backgroundColor: theme.colors.primary }}
                                                            textStyle={{ color: theme.colors.onPrimary }}
                                                        >
                                                            Default
                                                        </Chip>
                                                    )}
                                                </View>
                                                <Text
                                                    variant="bodySmall"
                                                    style={{ color: theme.colors.onSurfaceVariant }}
                                                >
                                                    {address.formatted_address ||
                                                        `${address.street1} ${address.street2 ? ", " + address.street2 : ""
                                                        }, ${address.city}, ${address.state} - ${address.postal_code
                                                        }`}
                                                </Text>
                                            </View>
                                            <RadioButton
                                                value={address.id}
                                                status={
                                                    selectedAddress === address.id ? "checked" : "unchecked"
                                                }
                                                onPress={() => setSelectedAddress(address.id)}
                                            />
                                        </View>
                                    </Card>
                                ))}
                            </View>
                        ) : (
                            <View style={styles.emptyState}>
                                <IconButton
                                    icon="map-marker-off"
                                    size={40}
                                    iconColor={theme.colors.outline}
                                />
                                <Text
                                    variant="bodyMedium"
                                    style={{ color: theme.colors.onSurfaceVariant }}
                                >
                                    No saved addresses
                                </Text>
                            </View>
                        )}
                    </ScrollView>

                    {/* Bottom Action */}
                    {selectedAddress && (
                        <View style={styles.bottomAction}>
                            <Button
                                mode="contained"
                                onPress={() => {
                                    const address = addresses.find(
                                        (addr) => addr.id === selectedAddress
                                    );
                                    if (address) handleAddressSelect(address);
                                }}
                                style={{ borderRadius: theme.roundness }}
                            >
                                Select this address
                            </Button>
                        </View>
                    )}

                    {/* Create Address Drawer */}
                    <CreateAddressDrawer
                        open={createDrawerOpen}
                        onClose={() => setCreateDrawerOpen(false)}
                        onAddressCreated={handleAddAddress}
                        existingAddresses={addresses}
                    />
                </View>
            </Modal>

            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                style={{
                    backgroundColor:
                        snackbarType === "success"
                            ? theme.semanticColors.success
                            : theme.semanticColors.error,
                }}
            >
                <Text style={{ color: theme.colors.onPrimary }}>{snackbarMessage}</Text>
            </Snackbar>
        </>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        maxHeight: "90%", // feels like a bottom sheet
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        overflow: "hidden",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center", // aligns text + icon vertically
        padding: 16,
        borderBottomWidth: 1,
        borderColor: "#eee",
    },
    scrollContent: {
        padding: 16,
        flexGrow: 1,
    },
    addButton: {
        borderWidth: 1.5,
        marginBottom: 16,
        height: 50,
        justifyContent: "center",
    },
    addressCard: {
        marginTop: 12,
        borderWidth: 1.5,
        borderRadius: 12,
    },
    cardContent: {
        flexDirection: "row",
        alignItems: "flex-start",
        padding: 12,
        gap: 8,
    },
    bottomAction: {
        borderTopWidth: 1,
        borderColor: "#eee",
        padding: 16,
    },
    emptyState: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 40,
    },
});

export default AddressSelector;
