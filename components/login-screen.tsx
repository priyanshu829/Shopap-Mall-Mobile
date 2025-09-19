import React, { useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import { useAppTheme } from "../hooks/useAppTheme";
import { AppButton } from "./common/AppButton";
import { AppTextInput } from "./common/AppTextInput";

interface Props {
    onSubmitPhone: (phone: string) => void;
}

export const LoginScreen: React.FC<Props> = ({ onSubmitPhone }) => {
    const theme = useAppTheme();
    const [phone, setPhone] = useState("");

    return (
        <View
            style={{
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
            }}
        >
            <Text
                style={{
                    fontSize: 22,
                    fontWeight: "bold",
                    textAlign: "center",
                    marginBottom: theme.spacing.lg,
                    color: theme.colors.onBackground,
                }}
            >
                Login
            </Text>

            <AppTextInput
                label="Enter 10-digit phone number"
                keyboardType="phone-pad"
                leftIcon="PHONE"
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
            />

            <AppButton
                onPress={() => onSubmitPhone(phone)}
                disabled={phone?.length !== 10}
                size="SMALL"
                icon="SHIELD_OUTLINE"
            >
                Send Verification Code
            </AppButton>
        </View>
    );
};
