import { AppButton, AppIcon, AppTextInput } from "@/components/common";
import { useAppTheme } from "@/hooks/useAppTheme";
import { setLocation } from "@/redux/slice/locationSlice";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { Surface, Text } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

export default function SelectLocation() {
  const theme = useAppTheme();
  const router = useRouter();
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");

  const currentLocation = useSelector((state: any) => state.location.name);

  const locations = [
    "Use My Location",
    "New York",
    "Los Angeles",
    "Chicago",
    "Houston",
    "San Francisco",
  ];

  const handleSetLocation = () => {
    if (!query) return;
    dispatch(setLocation({ name: query }));
    router.back();
  };

  const handleSelect = (location: string) => {
    dispatch(setLocation({ name: location }));
    router.back(); // Go back to previous screen
  };

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <AppTextInput
        leftIcon="LOCATION"
        placeholder="Enter your location"
        value={query}
        onChangeText={setQuery}
        style={{ color: theme.colors.onBackground }}
      />

      <FlatList
        data={locations.filter(l => l.toLowerCase().includes(query.toLowerCase()))}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleSelect(item)}>
            <View style={[styles.locationItem, { backgroundColor: theme.colors.surface }]}>
              {item === "Use My Location" && (
                <AppIcon name="CURRENT_LOCATION" color={theme.colors.primary} style={{ marginRight: 8 }} />
              )}
              <Text style={{ color: theme.colors.onSurface }}>{item}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <AppButton
        mode="contained"
        onPress={handleSetLocation}
        style={styles.button}
      >
        Set Location
      </AppButton>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  locationItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  button: {
    marginTop: 16,
  },
});
