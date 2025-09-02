import api from "@/lib/api";
import { RootState } from "@/redux/store";
import { StoreDetailsResponse } from "@/types/store";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export function useStoreDetails() {
  const { domain } = useLocalSearchParams<{ domain?: string }>();
  const [store, setStore] = useState<StoreDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null)

  const currentLocation = useSelector((state: RootState) => state.app.location)

    const findNearestLocation = React.useCallback((locations: any[], currentLoc: any) => {
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
      const R = 6371
      const dLat = ((lat2 - lat1) * Math.PI) / 180
      const dLon = ((lon2 - lon1) * Math.PI) / 180
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
      return R * c
    }

    if (!currentLoc?.latitude || !currentLoc?.longitude) {
      return locations.find(loc => loc.is_default) || locations[0]
    }

    let nearest = locations[0]
    let minDistance = calculateDistance(
      currentLoc.latitude,
      currentLoc.longitude,
      locations[0].latitude,
      locations[0].longitude,
    )

    for (let i = 1; i < locations.length; i++) {
      const distance = calculateDistance(
        currentLoc.latitude,
        currentLoc.longitude,
        locations[i].latitude,
        locations[i].longitude,
      )
      if (distance < minDistance) {
        minDistance = distance
        nearest = locations[i]
      }
    }

    return nearest
  }, [])

  useEffect(() => {
    if (!domain) {
      setError("No domain provided");
      setLoading(false);
      return;
    }

  const fetchStore = async () => {
    try {
      setLoading(true);
      setError(null);

      const data: StoreDetailsResponse = await api.get(`/store/${domain}`);
      setStore(data);

      if (data.locations?.length > 0) {
            if (currentLocation && data.locations.length > 1) {
              const nearestLocation = findNearestLocation(data.locations, currentLocation)
              setSelectedLocationId(nearestLocation.id)
            } else {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const defaultLocation = data.locations.find((loc: any) => loc.is_default) || data.locations[0]
              setSelectedLocationId(defaultLocation.id || null)
            }
          }

    } catch (err: any) {
    setError(err.message ?? "Unknown error");
    setStore(null);
  } finally {
    setLoading(false);
  }
};

    fetchStore();
  }, [domain]);

  return { store, selectedLocationId, setSelectedLocationId, loading, error };
}
