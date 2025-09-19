import { useAppTheme } from "@/hooks/useAppTheme";
import * as Clipboard from "expo-clipboard";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Card, Chip, Icon, Text } from "react-native-paper";

interface ReferralCardProps {
    referral_code: string;
    referred_by_code?: string;
}

const ReferralCard: React.FC<ReferralCardProps> = ({
    referral_code,
    referred_by_code,
}) => {
    const theme = useAppTheme();
    const handleCopy = async () => {
        await Clipboard.setStringAsync(referral_code);
    };

    return (
        <Card style={[styles.card, { backgroundColor: theme.colors.surface, borderRadius: theme.roundness, borderColor: theme.colors.outline }]} mode="outlined">
            <View style={styles.container}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <Text variant="titleMedium">Your Referral Code:</Text>
                    <View style={styles.row}>
                        <Chip
                            style={{ backgroundColor: theme.semanticColors.infoContainer, }}
                            textStyle={{ color: theme.semanticColors.info }}
                        >{referral_code}</Chip>
                        <Pressable onPress={handleCopy}>
                            <Icon source="content-copy" size={20} />
                        </Pressable>
                    </View>
                </View>

                {referred_by_code && (
                    <View style={styles.referred}>
                        <Text variant="bodyMedium">Referred by:</Text>
                        <Chip style={styles.referredChip}>{referred_by_code}</Chip>
                    </View>
                )}
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {

        marginBottom: 16,
    },
    container: {
        padding: 16,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    // code: {
    //     fontSize: 16,
    // },
    referred: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 12,
        gap: 8,
    },
    referredChip: {
        backgroundColor: "#d0f0d0",
    },
});

export default ReferralCard;
