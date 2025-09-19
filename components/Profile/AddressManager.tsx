import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import {
    selectors,
    updateProfile,
} from "@/redux/slice/customerSlice";
import { Address } from "@/types/customer";
import React, { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import {
    ActivityIndicator,
    Button,
    Card,
    Chip,
    Dialog,
    Divider,
    IconButton,
    Portal,
    Text,
} from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import CreateAddressDrawer from "../LocationPicker/CreateAddressDrawer";
import { AppIcon } from "../common";

const AddressManager = ({ showTitle = true }: { showTitle?: boolean }) => {
    const dispatch = useDispatch();
    const theme = useAppTheme();
    const addresses: Address[] =
        useSelector(selectors.selectCustomerAddresses) || [];
    const profile = useSelector(selectors.selectCustomerProfile);
    const loading = useSelector(selectors.selectCustomerLoading);

    const [createDrawerOpen, setCreateDrawerOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    const [actionLoading, setActionLoading] = useState(false);
    const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; id?: string }>({ open: false });

    const getAddressIcon = (type: string) => {
        switch (type?.toLowerCase()) {
            case "home":
                return "home";
            case "work":
            case "office":
                return "briefcase";
            default:
                return "map-marker";
        }
    };

    const handleAddAddress = async (newAddress: Address) => {
        try {
            setActionLoading(true);

            const addressWithId = {
                ...newAddress,
                id: newAddress.id || Date.now().toString(),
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
            setCreateDrawerOpen(false);
            setEditingAddress(null);
        } catch (error: any) {
            console.error("Failed to add address:", error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleUpdateAddress = async (updatedAddress: Address) => {
        try {
            setActionLoading(true);

            const updatedAddresses = addresses.map((addr) =>
                addr.id === updatedAddress.id ? updatedAddress : addr
            );

            const response = await api.post("/customer/update", {
                ...profile,
                addresses: updatedAddresses,
            });

            dispatch(updateProfile(response.customer));
            setCreateDrawerOpen(false);
            setEditingAddress(null);
        } catch (error: any) {
            console.error("Failed to update address:", error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleDeleteAddress = async (addressId: string) => {
        try {
            setActionLoading(true);

            const updatedAddresses = addresses.filter((addr) => addr.id !== addressId);

            const response = await api.post("/customer/update", {
                ...profile,
                addresses: updatedAddresses,
                default_address_id:
                    updatedAddresses.find((addr) => addr.is_default)?.id || "",
            });

            dispatch(updateProfile(response.customer));
        } catch (error: any) {
            console.error("Failed to delete address:", error);
        } finally {
            setActionLoading(false);
            setDeleteDialog({ open: false });
        }
    };

    const handleSetDefault = async (addressId: string) => {
        try {
            setActionLoading(true);

            const updatedAddresses = addresses.map((addr) => ({
                ...addr,
                is_default: addr.id === addressId,
            }));

            const response = await api.post("/customer/update", {
                ...profile,
                addresses: updatedAddresses,
                default_address_id: addressId,
            });

            dispatch(updateProfile(response.customer));
        } catch (error: any) {
            console.error("Failed to update default address:", error);
        } finally {
            setActionLoading(false);
        }
    };

    const handleAddressAction = (address: Address) => {
        if (editingAddress && editingAddress.id === address.id) {
            handleUpdateAddress(address);
        } else {
            handleAddAddress(address);
        }
    };

    const renderAddressCard = ({ item }: { item: Address }) => (
        <Card
            style={[
                styles.card,
                {
                    borderColor: item.is_default
                        ? theme.colors.primary
                        : theme.colors.surfaceVariant,
                    backgroundColor: item.is_default
                        ? theme.semanticColors.infoContainer
                        : theme.colors.surface,
                },
            ]}
        >
            <Card.Title
                title={item.name}
                titleStyle={{ fontWeight: "bold" }}
                left={(props) => <IconButton {...props} icon={getAddressIcon(item.type)} />}
                right={(props) =>
                    item.is_default ? (
                        <IconButton {...props} icon="star" iconColor={theme.colors.tertiary} />
                    ) : null
                }
            />
            <Card.Content>
                <Text variant="bodyMedium" style={{ marginBottom: 6 }}>
                    {item.street1}
                    {item.street2 ? `, ${item.street2}` : ""}
                    {item.city ? `, ${item.city}` : ""}
                    {item.state ? `, ${item.state}` : ""}
                    {item.postal_code ? ` - ${item.postal_code}` : ""}
                </Text>
                <Chip
                    compact
                    style={{ alignSelf: "flex-start", marginTop: 4 }}
                >
                    {item.type?.toUpperCase()}
                </Chip>
            </Card.Content>
            <Divider style={{ marginVertical: 8 }} />
            <Card.Actions style={{ justifyContent: "space-between" }}>
                {!item.is_default && (
                    <Button
                        compact
                        mode="text"
                        onPress={() => handleSetDefault(item.id!)}
                        loading={actionLoading}
                        icon="star-outline"
                    >
                        Set Default
                    </Button>
                )}
                <View style={{ flexDirection: "row" }}>
                    <IconButton
                        icon="pencil"
                        onPress={() => {
                            setEditingAddress(item);
                            setCreateDrawerOpen(true);
                        }}
                        disabled={actionLoading}
                    />
                    <IconButton
                        icon="delete"
                        iconColor={theme.colors.error}
                        onPress={() => setDeleteDialog({ open: true, id: item.id })}
                        disabled={actionLoading}
                    />
                </View>
            </Card.Actions>
        </Card>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.surface, borderRadius: theme.roundness }]}>
            {showTitle && (
                <View style={styles.header}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <AppIcon name="LOCATION" color={theme.colors.primary} />
                        <Text variant="titleMedium">Addresses</Text>
                    </View>
                    <Button
                        mode="contained"
                        onPress={() => setCreateDrawerOpen(true)}
                        style={{ borderRadius: theme.roundness }}
                        icon="plus"
                        loading={loading || actionLoading}
                    >
                        Add Address
                    </Button>
                </View>
            )}

            {loading ? (
                <ActivityIndicator style={{ marginTop: 24 }} />
            ) : addresses.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text>No addresses added yet</Text>
                    <Button
                        mode="contained"
                        onPress={() => setCreateDrawerOpen(true)}
                        icon="plus"
                        style={{ marginTop: 16, borderRadius: theme.roundness }}
                    >
                        Add Your First Address
                    </Button>
                </View>
            ) : (
                <FlatList
                    data={addresses}
                    keyExtractor={(item) => item.id!}
                    renderItem={renderAddressCard}
                    contentContainerStyle={{ paddingVertical: 8 }}
                    ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                />
            )}

            <CreateAddressDrawer
                open={createDrawerOpen}
                onClose={() => {
                    setCreateDrawerOpen(false);
                    setEditingAddress(null);
                }}
                onAddressCreated={handleAddressAction}
                existingAddresses={addresses}
                editingAddress={editingAddress}
                loading={actionLoading}
            />

            {/* Delete Confirmation Dialog */}
            <Portal>
                <Dialog visible={deleteDialog.open} onDismiss={() => setDeleteDialog({ open: false })}>
                    <Dialog.Title>Delete Address</Dialog.Title>
                    <Dialog.Content>
                        <Text>Are you sure you want to delete this address?</Text>
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button onPress={() => setDeleteDialog({ open: false })}>Cancel</Button>
                        <Button
                            onPress={() => deleteDialog.id && handleDeleteAddress(deleteDialog.id)}
                            textColor={theme.colors.error}
                        >
                            Delete
                        </Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View>
    );
};

export default AddressManager;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flex: 1
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    card: {
        borderWidth: 1.5,
        borderRadius: 12,
        elevation: 1,
    },
    emptyState: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
    },
});
