import { useAppTheme } from '@/hooks/useAppTheme'
import { cartSelectors } from '@/redux/slice/cartSlice'
import { useRouter } from 'expo-router'
import React, { useMemo } from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useSelector } from 'react-redux'
import { AppIcon } from '../common'

interface FloatingCartWidgetProps {
    storeId?: string
    locationId?: string
}

export default function FloatingCartWidget({ storeId, locationId }: FloatingCartWidgetProps) {
    const router = useRouter()
    const theme = useAppTheme()
    const cart = useSelector(cartSelectors.selectCart)

    // Filter cart items for current store and location if provided
    const storeCartItems = useMemo(() => {
        if (!cart || !storeId || !locationId) return []

        const storeCart = cart.store_carts.find(
            sc => sc.store_id === storeId && sc.location_id === locationId
        )

        return storeCart?.items || []
    }, [cart, storeId, locationId])

    // Only show widget if there are items for this specific store
    if (!cart || storeCartItems.length === 0) {
        return null
    }

    const itemCount = storeCartItems.length
    const displayItems = storeCartItems

    const handleCartClick = () => {
        if (!storeId || !locationId) return
        router.push(`/protected/checkout?store=${storeId}&location=${locationId}`)
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={handleCartClick}
                style={[
                    styles.button,
                    {
                        backgroundColor: theme.utilityColors.floating_cart_items,
                        borderRadius: 30,
                    },
                ]}
                activeOpacity={0.8}
            >
                <View style={styles.buttonInner}>
                    {/* Left side - Product images */}
                    <View style={styles.imagesRow}>
                        {displayItems.slice(0, 3).map((item, index) => (
                            <Image
                                key={item.id}
                                source={{ uri: item.product_image }}
                                style={[
                                    styles.avatar,
                                    {
                                        marginLeft: index > 0 ? -8 : 0,
                                        zIndex: 3 - index,
                                    },
                                ]}
                                resizeMode="cover"
                            />
                        ))}
                        {itemCount > 3 && (
                            <View style={styles.moreCircle}>
                                <Text
                                    variant="labelSmall"
                                    style={{ fontWeight: '600', color: theme.colors.primary }}
                                >
                                    +{itemCount - 3}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Center - Cart text */}
                    <View style={styles.centerContent}>
                        <View style={styles.cartRow}>
                            <AppIcon name="CART" color="#fff" />
                            <Text variant="titleMedium" style={styles.cartText}>
                                View cart
                            </Text>
                        </View>
                        <Text variant="labelSmall" style={styles.subText}>
                            {itemCount} Item{itemCount > 1 ? 's' : ''}
                        </Text>
                    </View>

                    {/* Right side - Arrow */}
                    <AppIcon name="FORWARD" color="#fff" />
                </View>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        zIndex: 1000,
    },
    button: {
        height: 60,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
        paddingHorizontal: 12,
    },
    buttonContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        flex: 1,
        alignItems: 'center',
        minHeight: 60,
    },
    buttonInner: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flex: 1,
        width: '100%',
    },
    imagesRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderColor: '#fff',
        backgroundColor: '#f0f0f0',
    },
    moreCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderWidth: 2,
        borderColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: -8,
    },
    centerContent: {
        flex: 1,
        alignItems: 'center',
    },
    cartRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    cartText: {
        color: '#fff',
        marginLeft: 6,
    },
    subText: {
        color: 'rgba(255,255,255,0.9)',
    },
})
