/* eslint-disable @typescript-eslint/no-explicit-any */
import { setCart, setError } from "@/redux/slice/cartSlice";
import { RootState } from "@/redux/store";
import { CartService } from "@/service/cartService";
import { AddToCartPayload } from "@/types/cart";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const useCart = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const isAuthenticated = useSelector(
        (state: RootState) => state.customer.isAuthenticated
    );
    const [buttonLoading, setButtonLoading] = useState(false);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const showSnackbar = useCallback((message: string) => {
        setSnackbarMessage(message);
        setSnackbarVisible(true);
    }, []);

    const requireAuth = useCallback(() => {
        if (!isAuthenticated) {
            router.push("/auth-screen");
            return false;
        }
        return true;
    }, [isAuthenticated, router]);

    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) {
            dispatch(setCart(null));
            return;
        }

        // dispatch(setLoading(true));
        setButtonLoading(true);
        try {
            const cart = await CartService.fetchCart();
            dispatch(setCart(cart));
        } catch (error: any) {
            if (error.message === "UNAUTHORIZED") {
                router.push("/auth-screen");
            } else {
                dispatch(setError(error.message));
                showSnackbar(error.message || "Failed to fetch cart");
            }
        } finally {
            setButtonLoading(false);
        }
    }, [dispatch, isAuthenticated, router, showSnackbar]);

    const addToCart = useCallback(
        async (payload: AddToCartPayload) => {
            if (!requireAuth()) throw new Error("Please login to add items to cart");

            // dispatch(setLoading(true));
            setButtonLoading(true);
            try {
                const cart = await CartService.addToCart({
                    product_id: payload.productId,
                    product_option_id: payload.productOptionId,
                    quantity: payload.quantity,
                    location_id: payload.locationId,
                });
                // item added to  cart
                dispatch(setCart(cart));
            } catch (error: any) {
                if (error.message === "UNAUTHORIZED") {
                    router.push("/auth-screen");
                } else {
                    dispatch(setError(error.message));
                    showSnackbar(error.message);
                }
                throw error;
            } finally {
                setButtonLoading(false);
            }
        },
        [dispatch, requireAuth, router, showSnackbar]
    );

    const updateCartItem = useCallback(
        async (cartItemId: string, quantity: number) => {
            if (!requireAuth())
                throw new Error("Please login to update cart items");

            // dispatch(setLoading(true));
            setButtonLoading(true);
            try {
                const cart = await CartService.updateCartItem({
                    cart_item_id: cartItemId,
                    quantity,
                });
                dispatch(setCart(cart));
            } catch (error: any) {
                if (error.message === "UNAUTHORIZED") {
                    router.push("/auth-screen");
                } else {
                    dispatch(setError(error.message));
                    showSnackbar(error.message);
                }
                throw error;
            } finally {
                setButtonLoading(false);
            }
        },
        [dispatch, requireAuth, router, showSnackbar]
    );

    const removeFromCart = useCallback(
        async (cartItemId: string) => {
            if (!requireAuth())
                throw new Error("Please login to remove items from cart");

            // dispatch(setLoading(true));
            setButtonLoading(true);
            try {
                const cart = await CartService.removeCartItem(cartItemId);
                dispatch(setCart(cart));
                showSnackbar("Item removed from cart");
            } catch (error: any) {
                dispatch(setError(error.message));
                showSnackbar(error.message);
                throw error;
            } finally {
                setButtonLoading(false);
            }
        },
        [dispatch, requireAuth, showSnackbar]
    );

    const clearStoreLocationCart = useCallback(
        async (storeCartId: string) => {
            if (!requireAuth())
                throw new Error("Please login to clear cart for this store");

            // dispatch(setLoading(true));
            setButtonLoading(true);
            try {
                const cart = await CartService.clearStoreLocationCart(storeCartId);
                dispatch(setCart(cart));
                showSnackbar("Store cart cleared");
            } catch (error: any) {
                dispatch(setError(error.message));
                showSnackbar(error.message);
                throw error;
            } finally {
                setButtonLoading(false);
            }
        },
        [dispatch, requireAuth, showSnackbar]
    );

    const clearCart = useCallback(async () => {
        if (!requireAuth()) throw new Error("Please login to clear cart");

        // dispatch(setLoading(true));
        setButtonLoading(true);
        try {
            const cart = await CartService.clearCart();
            dispatch(setCart(cart));
            showSnackbar("Cart cleared");
        } catch (error: any) {
            dispatch(setError(error.message));
            showSnackbar(error.message);
            throw error;
        } finally {
            setButtonLoading(false);
        }
    }, [dispatch, requireAuth, showSnackbar]);

    return {
        fetchCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearStoreLocationCart,
        clearCart,
        buttonLoading,
        snackbarVisible,
        snackbarMessage,
        setSnackbarVisible
    };
};
