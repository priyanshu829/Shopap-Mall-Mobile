import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

const ScreenLoader = () => {
    const theme = useAppTheme();

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <ActivityIndicator
                size="large"
                color={theme.colors.primary}
            />
        </View>
    );
};

export default ScreenLoader;
