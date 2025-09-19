import { useAppTheme } from '@/hooks/useAppTheme'
import { useCart } from '@/hooks/useCart'
import { cartSelectors } from '@/redux/slice/cartSlice'
import type { RootState } from '@/redux/store'
import type { Product, ProductOption } from '@/types/product'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useEffect, useRef } from 'react'
import {
    Animated,
    Dimensions,
    Modal,
    Image as RNImage,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native'
import { Button, Card, Chip, IconButton, Snackbar, Text, Title } from 'react-native-paper'
import { useSelector } from 'react-redux'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
const SHEET_HEIGHT = Math.round(SCREEN_HEIGHT * 0.7)

interface ProductOptionsDrawerProps {
    open: boolean
    onClose: () => void
    product: Product
    locationId: string
}

const ProductOptionsDrawer: React.FC<ProductOptionsDrawerProps> = ({ open, onClose, product, locationId }) => {
    const theme = useAppTheme()
    const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current
    const {
        addToCart,
        updateCartItem,
        snackbarVisible,
        snackbarMessage,
        setSnackbarVisible
    } = useCart()
    const cartLoading = useSelector(cartSelectors.selectCartLoading)

    useEffect(() => {
        if (open) {
            Animated.timing(translateY, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }).start()
        } else {
            Animated.timing(translateY, {
                toValue: SHEET_HEIGHT,
                duration: 200,
                useNativeDriver: true,
            }).start()
        }
    }, [open, translateY])

    const handleOptionAdd = async (option: ProductOption) => {
        try {
            await addToCart({
                productId: product.id,
                productOptionId: option.id,
                quantity: 1,
                locationId,
            })
        } catch (err) {
            console.error('Failed to add to cart:', err)
        }
    }

    const handleOptionUpdateQuantity = async (cartItemId: string, newQuantity: number) => {
        if (newQuantity < 0) return
        try {
            await updateCartItem(cartItemId, newQuantity)
        } catch (err) {
            console.error('Failed to update quantity:', err)
        }
    }

    const productOptions: ProductOption[] = product.product_options || []

    return (
        <>
            <Modal visible={open} animationType="none" transparent statusBarTranslucent onRequestClose={onClose}>
                {/* Backdrop */}
                <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />

                {/* Bottom Sheet */}
                <Animated.View
                    style={[
                        styles.sheet,
                        {
                            height: SHEET_HEIGHT,
                            backgroundColor: theme.colors.surface,
                            transform: [{ translateY }],
                            borderTopLeftRadius: theme.borderRadius?.large ?? 12,
                            borderTopRightRadius: theme.borderRadius?.large ?? 12,
                            padding: theme.spacing?.md ?? 16,
                        },
                    ]}
                >
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <View style={{ flex: 1 }}>
                            <Title style={{ margin: 0, color: theme.colors.onSurface }}>Choose Options</Title>
                            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                                {product.name}
                            </Text>
                        </View>
                        <IconButton
                            icon={() => <MaterialCommunityIcons name="close" size={20} color={theme.colors.onSurface} />}
                            onPress={onClose}
                            style={{
                                backgroundColor: theme.colors.surfaceVariant,
                                marginRight: -8,
                            }}
                        />
                    </View>

                    <Text style={{ color: theme.colors.onSurfaceVariant, marginBottom: theme.spacing?.md ?? 16 }}>
                        Choose from {productOptions.length} available options
                    </Text>

                    {/* Options List */}
                    <ScrollView style={{ flex: 1 }}>
                        {productOptions.filter(o => o.active !== false).length === 0 ? (
                            <View style={{ paddingVertical: 20 }}>
                                <Text style={{ color: theme.colors.onSurfaceVariant }}>No options available</Text>
                            </View>
                        ) : (
                            productOptions
                                .filter(option => option.active !== false)
                                .map(option => (
                                    <OptionCard
                                        key={option.id}
                                        option={option}
                                        product={product}
                                        locationId={locationId}
                                        theme={theme}
                                        cartLoading={cartLoading}
                                        onAdd={handleOptionAdd}
                                        onUpdate={handleOptionUpdateQuantity}
                                    />
                                ))
                        )}
                    </ScrollView>
                </Animated.View>
            </Modal>

            <Snackbar
                visible={snackbarVisible && open}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 20,
                    right: 20,
                    zIndex: 9999,
                }}
                action={{
                    label: 'OK',
                    onPress: () => setSnackbarVisible(false),
                }}
            >
                {snackbarMessage}
            </Snackbar>
        </>
    )
}

/* ---------- OptionCard component ---------- */

interface OptionCardProps {
    option: ProductOption
    product: Product
    locationId: string
    theme: any
    cartLoading: boolean
    onAdd: (option: ProductOption) => void
    onUpdate: (cartItemId: string, newQty: number) => void
}

const OptionCard: React.FC<OptionCardProps> = ({ option, product, locationId, theme, cartLoading, onAdd, onUpdate }) => {
    const isOptionInCart = useSelector((state: RootState) =>
        cartSelectors.selectIsProductInCart(product.id, locationId, option.id)(state),
    )
    const optionQuantity = useSelector((state: RootState) =>
        cartSelectors.selectCartItemQuantity(product.id, locationId, option.id)(state),
    )
    const cartItem = useSelector((state: RootState) =>
        cartSelectors.selectCartItem(product.id, locationId, option.id)(state),
    )

    const discountPercent =
        option.max_retail_price && option.max_retail_price > option.selling_price
            ? Math.round(((option.max_retail_price - option.selling_price) / option.max_retail_price) * 100)
            : 0

    // const fallback = Platform.select({
    //     ios: require('@/assets/img_fallback_ios.png'),
    //     android: require('@/assets/img_fallback_android.png'),
    //     default: undefined,
    // })

    return (
        <Card
            style={[
                styles.optionCard,
                { borderRadius: theme.borderRadius?.medium ?? 8, backgroundColor: theme.colors.surface },
            ]}
        >
            <Card.Content style={styles.cardContentRow}>
                {/* Image */}
                {option.icon_url ? (
                    <RNImage
                        source={{ uri: option.icon_url }}
                        style={styles.optionImage}
                        resizeMode="cover"
                    // defaultSource={fallback}
                    />
                ) : (
                    <View
                        style={[
                            styles.optionImage,
                            { backgroundColor: theme.colors.surfaceVariant, alignItems: 'center', justifyContent: 'center' },
                        ]}
                    >
                        <MaterialCommunityIcons name="image-off-outline" size={26} color={theme.colors.onSurfaceVariant} />
                    </View>
                )}

                {/* Details */}
                <View style={{ flex: 1, marginHorizontal: theme.spacing?.sm ?? 8 }}>
                    <Text variant="titleSmall" style={{ color: theme.colors.onSurface, fontWeight: '600' }}>
                        {option.name}
                    </Text>
                    {!!option.description && (
                        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}>
                            {option.description}
                        </Text>
                    )}
                </View>

                {/* Price + controls */}
                <View style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: '700' }}>
                            ₹{option.selling_price}
                        </Text>
                        {option.max_retail_price && option.max_retail_price > option.selling_price && (
                            <Text
                                variant="bodySmall"
                                style={{ color: theme.colors.onSurfaceVariant, textDecorationLine: 'line-through' }}
                            >
                                ₹{option.max_retail_price}
                            </Text>
                        )}
                    </View>

                    {discountPercent > 0 && (
                        <Chip style={{ alignSelf: 'flex-end', marginTop: 6 }} compact>
                            {discountPercent}% OFF
                        </Chip>
                    )}

                    <View style={{ marginTop: 8 }}>
                        {isOptionInCart && optionQuantity > 0 && cartItem ? (
                            <View style={styles.qtyRow}>
                                <IconButton
                                    icon={() => <MaterialCommunityIcons name="minus" size={18} color={theme.colors.onSurface} />}
                                    size={28}
                                    onPress={() => onUpdate(cartItem.id, optionQuantity - 1)}
                                    disabled={cartLoading}
                                />
                                <View style={styles.qtyBox}>
                                    <Text style={{ fontWeight: '700' }}>{optionQuantity}</Text>
                                </View>
                                <IconButton
                                    icon={() => <MaterialCommunityIcons name="plus" size={18} color={theme.colors.onSurface} />}
                                    size={28}
                                    onPress={() => onUpdate(cartItem.id, optionQuantity + 1)}
                                    disabled={cartLoading}
                                />
                            </View>
                        ) : (
                            <Button
                                mode="contained"
                                compact
                                onPress={() => onAdd(option)}
                                loading={cartLoading}
                                contentStyle={{ height: 36, paddingHorizontal: 12 }}
                                labelStyle={{ fontWeight: '700', fontSize: 13 }}
                                icon={() => <MaterialCommunityIcons name="cart-outline" size={16} color={theme.colors.onPrimary} />}
                            >
                                ADD
                            </Button>
                        )}
                    </View>
                </View>
            </Card.Content>
        </Card>
    )
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    optionCard: {
        marginBottom: 12,
        elevation: 2,
    },
    cardContentRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionImage: {
        width: 60,
        height: 60,
        borderRadius: 8,
    },
    qtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    qtyBox: {
        minWidth: 32,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
})

export default ProductOptionsDrawer
