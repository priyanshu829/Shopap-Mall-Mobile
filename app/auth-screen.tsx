import { LoginScreen } from "@/components/login-screen";
import { OtpVerification } from "@/components/otp-verification";
import { useAppTheme } from "@/hooks/useAppTheme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";
import { SignupScreen } from "../components/signup-screen";

export default function AuthScreen() {
    const theme = useAppTheme();
    const router = useRouter();
    const [step, setStep] = useState<"login" | "signup" | "otp">("login");
    const [phone, setPhone] = useState("");
    const [signupData, setSignupData] = useState<{ referral?: string }>({});
    const [mode, setMode] = useState<"login" | "signup">("login");

    if (step === "otp") {
        return (
            <>
                <OtpVerification
                    phone={phone}
                    signupData={signupData}
                    mode={mode}
                    onSuccess={() => router.replace("/")}
                    onError={(err) => console.log("OTP error:", err)}
                />
                <TouchableOpacity
                    style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                    onPress={() => router.replace("/")}
                    activeOpacity={0.8}
                >
                    <MaterialCommunityIcons name="home" size={28} color="#fff" />
                </TouchableOpacity>
            </>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Logo */}
            <View style={{ alignItems: "center", marginBottom: theme.spacing.xl }}>
                <Image
                    source={require("@/assets/images/shopap-icon.png")}
                    style={{ width: 100, height: 100, resizeMode: "contain" }}
                />
            </View>

            {/* Form */}
            <View style={{ width: "100%", alignSelf: "center" }}>
                {step === "login" ? (
                    <LoginScreen
                        onSubmitPhone={(p) => {
                            setPhone(p);
                            setMode("login");
                            setStep("otp");
                        }}
                    />
                ) : (
                    <SignupScreen
                        onSubmitSignup={(p, referral) => {
                            setPhone(p);
                            setMode("signup");
                            setStep("otp");
                            setSignupData({ referral });
                        }}
                    />
                )}
            </View>

            {/* Switch login/signup */}
            <View style={{ alignItems: "center", marginTop: theme.spacing.lg }}>
                {step === "login" ? (
                    <Text style={{ color: theme.colors.onSurface }}>
                        Don’t have an account?{" "}
                        <Text
                            style={{ color: theme.colors.primary, fontWeight: "bold" }}
                            onPress={() => setStep("signup")}
                        >
                            Create one
                        </Text>
                    </Text>
                ) : (
                    <Text style={{ color: theme.colors.onSurface }}>
                        Already have an account?{" "}
                        <Text
                            style={{ color: theme.colors.primary, fontWeight: "bold" }}
                            onPress={() => setStep("login")}
                        >
                            Sign in
                        </Text>
                    </Text>
                )}
            </View>

            {/* Floating Home Button */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                onPress={() => router.replace("/")}
                activeOpacity={0.8}
            >
                <MaterialCommunityIcons name="home" size={28} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    fab: {
        position: "absolute",
        bottom: 32,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        elevation: 4, // shadow on Android
        shadowColor: "#000", // shadow on iOS
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
});
