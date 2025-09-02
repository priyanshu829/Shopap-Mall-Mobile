import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Surface } from "react-native-paper";

export default function StoreInfoSkeleton() {
  const theme = useAppTheme();
  const placeholderColor = theme.colors.surfaceVariant;

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.surface }]} elevation={2}>
      {/* Store Title + Rating */}
      <View style={styles.header}>
        <View style={[styles.line, { width: "60%", height: 20, backgroundColor: placeholderColor }]} />
        <View style={[styles.chip, { backgroundColor: placeholderColor }]} />
      </View>

      {/* Location */}
      <View style={[styles.location, { backgroundColor: placeholderColor }]} />

      {/* Delivery Options */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }}>
        {[1, 2].map((i) => (
          <View key={i} style={[styles.optionCard, { backgroundColor: placeholderColor }]} />
        ))}
      </ScrollView>

      {/* Categories */}
      <View style={styles.chipsRow}>
        {[1, 2, 3].map((i) => (
          <View key={i} style={[styles.chip, { backgroundColor: placeholderColor }]} />
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={{ flexDirection: "row" }}>
          <View style={[styles.chip, { backgroundColor: placeholderColor, marginRight: 8 }]} />
          <View style={[styles.chip, { backgroundColor: placeholderColor }]} />
        </View>
        <View style={{ flexDirection: "row" }}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={[styles.iconCircle, { backgroundColor: placeholderColor }]} />
          ))}
        </View>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 16,
    marginTop: -14
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    justifyContent: "space-between",
  },
  line: {
    borderRadius: 6,
  },
  chip: {
    height: 28,
    borderRadius: 14,
    minWidth: 60,
    marginVertical: 4,
  },
  location: {
    height: 32,
    borderRadius: 8,
    marginVertical: 12,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 12,
    gap: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  optionCard: {
    width: 140,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginLeft: 8,
  },
});
