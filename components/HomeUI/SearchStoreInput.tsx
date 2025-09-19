import { useAppTheme } from "@/hooks/useAppTheme";
import React, { useRef } from "react";
import { TextInput, View } from "react-native";
import { AppTextInput } from "../common";

const SearchStoreInput = ({ filters, handleFiltersChange }) => {
  const theme = useAppTheme();
  const inputRef = useRef<TextInput>(null); // 🔑 hold ref to input

  const query = filters.searchQuery;

  const handleChange = (text: string) => {
    handleFiltersChange({ ...filters, searchQuery: text });
  };

  const clearSearch = () => {
    handleFiltersChange({ ...filters, searchQuery: "" });
    inputRef.current?.blur(); // 🔑 remove focus (hide cursor & keyboard)
  };

  return (
    <View>
      <AppTextInput
        ref={inputRef} // 🔑 attach ref
        label="Search stores, products"
        value={query}
        mode="flat"
        onChangeText={handleChange}
        rightIcon={query.trim() ? "CLOSE" : "SEARCH"}
        onRightIconPress={query.trim() ? clearSearch : undefined}
        returnKeyType="search"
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
