import { useAppTheme } from "@/hooks/useAppTheme";
import { Customer, Points } from "@/types/customer";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Chip, Divider, Text } from "react-native-paper";
import PointsCard from "./PointsCard";
import ReferralCard from "./ReferralCard";

interface ProfileViewProps {
    profile: Customer;
    points: Points | null;
    onEdit: () => void;
    onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({
    profile,
    points,
    onEdit,
    onLogout,
}) => {
    const theme = useAppTheme();

    return (
        <View style={{ backgroundColor: theme.colors.surface, }}>
            {/* Header with avatar + info */}
            <View style={styles.header}>
                <Avatar.Image
                    size={96}
                    source={
                        profile.profile_pic_url
                            ? { uri: profile.profile_pic_url }
                            : require("@/assets/images/avatar-placeholder.jpg")
                    }
                />
                <View style={styles.info}>
                    <Text variant="titleLarge">
                        {profile.first_name || profile.last_name
                            ? `${profile.first_name} ${profile.last_name}`
                            : profile.display_name || "Your Name"}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                        {profile.phone}
                    </Text>
                    <Chip
                        style={[styles.chip, { backgroundColor: theme.semanticColors.successContainer }]}
                        selectedColor={profile.is_verified ? theme.semanticColors.success : theme.semanticColors.error}
                    >
                        {profile.is_verified ? "Verified" : "Not Verified"}
                    </Chip>
                </View>
            </View>

            {/* Points + Referral */}
            <PointsCard points={points} />
            <ReferralCard
                referral_code={profile.referral_code}
                referred_by_code={profile.referred_by_code}
            />

            <Divider style={styles.divider} />

            {/* Actions */}
            <View style={styles.actions}>
                <Button
                    mode="outlined"
                    icon="pencil"
                    onPress={onEdit}
                    style={{ flex: 1, borderRadius: theme.roundness, borderColor: theme.colors.onSurface }}
                    textColor={theme.colors.onSurface}
                >
                    Edit Profile
                </Button>
                <Button
                    mode="contained"
                    icon="logout"
                    buttonColor={theme.colors.error}
                    textColor={theme.colors.onError}
                    onPress={onLogout}
                    style={{ flex: 1, borderRadius: theme.roundness, borderColor: theme.colors.onError }}
                >
                    Logout
                </Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        marginBottom: 24,
    },
    info: {
        flex: 1,
    },
    chip: {
        marginTop: 8,
        alignSelf: "flex-start",
    },
    divider: {
        marginVertical: 16,
    },
    actions: {
        flexDirection: "row",
        gap: 12,
    },
});

export default ProfileView;
