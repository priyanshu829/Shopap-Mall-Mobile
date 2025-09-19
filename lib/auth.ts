import api from "@/lib/api"; // your axios wrapper or fetch client
import { clearCart } from "@/redux/slice/cartSlice";
import {
  resetCustomer,
  setAuthenticated,
  setLoginModal,
  setToken,
  updatePoints,
  updateProfile,
} from "@/redux/slice/customerSlice";
import { store } from '@/redux/store';
import * as SecureStore from "expo-secure-store";


const ACCESS_TOKEN_NAME = "auth-token";
const REFRESH_TOKEN_NAME = "refresh-token";

/**
 * Save access + refresh tokens securely
 */
export async function setAuthTokens(
  accessToken: string,
  refreshToken: string
): Promise<void> {
  try {
    await SecureStore.setItemAsync(ACCESS_TOKEN_NAME, accessToken);
    await SecureStore.setItemAsync(REFRESH_TOKEN_NAME, refreshToken);
  } catch (e) {
    console.error("Error saving tokens:", e);
  }
}


/**
 * Save only refresh token
 */
export async function setRefreshToken(refreshToken: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(REFRESH_TOKEN_NAME, refreshToken);
  } catch (e) {
    console.error("Error saving refresh token:", e);
  }
}




/**
 * Save token securely - not needed 
 */
export async function saveAccessToken(accessToken: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(ACCESS_TOKEN_NAME, accessToken);
  } catch (e) {
    console.error("Error saving access token:", e);
  }
}

/**
 * Get tokens
 */
export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_NAME);
  } catch (e) {
    console.error("Error getting access token:", e);
    return null;
  }
}



export async function getRefreshToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_NAME);
  } catch (e) {
    console.error("Error getting refresh token:", e);
    return null;
  }
}

/**
 * Clear tokens
 */
export async function clearAuthTokens(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_NAME);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_NAME);
  } catch (e) {
    console.error("Error clearing tokens:", e);
  }
}

/**
 * Refresh tokens and update redux state
 */
export async function refreshAuthTokens(): Promise<boolean> {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      throw new Error("No refresh token available");
    }

    // Call backend refresh endpoint
    const response = await api.get(
      `/auth/refresh-token?token=${accessToken}`
    );

    if (!response?.customer) {
      throw new Error("Failed to refresh token");
    }

    // Update redux
    store.dispatch(updateProfile({ ...response?.customer }));
    store.dispatch(updatePoints(response?.points));
    store.dispatch(setAuthenticated(true));
    store.dispatch(setToken(response?.token));
    store.dispatch(setLoginModal(false));

    // Save new tokens securely
    await setAuthTokens(response?.access_token, response?.refresh_token);

    return true;
  } catch (error) {
    console.error("Failed to refresh token:", error);
    await clearAuthTokens();
    store.dispatch(resetCustomer());
    return false;
  }
}

/**
 * Logout user
 */
export async function logoutUser(): Promise<void> {
  try {
    await clearAuthTokens();
    store.dispatch(resetCustomer());
    store.dispatch(clearCart());
  } catch (e) {
    console.error("Error logging out:", e);
  }
}