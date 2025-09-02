import { useAppTheme } from "@/hooks/useAppTheme";
import { RootState } from "@/redux/store";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ActivityIndicator, Card } from "react-native-paper";
import { useSelector } from "react-redux";

export default function StoresList() {
  const theme = useAppTheme();
  const router = useRouter();  
  const { data: stores, loading } = useSelector(
    (state: RootState) => state.store
  );

  // ✅ Show loading state
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          animating
          size="large"
          color={theme.colors.primary}
        />
        <Text style={{ color: theme.colors.onBackground, marginTop: 8 }}>
          Loading stores...
        </Text>
      </View>
    );
  }

  // ✅ Show empty state
  if (stores.length === 0) {
    return (
      <Text style={[styles.emptyText, { color: theme.colors.onBackground }]}>
        No stores found
      </Text>
    );
  }

  

  // ✅ Show stores list
  return (
    <FlatList
      data={stores}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.listContainer,
        { padding: theme.spacing.md },
      ]}
      renderItem={({ item }) => (
        <Card
          style={[
            styles.card,
            {
              borderRadius: theme.borderRadius.large,
              backgroundColor: theme.colors.surface,
            },
          ]}
           onPress={() => router.push(`/store/${item.store_domain || item.id}`)}
        >
          <View style={[styles.row, { padding: theme.spacing.sm }]}>
            <Image source={{ uri: item.logo_url }} style={styles.image} />
            <View style={styles.info}>
              <Text
                style={[styles.title, { color: theme.colors.onSurface }]}
                numberOfLines={1}
              >
                {item.store_name}
              </Text>
              <Text
                numberOfLines={2}
                style={[styles.desc, { color: theme.colors.onSurfaceVariant }]}
              >
                {item.description}
              </Text>
              <Text style={[styles.meta, { color: theme.colors.outline }]}>
                ⭐ {item.store_rating} | {item.distance.toFixed(2)} km
              </Text>
            </View>
          </View>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    // spacing from theme
  },
  card: {
    marginBottom: 10,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  desc: {
    fontSize: 13,
    marginVertical: 4,
  },
  meta: {
    fontSize: 12,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
});
