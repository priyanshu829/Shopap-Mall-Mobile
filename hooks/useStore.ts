// hooks/useStore.ts
import api from "@/lib/api";
import {
    selectors,
    setLoading,
    setSelectedLocationId,
    setStore,
} from "@/redux/slice/storesSlice";
import { RootState } from "@/redux/store";
import { StoreDetail, StoreLocation } from "@/types/store";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export const useStore = () => {
    const currentParams = useLocalSearchParams();
    const domain = currentParams.domain as string;
    const dispatch = useDispatch();
    const [hasInitialized, setHasInitialized] = useState(false);

    // Get everything from Redux
    const store = useSelector((state: RootState) =>
        selectors.storeSelector(state)
    );
    const loading = useSelector((state: RootState) =>
        selectors.isLoadingSelector(state)
    );
    const selectedLocationId = useSelector((state: RootState) =>
        selectors.selectedLocationIdSelector(state)
    );
    const currentLocation = useSelector(
        (state: RootState) => state.app.location
    );

    // Utility: find nearest location
    const findNearestLocation = useCallback(
        (locations: StoreDetail["locations"], currentLoc: any) => {
            const calculateDistance = (
                lat1: number,
                lon1: number,
                lat2: number,
                lon2: number
            ) => {
                const R = 6371; // km
                const dLat = ((lat2 - lat1) * Math.PI) / 180;
                const dLon = ((lon2 - lon1) * Math.PI) / 180;
                const a =
                    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos((lat1 * Math.PI) / 180) *
                    Math.cos((lat2 * Math.PI) / 180) *
                    Math.sin(dLon / 2) *
                    Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                return R * c;
            };

            if (!currentLoc?.lat || !currentLoc?.lng) {
                return locations.find((loc) => loc.is_default) || locations[0];
            }

            let nearest = locations[0];
            let minDistance = calculateDistance(
                currentLoc.lat,
                currentLoc.lng,
                locations[0].latitude,
                locations[0].longitude
            );

            for (let i = 1; i < locations.length; i++) {
                const distance = calculateDistance(
                    currentLoc.lat,
                    currentLoc.lng,
                    locations[i].latitude,
                    locations[i].longitude
                );
                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = locations[i];
                }
            }

            return nearest;
        },
        []
    );

    useEffect(() => {
        if (!domain) {
            dispatch(setLoading(false));
            dispatch(setStore(null));
            setHasInitialized(true);
            return;
        }

        // Skip if already loaded for this domain
        if (store && store.store_domain === domain) {
            setHasInitialized(true);
            return;
        }

        const fetchStoreDetails = async () => {
            dispatch(setLoading(true));
            try {
                const response = await api.get(`/store/${domain}`);

                const storeData: StoreDetail = {
                    id: response.id,
                    store_name: response.store_name,
                    product_categories: response.product_categories || [],
                    service_categories: response.service_categories || [],
                    store_domain: response.store_domain,
                    store_type: response.store_type,
                    store_online: response.store_online,
                    store_verified: response.store_verified,
                    locations: response.locations,
                    store_settings: response.store_settings,
                    contact_info: response.contact_info,
                    store_rating: response.store_rating,
                    selected_location_id: undefined,
                };

                if (response.locations?.length > 0) {
                    let finalLocationId: string;

                    if (currentLocation && response.locations.length > 1) {
                        const nearestLocation = findNearestLocation(
                            response.locations,
                            currentLocation
                        );
                        finalLocationId = nearestLocation.id;
                    } else {
                        const defaultLocation =
                            response.locations.find(
                                (loc: StoreLocation) => loc.is_default
                            ) || response.locations[0];
                        finalLocationId = defaultLocation.id;
                    }

                    storeData.selected_location_id = finalLocationId;
                    dispatch(setStore(storeData));
                    dispatch(setSelectedLocationId(finalLocationId));
                } else {
                    dispatch(setStore(storeData));
                }
            } catch (error) {
                console.error("Error fetching store details:", error);
                Alert.alert("Error", "Failed to load store details");
                dispatch(setStore(null));
            } finally {
                dispatch(setLoading(false));
                setHasInitialized(true);
            }
        };

        fetchStoreDetails();
    }, [domain, store, store?.store_domain, currentLocation, findNearestLocation, dispatch]);

    const handleLocationChange = (locationId: string) => {
        dispatch(setSelectedLocationId(locationId));
    };

    return {
        store,
        loading: loading || !hasInitialized,
        selectedLocationId,
        handleLocationChange,
    };
};
