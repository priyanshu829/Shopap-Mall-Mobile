import HomeSlider from "@/components/HomeSlider";
import SearchStoreInput from "@/components/SearchStoreInput";
import StoresList from "@/components/StoresList";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLocationWatcher } from "@/hooks/useLocationWatcher";
import React from "react";
import { StyleSheet } from "react-native";
import { Surface } from "react-native-paper";
import LocationBar from "../../components/LocationBar";

export default function HomeScreen() {
  const theme = useAppTheme();
  useLocationWatcher()

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <LocationBar />
        <HomeSlider />
        <SearchStoreInput/>
        <StoresList />
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  }
});


