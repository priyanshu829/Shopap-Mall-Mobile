import HomeSlider from "@/components/HomeSlider";
import SearchStoreInput from "@/components/searchStoreInput";
import StoresList from "@/components/storesList";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLocationWatcher } from "@/hooks/useLocationWatcher";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Surface } from "react-native-paper";
import LocationBar from "../../components/LocationBar";

export default function HomeScreen() {
  const theme = useAppTheme();
  useLocationWatcher()

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        style={{ flex: 1 }}
        >
        <LocationBar />
        <HomeSlider />
        <SearchStoreInput/>
        <StoresList />
      </ScrollView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 10,
    paddingHorizontal: 0,
  },
});


