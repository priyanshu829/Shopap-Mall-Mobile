import { useAppTheme } from "@/hooks/useAppTheme";
import api from "@/lib/api";
import { setAuthTokens } from "@/lib/auth";
import {
    setAuthenticated,
    setLoginModal,
    setToken,
    updatePoints,
    updateProfile,
} from "@/redux/slice/customerSlice";
import React, { useEffect, useRef, useState } from "react";
import { TextInput as RNTextInput, View } from "react-native";
import { Text } from "react-native-paper";
import { useDispatch } from "react-redux";
import { AppButton } from "./common/AppButton";

interface Props {
    phone: string;
    signupData?: { referral?: string };
    mode?: "login" | "signup";
    onSuccess?: () => void;
    onError?: (err: any) => void;
}

export const OtpVerification: React.FC<Props> = ({
    phone,
    signupData,
    mode = "login",
    onSuccess,
    onError,
}) => {
    const theme = useAppTheme();
    const [otp, setOtp] = useState(Array(6).fill("")); // 6 boxes
    const [otpId, setOtpId] = useState<string | null>(null);
    const [timer, setTimer] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const isRequestInProgress = useRef(false);
    const inputRefs = useRef<any[]>([]);

    // countdown
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (timer > 0) {
            interval = setInterval(() => setTimer((t) => t - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    // send OTP on mount
    useEffect(() => {
        sendOtp();
    }, []);

    const sendOtp = async () => {
        try {
            if (loading || isRequestInProgress.current) return;
            isRequestInProgress.current = true;
            setLoading(true);
            const response = await api.post("/auth/send-otp", {
                phone: `91${phone}`,
                otp_type: mode,
            });
            console.log('otp-response', response)
            setOtpId(response.otp_id);
            setTimer(30);
            setError(null);
        } catch (e: any) {
            setError("Failed to send OTP");
            onError?.(e);
        } finally {
            isRequestInProgress.current = false;
            setLoading(false);
        }
    };

    const verifyOtp = async () => {
        if (!otpId) return;
        if (loading || isRequestInProgress.current) return;
        isRequestInProgress.current = true;
        setLoading(true);
        try {
            let response;
            if (mode === "signup") {
                console.log('signupData in otp', signupData);
                response = await api.post("/auth/signup", {
                    phone: `91${phone}`,
                    code: otp.join(""),
                    otp_id: otpId,
                    referral_code: signupData?.referral,
                });

            } else {
                response = await api.post("/auth/login", {
                    phone: `91${phone}`,
                    code: otp.join(""),
                    otp_id: otpId,
                });
            }

            dispatch(updateProfile(response?.customer));
            dispatch(updatePoints(response?.points));
            dispatch(setAuthenticated(true));
            dispatch(setToken(response?.token));
            dispatch(setLoginModal(false));
            await setAuthTokens(response?.access_token, response?.refresh_token);

            setError(null);
            onSuccess?.();
        } catch (e: any) {
            // setError("Invalid OTP");
            setError(e.response?.data?.message || e.message || 'Verification failed');
            onError?.(e);
        } finally {
            isRequestInProgress.current = false;
            setLoading(false);
        }
    };

    const handleChange = (val: string, idx: number) => {
        const newOtp = [...otp];
        newOtp[idx] = val;
        setOtp(newOtp);

        // move to next input if there is a value and next input exists
        if (val && idx < otp?.length - 1) {
            inputRefs.current[idx + 1].focus();
        }

        // optionally, move to previous input if val is empty (for backspace)
        if (!val && idx > 0) {
            inputRefs.current[idx - 1].focus();
        }
    };

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
                justifyContent: "center",
            }}
        >
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: "bold",
                    marginBottom: theme.spacing.lg,
                    color: theme.colors.onBackground,
                }}
            >
                Enter Verification Code
            </Text>

            <Text
                style={{
                    marginBottom: theme.spacing.md,
                    color: theme.colors.onSurfaceVariant,
                }}
            >
                We sent a code to +91 {phone}
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                {otp.map((digit, idx) => (
                    <RNTextInput
                        key={idx}
                        ref={(ref) => (inputRefs.current[idx] = ref)}
                        style={{
                            borderWidth: 1,
                            borderColor: theme.colors.outline,
                            borderRadius: theme.borderRadius.medium,
                            width: 50,
                            height: 50,
                            fontSize: 20,
                            textAlign: "center",
                            backgroundColor: theme.colors.surface,
                            color: theme.colors.onSurface
                        }}
                        keyboardType="number-pad"
                        maxLength={1}
                        value={digit}
                        onChangeText={(val) => handleChange(val, idx)}
                    />
                ))}
            </View>
            {/* ERROR MESSAGE */}
            {error && (
                <Text style={{ color: "red", marginTop: theme.spacing.md, textAlign: "center" }}>
                    {error}
                </Text>
            )}

            <AppButton
                size="SMALL"
                onPress={verifyOtp}
                disabled={otp.join("").length !== 6}
                style={{ marginTop: theme.spacing.lg }}
            >
                Verify
            </AppButton>

            {timer > 0 ? (
                <Text style={{ marginTop: theme.spacing.md, textAlign: "center" }}>
                    Resend in {timer}s
                </Text>
            ) : (
                <AppButton
                    mode="text"
                    size="SMALL"
                    onPress={sendOtp}
                    style={{ marginTop: theme.spacing.md }}
                >
                    Resend Code
                </AppButton>
            )}
        </View>
    );
};
