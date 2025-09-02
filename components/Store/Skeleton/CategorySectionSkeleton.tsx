import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

type Props = {
  title?: string;
};

export default function CategorySectionSkeleton({ title }: Props) {
  const theme = useAppTheme();
  const placeholderColor = theme.colors.surfaceVariant;

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      {/* Title */}
      <View
        style={[
          styles.titleLine,
          { marginHorizontal: theme.spacing.md, backgroundColor: placeholderColor },
        ]}
      />

      {/* Categories List */}
      <FlatList
        data={[1, 2, 3, 4, 5]}
        horizontal
        keyExtractor={(item) => String(item)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: theme.spacing.md }}
        renderItem={() => (
          <View style={{ alignItems: "center", marginRight: theme.spacing.lg, width: 80 }}>
            <View style={[styles.circle, { backgroundColor: placeholderColor }]} />
            <View style={[styles.label, { backgroundColor: placeholderColor }]} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  titleLine: {
    height: 20,
    borderRadius: 6,
    width: 120,
    marginBottom: 12,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 6,
  },
  label: {
    width: 50,
    height: 12,
    borderRadius: 6,
  },
});
