import React from "react";
import { StyleSheet, View } from "react-native";
import { List } from "react-native-paper";
import { AppIcon } from "../common";


export default function ProductPolicies({ product, theme }) {
    return (
        <View style={[styles.container, { marginBottom: theme.spacing.lg }]}>
            <View style={styles.list}>
                <List.Item
                    title="Free delivery available"
                    left={() => <AppIcon name="CHECK_CIRCLE_OUTLINE" color={theme.semanticColors.success} />}
                />
                {product.return_allowed && (
                    <List.Item
                        title="Returns allowed"
                        left={() => <AppIcon name="CHECK_CIRCLE_OUTLINE" />}
                    />
                )}
                {product.exchange_allowed && (
                    <List.Item
                        title="Exchange allowed"
                        left={() => <AppIcon name="CHECK_CIRCLE_OUTLINE" />}
                    />
                )}
                {product.refund_allowed && (
                    <List.Item
                        title="Refund available"
                        left={() => <AppIcon name="CHECK_CIRCLE_OUTLINE" />}
                    />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    headerText: {
        marginLeft: 8,
    },
    list: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#ccc",
    },
});


{/* Section Title */ }
{/* <View style={styles.header}>
                <AppIcon name="CHECK_CIRCLE_OUTLINE" size="MEDIUM" />
                <Text variant="titleMedium" style={styles.headerText}>
                    Our Policies
                </Text>
            </View> */}