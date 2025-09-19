// CreateAddressDrawer.tsx
import { useAppTheme } from '@/hooks/useAppTheme'
import { Address } from '@/types/customer'
import React, { useEffect, useState } from 'react'
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native'
import {
    Button,
    Divider,
    HelperText,
    IconButton,
    Text,
    TextInput
} from 'react-native-paper'
import { AppIcon } from '../common'
import LocationPicker from './LocationPicker'; // you should implement a mobile version too

interface CreateAddressDrawerProps {
    open: boolean
    onClose: () => void
    onAddressCreated: (address: Address) => void
    existingAddresses?: Address[]
    editingAddress?: Address | null
    loading?: boolean
}

const CreateAddressDrawer: React.FC<CreateAddressDrawerProps> = ({
    open,
    onClose,
    onAddressCreated,
    existingAddresses = [],
    editingAddress = null,
    loading = false,
}) => {
    const theme = useAppTheme()
    const [form, setForm] = useState<any>({})
    const [isLocationPickerOpen, setLocationPickerOpen] = useState(false)
    const [selectedLocation, setSelectedLocation] = useState<any | null>(null)

    // Populate form when editing
    useEffect(() => {
        if (editingAddress && open) {
            setForm({
                name: editingAddress.name,
                type: editingAddress.type,
                formatted_address: editingAddress.formatted_address,
                street1: editingAddress.street1,
                street2: editingAddress.street2,
                city: editingAddress.city,
                state: editingAddress.state,
                postal_code: editingAddress.postal_code,
                country: editingAddress.country,
                latitude: editingAddress.latitude,
                longitude: editingAddress.longitude,
            })
            if (editingAddress.latitude && editingAddress.longitude) {
                setSelectedLocation({
                    latitude: editingAddress.latitude,
                    longitude: editingAddress.longitude,
                    formatted_address: editingAddress.formatted_address,
                })
            }
        } else if (open && !editingAddress) {
            setForm({})
            setSelectedLocation(null)
        }
    }, [editingAddress, open])

    const handleChange = (field: string, value: string) => {
        setForm((prev: any) => ({ ...prev, [field]: value }))
    }

    const handleLocationSelect = (location: any) => {
        if (!location) return
        setForm({
            ...form,
            formatted_address: location.formattedAddress,
            latitude: location.latitude,
            longitude: location.longitude,
            postal_code: location.zip,
            city: location.city,
            state: location.state,
            country: location.country,
            street1: location.street1 || location.vicinity,
            street2: location.street2,
        })
        setSelectedLocation(location)
        setLocationPickerOpen(false)
    }

    const handleSubmit = () => {
        if (!form.name || !form.type || !form.street1 || !form.city) {
            return // You can show snackbar/toast
        }
        const addressData: Address = {
            id: editingAddress?.id || '',
            type: form.type,
            name: form.name,
            formatted_address: form.formatted_address || `${form.street1}, ${form.city}`,
            street1: form.street1,
            street2: form.street2,
            city: form.city,
            state: form.state,
            country: form.country || 'India',
            postal_code: form.postal_code,
            latitude: selectedLocation?.latitude || form.latitude,
            longitude: selectedLocation?.longitude || form.longitude,
            is_default: editingAddress?.is_default || false,
        }
        onAddressCreated(addressData)
    }

    const handleClose = () => {
        setForm({})
        setSelectedLocation(null)
        onClose()
    }

    return (
        <Modal
            visible={open}
            transparent
            animationType="slide"
            onRequestClose={handleClose}
        >
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <View style={styles.backdrop}>
                    <TouchableOpacity style={styles.flex} activeOpacity={1} onPress={handleClose} />
                </View>

                <View style={styles.drawer}>
                    <View style={styles.header}>
                        <Text variant="titleLarge">
                            {editingAddress ? 'Edit Address' : 'Add New Address'}
                        </Text>
                        <IconButton icon="close" onPress={handleClose} />
                    </View>

                    <ScrollView contentContainerStyle={styles.content}>
                        {existingAddresses.length > 0 && !editingAddress && (
                            <View style={{ padding: 12, borderRadius: theme.roundness, borderWidth: 1, borderColor: theme.semanticColors.info, backgroundColor: theme.semanticColors.infoContainer, flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                                <AppIcon name="INFO" color={theme.semanticColors.info} style={{ marginRight: 8 }} />
                                <Text style={{ color: theme.semanticColors.info }}>
                                    You have {existingAddresses.length} saved address
                                    {existingAddresses.length > 1 ? 'es' : ''}
                                </Text>
                            </View>
                        )}

                        {!selectedLocation ? (
                            <View style={styles.centerBox}>
                                <IconButton icon="map-marker" size={48} iconColor={theme.colors.primary} />
                                <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                                    Select Location
                                </Text>
                                <Text style={{ marginBottom: 20, textAlign: 'center', color: theme.colors.onSurfaceVariant }}>
                                    Choose a location on the map to get started with creating your address
                                </Text>
                                <Button
                                    mode="contained"
                                    icon="crosshairs-gps"
                                    onPress={() => setLocationPickerOpen(true)}
                                    disabled={loading}
                                    style={{ borderRadius: theme.roundness }}
                                >
                                    Select Location from Map
                                </Button>
                            </View>
                        ) : (
                            <>
                                <TextInput
                                    label="Address Label"
                                    value={form.name}
                                    onChangeText={(val) => handleChange('name', val)}
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.name}>
                                    Required
                                </HelperText>

                                <TextInput
                                    label="Address Type (home/work/other)"
                                    value={form.type}
                                    onChangeText={(val) => handleChange('type', val)}
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.type}>
                                    Required
                                </HelperText>

                                <Button
                                    mode="outlined"
                                    icon="map-marker"
                                    onPress={() => setLocationPickerOpen(true)}
                                    disabled={loading}
                                    style={{ marginVertical: 10, borderColor: theme.colors.error }}
                                    textColor={theme.colors.error}
                                >
                                    {selectedLocation ? 'Update Location from Map' : 'Select Location from Map'}
                                </Button>

                                {selectedLocation && (
                                    <Text style={{ color: theme.colors.primary, marginBottom: 12 }}>
                                        📍 {selectedLocation.formatted_address || form.formatted_address}
                                    </Text>
                                )}

                                <TextInput
                                    label="House/Flat/Building No, Street Name"
                                    value={form.street1}
                                    onChangeText={(val) => handleChange('street1', val)}
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.street1}>
                                    Required
                                </HelperText>

                                <TextInput
                                    label="Area/Locality"
                                    value={form.street2}
                                    onChangeText={(val) => handleChange('street2', val)}
                                    disabled={loading}
                                />

                                <TextInput
                                    label="City"
                                    value={form.city}
                                    onChangeText={(val) => handleChange('city', val)}
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.city}>
                                    Required
                                </HelperText>

                                <TextInput
                                    label="State"
                                    value={form.state}
                                    onChangeText={(val) => handleChange('state', val)}
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.state}>
                                    Required
                                </HelperText>

                                <TextInput
                                    label="PIN Code"
                                    value={form.postal_code}
                                    onChangeText={(val) => handleChange('postal_code', val)}
                                    maxLength={6}
                                    keyboardType="numeric"
                                    disabled={loading}
                                />
                                <HelperText type="error" visible={!form.postal_code}>
                                    Required
                                </HelperText>

                                <TextInput
                                    label="Country"
                                    value={form.country || 'India'}
                                    onChangeText={(val) => handleChange('country', val)}
                                    disabled={loading}
                                />
                            </>
                        )}
                    </ScrollView>
                    <Divider />
                    <View style={styles.footer}>
                        <Button onPress={handleClose} disabled={loading} mode='outlined' style={{ borderRadius: theme.roundness }} >
                            Cancel
                        </Button>
                        <Button mode="contained" onPress={handleSubmit} loading={loading} style={{ borderRadius: theme.roundness }}>
                            {editingAddress ? 'Update Address' : 'Save Address'}
                        </Button>
                    </View>
                </View>
            </KeyboardAvoidingView>

            <LocationPicker
                isDrawerOpen={isLocationPickerOpen}
                onSelectLocation={handleLocationSelect}
                onCancel={() => setLocationPickerOpen(false)}
            />
        </Modal>
    )
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    drawer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        maxHeight: '90%',
        paddingBottom: 16,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: '#ddd',
    },
    content: {
        padding: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        borderColor: '#ddd',
    },
    centerBox: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
    },
})

export default CreateAddressDrawer
