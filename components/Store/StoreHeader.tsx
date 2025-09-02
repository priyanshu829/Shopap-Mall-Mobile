import { useAppTheme } from "@/hooks/useAppTheme";
import { StoreDetailsResponse } from "@/types/store";
import React from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { Surface } from "react-native-paper";
import Carousel from "react-native-reanimated-carousel";
import StoreHeaderSkeleton from "./Skeleton/StoreHeaderSkeleton";

interface Props {
  store?: StoreDetailsResponse; // optional so skeleton can show
  loading?: boolean;
}

const { width } = Dimensions.get("window");

export default function StoreHeader({ store, loading }: Props) {
  const theme = useAppTheme();

  if (loading) {
    return <StoreHeaderSkeleton />
  }

  const enabledBanners =
    store?.store_settings?.shopap_mall_settings?.home_page?.banners?.filter(
      (banner) => banner.enabled
    ) || [];

  const hasBanners = enabledBanners.length > 0;

  if (!hasBanners) {
    // fallback: show store logo if no banners available
    return (
      <Surface style={styles.bannerContainer}>
        <Image
          source={{ uri: "" }}
          style={styles.bannerImage}
        />
      </Surface>
    );
  }

  return (
    <Surface style={styles.bannerContainer}>
      <Carousel
        loop
        autoPlay
        autoPlayInterval={3000}
        width={width}
        height={180}
        data={enabledBanners}
        scrollAnimationDuration={800}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.image }}
            style={styles.bannerImage}
          />
        )}
      />
      {/* Pagination dots */}
      <View style={styles.pagination}>
        {enabledBanners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === 0
                    ? theme.colors.primary
                    : theme.colors.surfaceDisabled,
              },
            ]}
          />
        ))}
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    height: 180,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  pagination: {
    position: "absolute",
    bottom: 10,
    flexDirection: "row",
    alignSelf: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
