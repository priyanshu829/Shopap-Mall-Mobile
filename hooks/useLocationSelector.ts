import { setLocation } from "@/redux/slice/appSlice";
import { RootState } from "@/redux/store";
import * as Location from "expo-location";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

type LocationState = {
  formattedAddress: string;
  pincode?: string;
  lat: number;
  lng: number;
  accuracy?: number;
};

const defaultCenter = { lat: 12.9716, lng: 77.5946 };
const mapsApiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY!;

export function useLocationSelector() {
  const dispatch = useDispatch();
  const location = useSelector((state: RootState) => state.app.location);

  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [selected, setSelected] = useState<LocationState | null>(location);

  useEffect(() => {
    setSelected(location);
    setSearchText(location?.formattedAddress || "");
  }, [location]);

  /** 🔹 Fetch address from lat/lng using Google Geocoding API */
  const fetchAddress = useCallback(async (lat: number, lng: number) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${mapsApiKey}`
      );
      const data = await res.json();

      if (data.status === "OK" && data.results.length > 0) {
        const formattedAddress = data.results[0].formatted_address;
        const addressComponents = data.results[0].address_components;
        const postalCodeComponent = addressComponents.find((comp: any) =>
          comp.types.includes("postal_code")
        );
        const pincode = postalCodeComponent ? postalCodeComponent.long_name : "";

        setSelected({ formattedAddress, pincode, lat, lng });
        setSearchText(formattedAddress);
      } else {
        setGeoError("Could not fetch address for this location.");
      }
    } catch {
      setGeoError("Failed to fetch address.");
    } finally {
      setLoading(false);
    }
  }, []);

  /** 🔹 Get current GPS location using Expo */
  const getCurrentLocation = useCallback(async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setGeoError("Permission denied. Showing Bangalore by default.");
        setSelected({ ...defaultCenter, formattedAddress: "Bangalore" });
        return;
      }

      const pos = await Location.getCurrentPositionAsync({});
      const { latitude, longitude, accuracy } = pos.coords;

      await fetchAddress(latitude, longitude);

      setSelected((prev) => ({
        ...prev!,
        lat: latitude,
        lng: longitude,
        accuracy,
      }));
      setGeoError(null);
    } catch (err: any) {
      setGeoError("Failed to get current location.");
      setSelected({
        ...defaultCenter,
        formattedAddress: "Bangalore",
      });
    } finally {
      setLoading(false);
    }
  }, [fetchAddress]);

  /** 🔹 Confirm and dispatch to Redux */
  const handleConfirm = useCallback(() => {
    if (selected) {
      dispatch(setLocation(selected));
    }
  }, [dispatch, selected]);

  return {
    searchText,
    setSearchText,
    loading,
    geoError,
    selected,
    setSelected,
    fetchAddress,
    getCurrentLocation,
    handleConfirm,
  };
}
