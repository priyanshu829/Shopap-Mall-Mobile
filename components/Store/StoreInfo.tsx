import { AppIcon } from "@/components/common";
import { useAppTheme } from "@/hooks/useAppTheme";
import { StoreDetailsResponse } from "@/types/store";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Linking, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Chip, Divider, IconButton, Menu, Surface, Text } from "react-native-paper";
import StoreInfoSkeleton from "./Skeleton/storeInfoSkeleton";


interface Props {
  store: StoreDetailsResponse;
  selectedLocationId: string | null;
  onLocationChange: (locationId: string) => void;
  loading?: boolean;
}





export default function StoreInfo({ loading, store, selectedLocationId, onLocationChange }: Props) {
  const theme = useAppTheme();
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  const selectedLocation = store.locations?.find(loc => loc.id === selectedLocationId);

  /** Format category names like web version */
  const formatCategoryName = (c: string) =>
    c
      .split("_")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");

  /** Handle Actions */
  const handleViewOnMap = () => {
    if (selectedLocation?.latitude && selectedLocation?.longitude) {
      Linking.openURL(
        `https://www.google.com/maps/search/?api=1&query=${selectedLocation.latitude},${selectedLocation.longitude}`
      );
    } else if (selectedLocation?.formattedAddress) {
      Linking.openURL(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedLocation.formattedAddress)}`
      );
    }
  };

  const handleWhatsAppClick = () => {
    if (store.contact_info?.whatsapp) {
      const phone = store.contact_info.whatsapp.replace(/\D/g, "");
      const msg = `Hi! I found your store "${store.store_name}" on ShopAp. I'd like to know more about your products.`;
      Linking.openURL(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
    }
  };

  const handleBrowseProducts = () => {
    router.push(`/store/${store.store_domain}/product`);
  };

  if(loading) return <StoreInfoSkeleton/>

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.surface }]} elevation={2}>
      {/* Store Title + Rating */}
      <View style={styles.header}>
        <Text variant="titleLarge" style={{ color: theme.colors.onSurface, flex: 1 }}>
          {store.store_name}
        </Text>
        <Chip
          icon={({ size }) =>
            store.store_rating > 0 ? (
              <AppIcon name="STAR" size={size} color={theme.colors.onPrimary} />
            ) : undefined
          }
          style={{
            backgroundColor: theme.utilityColors.ratings,
          }}
          textStyle={{ color: theme.colors.onPrimary }}
        >
          {store.store_rating > 0 ? store.store_rating.toFixed(1) : "New"}
        </Chip>
      </View>

      {/* Location (Dropdown if multiple) */}
      {store.locations && store.locations.length > 1 ? (
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TouchableOpacity
              style={[
                styles.location,
                {
                  borderColor: theme.colors.outline,
                  backgroundColor: theme.colors.surfaceVariant,
                },
              ]}
              onPress={() => setMenuVisible(true)}
            >
              <AppIcon name="LOCATION" color={theme.colors.primary} />
              <Text style={{ color: theme.colors.onSurface, marginLeft: theme.spacing.xs }}>
                {selectedLocation?.name ||
                  `${selectedLocation?.city}, ${selectedLocation?.state}`}
              </Text>
              <AppIcon name="DOWN" style={{ marginLeft: "auto" }} />
            </TouchableOpacity>
          }
        >
          {store.locations.map(loc => (
            <Menu.Item
              key={loc.id}
              onPress={() => {
                onLocationChange(loc.id);
                setMenuVisible(false);
              }}
              title={loc.name || `${loc.city}, ${loc.state}`}
            />
          ))}
        </Menu>
      ) : selectedLocation ? (
        <View
          style={[
            styles.location,
            {
              backgroundColor: theme.colors.primaryContainer,
            },
          ]}
        >
          <AppIcon name="LOCATION" color={theme.colors.primary} />
          <Text style={{ color: theme.colors.onPrimaryContainer, marginLeft: theme.spacing.xs }}>
            {selectedLocation.name || `${selectedLocation.city}, ${selectedLocation.state}`}
          </Text>
        </View>
      ) : null}

      {/* Delivery Options */}
      {store.store_settings?.delivery_settings && (
        <View style={{ marginTop: theme.spacing.md }}>
          <Text
            variant="titleMedium"
            style={{ color: theme.colors.onSurface, marginBottom: theme.spacing.sm }}
          >
            Delivery Options
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {/* In-Store Pickup (always available) */}
            <Surface
              style={[
                styles.optionCard,
                { borderColor: theme.utilityColors.inStorePickup },
              ]}
              elevation={2}
            >
              <AppIcon name="STORE" color={theme.utilityColors.inStorePickup} />
              <Text variant="titleSmall">In-Store Pickup</Text>
              <Text style={styles.optionText}>On confirmation</Text>
              <Text style={styles.optionText}>Charge: Free</Text>
            </Surface>

            {/* Home Delivery */}
            {store.store_settings.delivery_settings.allow_order_delivery && (
              <Surface
                style={[
                  styles.optionCard,
                  { borderColor: theme.utilityColors.homeDelivery },
                ]}
                elevation={2}
              >
                <AppIcon name="CAR" color={theme.utilityColors.homeDelivery} />
                <Text variant="titleSmall">Home Delivery</Text>
                <Text style={styles.optionText}>
                  {store.store_settings.delivery_settings.order_delivery_time}{" "}
                  {store.store_settings.delivery_settings.order_delivery_unit}
                </Text>
                <Text style={styles.optionText}>
                  Charge: ₹{store.store_settings.delivery_settings.order_delivery_charge}
                </Text>
              </Surface>
            )}

            {/* Express Delivery */}
            {store.store_settings.delivery_settings.allow_express_delivery && (
              <Surface
                style={[
                  styles.optionCard,
                  { borderColor: theme.utilityColors.expressDelivery },
                ]}
                elevation={2}
              >
                <AppIcon
                  name="FLASH"
                  color={theme.utilityColors.expressDelivery}
                />
                <Text variant="titleSmall">Express Delivery</Text>
                <Text style={styles.optionText}>
                  {store.store_settings.delivery_settings.express_delivery_time}{" "}
                  {store.store_settings.delivery_settings.express_delivery_unit}
                </Text>
                <Text style={styles.optionText}>
                  Charge: ₹{store.store_settings.delivery_settings.express_delivery_charge}
                </Text>
              </Surface>
            )}
          </ScrollView>
        </View>
      )}


      {/* Categories Chips */}
      <View style={styles.chipsRow}>
        {[...(store.product_categories || []), ...(store.service_categories || [])].map(
          (c, index) => {
            const color = theme.categoryPalette[index % theme.categoryPalette.length];
            return (
              <Chip
                key={c}
                mode="outlined"
                style={{
                  margin: theme.spacing.xs,
                  borderColor: color,
                  backgroundColor: `${color}20`,
                }}
                textStyle={{ color }}
              >
                {formatCategoryName(c)}
              </Chip>
            );
          }
        )}
      </View>

      <Divider style={{ marginVertical: theme.spacing.md }} />

      {/* Verified / Online + Action Icons */}
      <View style={styles.footer}>
        <View style={{ flexDirection: "row" }}>
          <Chip
            icon={({ size }) => (
              <AppIcon
                name="LOCK"
                size={size}
                color={store.store_verified ? theme.utilityColors.verified : theme.utilityColors.notVerified}
              />
            )}
            mode="outlined"
            style={{
              marginRight: theme.spacing.sm,
              borderColor: store.store_verified
                ? theme.utilityColors.verified
                : theme.utilityColors.notVerified,
              backgroundColor: `${
                store.store_verified ? theme.utilityColors.verified : theme.utilityColors.notVerified
              }20`,
            }}
            textStyle={{
              color: store.store_verified
                ? theme.utilityColors.verified
                : theme.utilityColors.notVerified,
            }}
          >
            {store.store_verified ? "Verified" : "Not Verified"}
          </Chip>

          <Chip
            icon={({ size }) => (
              <AppIcon
                name="WIFI"
                size={size}
                color={store.store_online ? theme.utilityColors.online : theme.utilityColors.offline}
              />
            )}
            mode="outlined"
            style={{
              borderColor: store.store_online
                ? theme.utilityColors.online
                : theme.utilityColors.offline,
              backgroundColor: `${
                store.store_online ? theme.utilityColors.online : theme.utilityColors.offline
              }20`,
            }}
            textStyle={{
              color: store.store_online
                ? theme.utilityColors.online
                : theme.utilityColors.offline,
            }}
          >
            {store.store_online ? "Online" : "Offline"}
          </Chip>
        </View>

        {/* Actions */}
        <View style={{ flexDirection: "row" }}>
          <IconButton
            icon={({size}) => <AppIcon name="STORE" size={size} color={theme.colors.onPrimary} />}
            onPress={handleBrowseProducts}
            style={styles.actionIcon}
            containerColor={theme.colors.onBackground}
          />
          {store.contact_info?.whatsapp && (
            <IconButton
              icon={({size}) => <AppIcon name="WHATSAPP" size={size} color={theme.colors.onPrimary} />}
              onPress={handleWhatsAppClick}
              style={styles.actionIcon}
              containerColor={theme.colors.onBackground}
            />
          )}
          {selectedLocation && (
            <IconButton
              icon={({size}) => <AppIcon name="LOCATION" size={size} color={theme.colors.onPrimary} />}
              onPress={handleViewOnMap}
              style={styles.actionIcon}
              containerColor={theme.colors.onBackground}
            />
          )}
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
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
    marginVertical: 8,
    borderWidth: 1,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionIcon: {
    marginLeft: 8,
  },
  optionCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: "center",
    width: 140,
  },
  optionText: {
    fontSize: 12,
    marginTop: 2,
  },
});

