import React from "react";
import { Card } from "react-native-paper";
import { WebView } from "react-native-webview";
import { AppIcon } from "../common";

export default function ProductDescription({ description }) {
    return (
        <Card style={{ marginBottom: 16, borderRadius: 12, height: 200 }}>
            <Card.Title
                title="Product Description"
                left={() => <AppIcon name="INFO" size="MEDIUM" />}
            />
            <Card.Content style={{ height: 150 }}>
                <WebView
                    originWhitelist={["*"]}
                    source={{ html: description }}
                    style={{ flex: 1 }}
                />
            </Card.Content>
        </Card>
    )
}
