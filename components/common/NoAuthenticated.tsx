import { useAppTheme } from "@/hooks/useAppTheme";
import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";

const NotAuthenticated = () => {
    const theme = useAppTheme();
    const router = useRouter();

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                justifyContent: "center",
                alignItems: "center",
                padding: theme.spacing.lg,
            }}
        >
            <Text
                style={{
                    fontSize: 16,
                    color: theme.colors.onBackground,
                    textAlign: "center",
                    marginBottom: theme.spacing.md,
                }}
            >
                You need to be logged in to access this page.
            </Text>

            <Button
                mode="contained"
                onPress={() => router.push("/auth-screen")}
                style={{
                    borderRadius: theme.borderRadius.large,
                    paddingHorizontal: theme.spacing.lg,
                }}
                contentStyle={{ height: 48 }}
                labelStyle={{
                    fontSize: 16,
                    fontWeight: "600",
                }}
            >
                Go to Login
            </Button>
        </View>
    );
};

export default NotAuthenticated;
