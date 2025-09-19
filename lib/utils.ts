import AsyncStorage from "@react-native-async-storage/async-storage";

// ✅ Currency formatting (works in RN)
export const formatCurrency = (amount: number, currency: string = "INR"): string => {
    try {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency,
        }).format(amount);
    } catch (error) {
        // fallback if Intl not fully supported
        return `${currency} ${amount.toFixed(2)}`;
    }
};

// ✅ Date formatting (RN supports Date + toLocaleDateString on Hermes/JSI)
export const formatDate = (date: Date | string, locale: string = "en-IN"): string => {
    const d = typeof date === "string" ? new Date(date) : date;
    try {
        return d.toLocaleDateString(locale, {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    } catch (error) {
        // fallback: YYYY-MM-DD
        return d.toISOString().split("T")[0];
    }
};

// ✅ Email validation regex (unchanged)
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// ✅ Debounce utility
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<F>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// ✅ AsyncStorage replacements for LocalStorage
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const setLocalStorage = async (key: string, value: any): Promise<void> => {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Error setting AsyncStorage:", error);
    }
};

export const getLocalStorage = async <T>(key: string, defaultValue: T): Promise<T> => {
    try {
        const stored = await AsyncStorage.getItem(key);
        if (stored !== null) {
            return JSON.parse(stored) as T;
        }
    } catch (error) {
        console.error("Error getting AsyncStorage:", error);
    }
    return defaultValue;
};

// ✅ Discount calculation
export const calculateDiscount = (price: number, discountedPrice: number) => {
    return Math.round(((price - discountedPrice) / price) * 100);
};
