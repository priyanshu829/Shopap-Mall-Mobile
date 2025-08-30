import { useSearchStore } from "@/hooks/useSearchStore";
import React from "react";
import { View } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { AppTextInput } from "./common";

const SearchStoreInput = () => {
  const theme = useAppTheme();
  const { query, setQuery, searchStores, clearSearch } = useSearchStore();

  const rightIcon = query.trim() ? "CLOSE" : ""; // ⬅️ search vs clear

  return (
    <View
      style={{
        paddingHorizontal: theme.spacing.md,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.sm,
      }}
    >
      <AppTextInput
        label="Search stores, products"
        value={query}
        mode="flat"
        onChangeText={setQuery}
        rightIcon={rightIcon}
        onRightIconPress={query.trim() ? clearSearch : searchStores}
        returnKeyType="search"
        onSubmitEditing={searchStores}
        style={{
          backgroundColor: theme.colors.surface,
          color: theme.colors.onSurface,
          borderRadius: theme.borderRadius.medium,
        }}
        theme={{
          colors: {
            primary: theme.colors.primary,
            text: theme.colors.onSurface,
            placeholder: theme.colors.onSurfaceVariant,
          },
        }}
      />
    </View>
  );
};

export default SearchStoreInput;
