import { useAppTheme } from "@/hooks/useAppTheme";
import { Points } from "@/types/customer";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { AppIcon } from "../common";

interface PointsCardProps {
    points: Points | null;
}

const PointsCard: React.FC<PointsCardProps> = ({ points }) => {
    const theme = useAppTheme();

    return (
        <Card style={[styles.card, { borderRadius: theme.roundness }]} mode="elevated">
            {/* LinearGradient fills the Card. Card background set transparent so gradient shows through */}
            <LinearGradient
                colors={["#f6d365", "#fda085"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
            >
                <View style={styles.container}>
                    <AppIcon
                        name="GIFT"
                        color={theme.colors?.onPrimary ?? "#fff"}
                        style={styles.icon}
                    />
                    <View>
                        <Text style={styles.label}>Points</Text>
                        <Text style={styles.value}>{points?.available_points ?? 0}</Text>
                    </View>
                </View>
            </LinearGradient>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        backgroundColor: "transparent", // important: let gradient show
        overflow: "hidden", // clip gradient to rounded corners
    },
    gradient: {
        // fill the card and provide padding for content
        padding: 18,
    },
    container: {
        flexDirection: "row",
        alignItems: "center",
        // gap isn't supported in RN; use margin on icon instead
    },
    icon: {
        marginRight: 16,
    },
    label: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    value: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "700",
    },
});

export default PointsCard;
