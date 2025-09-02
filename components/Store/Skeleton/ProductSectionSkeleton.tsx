import { useAppTheme } from "@/hooks/useAppTheme";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Card } from "react-native-paper";

type Props = {
  title?: string;
};

export default function ProductSectionSkeleton({ title }: Props) {
  const theme = useAppTheme();
  const placeholder = { backgroundColor: theme.colors.surfaceVariant };

  return (
    <View style={{ paddingHorizontal:theme.spacing.md,  marginTop: theme.spacing.md }}>
      {/* Title */}
      <View
        style={[
          styles.titleLine,
          { backgroundColor: theme.colors.surfaceVariant },
        ]}
      />

      {/* Product List */}
      <FlatList
        data={[1, 2, 3]}
        horizontal
        keyExtractor={(item) => String(item)}
        showsHorizontalScrollIndicator={false}
        renderItem={() => (
          <Card
            style={{
              marginRight: theme.spacing.md,
              borderRadius: theme.roundness,
              overflow: "hidden",
              width: 180,
              paddingBottom: theme.spacing.sm,
            }}
          >
            {/* Image block with fake discount chip */}
            <View style={{ position: "relative" }}>
              <View style={[styles.imageBlock, placeholder]} />
              <View
                style={[
                  styles.discountChip,
                  { backgroundColor: theme.colors.surfaceVariant },
                ]}
              />
            </View>

            {/* Info Section */}
            <View style={{ padding: theme.spacing.sm }}>
              <View style={[styles.textLine, { width: "80%" }, placeholder]} />
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 6,
                }}
              >
                <View
                  style={[styles.textLine, { width: 50, marginRight: 8 }, placeholder]}
                />
                <View style={[styles.textLine, { width: 40 }, placeholder]} />
              </View>

              <View
                style={[
                  styles.buttonBlock,
                  { backgroundColor: theme.colors.surfaceVariant, marginTop: theme.spacing.sm },
                ]}
              />
            </View>
          </Card>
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
  imageBlock: {
    width: "100%",
    height: 120,
  },
  discountChip: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 50,
    height: 20,
    borderRadius: 12,
  },
  textLine: {
    height: 12,
    borderRadius: 6,
  },
  buttonBlock: {
    height: 36,
    borderRadius: 6,
    width: "100%",
  },
});
