// LocationPicker.tsx
import { useAppTheme } from '@/hooks/useAppTheme'
import { LocationDetail } from '@/types/app'
import * as Location from 'expo-location'
import React, { useCallback, useEffect, useState } from 'react'
import {
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native'
import MapView, { Marker, Region } from 'react-native-maps'
import {
    Button,
    IconButton,
    Text,
    TextInput
} from 'react-native-paper'
import { AppIcon } from '../common'

interface LocationPickerProps {
    onSelectLocation: (location: LocationDetail | null) => void
    onCancel: () => void
    isDrawerOpen: boolean
    initialLocation?: LocationDetail
}

const LocationPicker: React.FC<LocationPickerProps> = ({
    onSelectLocation,
    onCancel,
    isDrawerOpen,
    initialLocation,
}) => {
    const theme = useAppTheme()
    const [selectedLocation, setSelectedLocation] = useState<LocationDetail | null>(
        initialLocation || null
    )
    const [loading, setLoading] = useState(false)
    const [region, setRegion] = useState<Region>({
        latitude: initialLocation?.latitude || 20.5937,
        longitude: initialLocation?.longitude || 78.9629,
        latitudeDelta: 5,
        longitudeDelta: 5,
    })
    const [searchText, setSearchText] = useState('')

    useEffect(() => {
        if (isDrawerOpen) {
            setSelectedLocation(initialLocation || null)
            setSearchText(initialLocation?.formattedAddress || '')
        }
    }, [isDrawerOpen, initialLocation])

    const handleMapPress = (e: any) => {
        const { latitude, longitude } = e.nativeEvent.coordinate
        const newLoc: LocationDetail = {
            latitude,
            longitude,
            formattedAddress: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`,
            placeId: '',
            accuracy: 0,
        }
        setSelectedLocation(newLoc)
        setRegion({
            ...region,
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        })
    }

    const getCurrentLocation = useCallback(async () => {
        try {
            setLoading(true)
            let { status } = await Location.requestForegroundPermissionsAsync()
            if (status !== 'granted') {
                setLoading(false)
                return
            }
            let loc = await Location.getCurrentPositionAsync({})
            const { latitude, longitude } = loc.coords
            setSelectedLocation({
                latitude,
                longitude,
                formattedAddress: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`,
                placeId: '',
                accuracy: loc.coords.accuracy || 0,
            })
            setRegion({
                latitude,
                longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            })
        } catch (err) {
            console.error('Error getting location:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    const handleSelectLocation = () => {
        if (selectedLocation) {
            onSelectLocation(selectedLocation)
            handleCancel()
        }
    }

    const handleCancel = () => {
        setSelectedLocation(null)
        setSearchText('')
        onCancel()
    }

    return (
        <Modal
            visible={isDrawerOpen}
            transparent
            animationType="slide"
            onRequestClose={handleCancel}
        >
            <View style={styles.backdrop}>
                <TouchableOpacity style={styles.flex} activeOpacity={1} onPress={handleCancel} />
            </View>

            <View style={[styles.drawer, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.header}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <AppIcon name="LOCATION" color={theme.colors.primary} style={{ marginRight: theme.spacing.sm }} />
                        <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                            Select Location
                        </Text>
                    </View>
                    <IconButton icon="close" onPress={handleCancel} />
                </View>

                <View style={styles.searchRow}>
                    <TextInput
                        mode="outlined"
                        value={searchText}
                        dense
                        onChangeText={setSearchText}
                        placeholder="Search location..."
                        style={{ flex: 1, marginRight: theme.spacing.sm }}
                    />
                    <Button
                        mode="outlined"
                        icon="crosshairs-gps"
                        style={{ borderRadius: theme.roundness }}
                        onPress={getCurrentLocation}
                        loading={loading}
                    >
                        Current
                    </Button>
                </View>

                <MapView
                    style={styles.map}
                    region={region}
                    onPress={handleMapPress}
                >
                    {selectedLocation && (
                        <Marker
                            coordinate={{
                                latitude: selectedLocation.latitude,
                                longitude: selectedLocation.longitude,
                            }}
                            draggable
                            onDragEnd={(e) => handleMapPress(e)}
                        />
                    )}
                </MapView>

                {selectedLocation && (
                    <ScrollView
                        style={[styles.infoCard, { backgroundColor: theme.colors.surfaceVariant }]}
                        contentContainerStyle={{ padding: theme.spacing.md }}
                    >
                        <Text variant="titleMedium" style={{ marginBottom: theme.spacing.sm }}>
                            {selectedLocation.name || 'Selected Location'}
                        </Text>
                        <Text style={{ marginBottom: theme.spacing.sm }}>
                            📍 {selectedLocation.formattedAddress}
                        </Text>
                        {selectedLocation.photos?.length ? (
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {selectedLocation.photos.map((uri, i) => (
                                    <Image
                                        key={i}
                                        source={{ uri }}
                                        style={styles.photo}
                                        resizeMode="cover"
                                    />
                                ))}
                            </ScrollView>
                        ) : null}
                    </ScrollView>
                )}

                <View style={styles.footer}>
                    <Button
                        mode="text"
                        onPress={handleCancel}
                        disabled={loading}
                        style={{ marginRight: theme.spacing.sm, borderRadius: theme.roundness, borderWidth: 1, borderColor: theme.colors.primary }}
                    >
                        Cancel
                    </Button>

                    <Button
                        mode="contained"
                        onPress={handleSelectLocation}
                        style={{ borderRadius: theme.roundness }}
                        disabled={!selectedLocation || loading}
                        loading={loading}
                    >
                        Confirm Location
                    </Button>

                </View>
            </View>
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
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        maxHeight: '90%',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: '#ddd',
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginVertical: 12,
    },
    map: {
        width: '100%',
        height: 300,
    },
    infoCard: {
        margin: 16,
        borderRadius: 12,
        elevation: 2,
    },
    photo: {
        width: 120,
        height: 120,
        borderRadius: 8,
        marginRight: 8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 16,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderColor: '#ddd',
    },
})

export default LocationPicker
