import { useAppTheme } from "@/hooks/useAppTheme";
import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Surface, Text } from "react-native-paper";
import { AppIcon } from "./common";

export default function LocationBar() {
  const theme = useAppTheme();
  const router = useRouter();

  const handlePress = () => {
    // Navigate to location input page
    router.push("/select-location");
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Surface style={[styles.locationContainer, { backgroundColor: theme.colors.surface }]}>
        <AppIcon name="LOCATION" color={theme.colors.primary} />
        <View style={{ marginLeft: 10 }}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Showing Stores For
          </Text>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
            Select Location
          </Text>
        </View>
      </Surface>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 16,
    marginBottom: 10,
    elevation: 2, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
});

