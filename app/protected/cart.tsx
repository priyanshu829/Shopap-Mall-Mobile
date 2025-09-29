import CartSummary from '@/components/Cart/CartSummary';
import EmptyCart from '@/components/Cart/EmptyCart';
import StoreCartCard from '@/components/Cart/StoreCartCard';
import StoreCartDrawer from '@/components/Cart/StoreCartDrawer';
import ScreenLoader from '@/components/common/ScreenLoader';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useCart } from '@/hooks/useCart';
import { cartSelectors } from '@/redux/slice/cartSlice';
import { RootState } from '@/redux/store';
import { CartItem as CartItemType, StoreCart } from '@/types/cart';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function CartScreen() {
  const router = useRouter()
  const theme = useAppTheme()
  const [selectedStore, setSelectedStore] = useState<StoreCart | null>(null)
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [refreshing, setRefreshing] = useState(false) // Pull-to-refresh state

  // Redux selectors
  const cart = useSelector(cartSelectors.selectCart)
  const cartLoading = useSelector(cartSelectors.selectCartLoading)
  const totalItems = useSelector(cartSelectors.selectTotalItems)
  const isAuthenticated = useSelector((state: RootState) => state.customer.isAuthenticated)

  // Cart hooks
  const { fetchCart, updateCartItem, removeFromCart, clearStoreLocationCart, clearCart } = useCart()

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart()
    }
  }, [isAuthenticated, fetchCart])

  // Update selectedStore when cart changes to fix the drawer update issue
  useEffect(() => {
    if (selectedStore && cart) {
      const updatedStore = cart.store_carts.find(
        sc => sc.store_id === selectedStore.store_id && sc.location_id === selectedStore.location_id,
      )
      if (updatedStore) {
        setSelectedStore(updatedStore)
      } else {
        // Store cart was cleared
        setSelectedStore(null)
        setDrawerVisible(false)
      }
    }
  }, [cart, selectedStore])

  // Pull-to-refresh handler
  const onRefresh = useCallback(async () => {
    if (!isAuthenticated) return;

    setRefreshing(true);
    try {
      await fetchCart();
    } catch (error) {
      console.error('Failed to refresh cart:', error);
    } finally {
      setRefreshing(false);
    }
  }, [isAuthenticated, fetchCart]);

  const handleUpdateQuantity = async (item: CartItemType, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(item)
      return
    }

    try {
      await updateCartItem(item.id, newQuantity)
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  }

  const handleRemoveItem = async (item: CartItemType) => {
    try {
      await removeFromCart(item.id)
    } catch (error) {
      console.error('Failed to remove item:', error)
    }
  }

  const handleClearStoreLocation = async (storeCartId: string) => {
    try {
      await clearStoreLocationCart(storeCartId)
    } catch (error) {
      console.error('Failed to clear store location cart:', error)
    }
  }

  const handleClearCart = async () => {
    try {
      await clearCart()
    } catch (error) {
      console.error('Failed to clear cart:', error)
    }
  }

  const handleStoreClick = (storeCart: StoreCart) => {
    setSelectedStore(storeCart)
    setDrawerVisible(true)
  }

  const handleCheckoutStore = (storeId: string, locationId: string) => {
    setDrawerVisible(false)
    router.push(`/protected/checkout?store=${storeId}&location=${locationId}`)
  }

  const handleContinueShopping = () => {
    router.push('/')
  }

  const handleBack = () => {
    router.back()
  }

  if (cartLoading && !cart) {
    return (
      <ScreenLoader />
    )
  }

  const hasItems = !!(cart && cart.store_carts.length > 0)

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        contentContainerStyle={{ padding: 16, backgroundColor: theme.colors.background }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]} // Android
            tintColor={theme.colors.primary} // iOS
            title="Pull to refresh cart"
            titleColor={theme.colors.onBackground}
          />
        }
      >
        {!hasItems ? (
          <EmptyCart onContinueShopping={handleContinueShopping} />
        ) : (
          <View style={{ maxWidth: 800, alignSelf: "center", width: "100%" }}>
            <CartSummary cart={cart!} totalItems={totalItems} />
            {cart!.store_carts.map((storeCart) => (
              <StoreCartCard
                key={`${storeCart.store_id}-${storeCart.location_id}`}
                storeCart={storeCart}
                cartLoading={cartLoading}
                onClick={handleStoreClick}
                onClearStore={handleClearStoreLocation}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <StoreCartDrawer
        visible={drawerVisible}
        storeCart={selectedStore}
        cartLoading={cartLoading}
        onClose={() => setDrawerVisible(false)}
        onCheckout={handleCheckoutStore}
        onUpdateQuantity={handleUpdateQuantity}
      // onRemoveItem={handleRemoveItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
