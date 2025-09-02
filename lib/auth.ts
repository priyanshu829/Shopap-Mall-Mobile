import * as SecureStore from "expo-secure-store";

/**
 * Save token securely
 */
export async function saveAccessToken(token: string): Promise<void> {
  try {
    await SecureStore.setItemAsync("accessToken", token);
  } catch (e) {
    console.error("Error saving token:", e);
  }
}

/**
 * Get token securely
 */
export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync("accessToken");
  } catch (e) {
    console.error("Error getting token:", e);
    return null;
  }
}

/**
 * Remove token + redirect to login
 */
export async function logoutUser(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync("accessToken");
    // Clear other items if you store refreshToken/user info
    // await SecureStore.deleteItemAsync("refreshToken");

    // Redirect to login screen
    // router.replace("/login"); // make sure you have app/login.tsx
  } catch (e) {
    console.error("Error logging out:", e);
  }
}
