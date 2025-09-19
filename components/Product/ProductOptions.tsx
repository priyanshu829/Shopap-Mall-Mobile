import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { Card, RadioButton, Text } from "react-native-paper";
import { AppIcon } from "../common";

export default function ProductOptions({ product, selectedOptionId, handleOptionChange }) {
    const theme = useAppTheme();
    return product.product_options?.length > 0 ? (
        <Card style={{ marginBottom: theme.spacing.md, borderRadius: theme.roundness, backgroundColor: theme.colors.background }}>
            <Card.Title
                title={
                    <Text variant="titleMedium" style={{ marginBottom: 8 }}>
                        Choose Variations
                    </Text>
                }
                left={() => <AppIcon name="TAG_OUTLINE" size="MEDIUM" />}
            />
            <Card.Content>
                <RadioButton.Group
                    onValueChange={(id) => handleOptionChange(id)}
                    value={selectedOptionId}
                >
                    {product.product_options.map((option) => (
                        <View key={option.id} style={styles.optionRow}>
                            {/* Radio button */}
                            <RadioButton value={option.id} disabled={!option.active} />

                            {/* Icon */}
                            {option.icon_url ? (
                                <Image source={{ uri: option.icon_url }} style={styles.icon} />
                            ) : null}

                            {/* Name + Price */}
                            <Text variant="bodyMedium">
                                {option.name} - ₹{option.selling_price.toLocaleString()}
                            </Text>
                        </View>
                    ))}
                </RadioButton.Group>
            </Card.Content>
        </Card>
    ) : null;
}

const styles = StyleSheet.create({
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 4,
    },
    icon: {
        width: 32,
        height: 32,
        marginRight: 8,
        borderRadius: 6,
        resizeMode: "contain",
    },
});
