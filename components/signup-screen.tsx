import React, { useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import { useAppTheme } from "../hooks/useAppTheme";
import { AppButton } from "./common/AppButton";
import { AppTextInput } from "./common/AppTextInput";

interface Props {
    onSubmitSignup: (phone: string, name: string, referral?: string) => void;
}

export const SignupScreen: React.FC<Props> = ({ onSubmitSignup }) => {
    const theme = useAppTheme();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [referral, setReferral] = useState("");

    return (
        <View
            style={{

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
                    textAlign: "center"
                }}
            >
                Sign Up
            </Text>

            {/* <AppTextInput
                label="Full Name"
                leftIcon="PROFILE"
                value={name}
                onChangeText={setName}
            /> */}

            <AppTextInput
                label="Enter 10-digit phone number"
                keyboardType="phone-pad"
                leftIcon="PHONE"
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
            />

            <AppTextInput
                label="Referral Code (Optional)"
                leftIcon="GIFT"
                value={referral}
                onChangeText={setReferral}
            />


            <AppButton
                onPress={() => onSubmitSignup(phone, referral)}
                disabled={phone.length !== 10}
                size="SMALL"
                icon="SHIELD_OUTLINE"
            >
                Send Verification Code
            </AppButton>
        </View>
    );
};
