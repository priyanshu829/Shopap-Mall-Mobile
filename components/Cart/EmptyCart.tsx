import React from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { AppIcon } from "../common";

interface EmptyCartProps {
    onContinueShopping: () => void;
}

export default function EmptyCart({ onContinueShopping }: EmptyCartProps) {
    return (
        <View style={{ alignItems: "center", justifyContent: "center", flex: 1, padding: 32 }}>
            <AppIcon name="CART" color="#888" />
            <Text style={{ marginTop: 16, fontSize: 20, fontWeight: "600" }}>
                Your Cart is Empty
            </Text>
            <Text style={{ marginTop: 4, fontSize: 14, color: "#666", textAlign: "center" }}>
                Looks like you haven’t added any items to your cart yet.
            </Text>
            <Button
                mode="contained"
                style={{ marginTop: 24 }}
                onPress={onContinueShopping}
            >
                Start Shopping
            </Button>
        </View>
    );
}
