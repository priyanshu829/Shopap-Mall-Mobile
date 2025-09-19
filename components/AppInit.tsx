// components/AppInit.tsx
import { useAuthBootstrap } from "@/hooks/useAuthBootstrap";
import { setDevice, setLocation } from "@/redux/slice/appSlice";
import * as Device from "expo-device";
import * as Location from "expo-location";
import { useEffect } from "react";
import { useDispatch } from "react-redux";


export default function AppInit() {
    const dispatch = useDispatch();


    useEffect(() => {
        // Device info (similar to browser detect in web)
        dispatch(
            setDevice({
                brand: Device.brand ?? "",
                model: Device.modelName ?? "",
                os: Device.osName ?? "",
                osVersion: Device.osVersion ?? "",
            })
        );

        // Geolocation
        (async () => {
            try {
                let { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== "granted") {
                    console.warn("Location permission not granted");
                    return;
                }

                const pos = await Location.getCurrentPositionAsync({});
                const { latitude, longitude, accuracy } = pos.coords;

                let formattedAddress = "";
                let pincode = "";

                // Reverse geocode using Expo (built-in, no API key needed)
                const geocode = await Location.reverseGeocodeAsync({
                    latitude,
                    longitude,
                });

                if (geocode?.length > 0) {
                    const first = geocode[0];
                    formattedAddress = `${first.name ?? ""}, ${first.city ?? ""}, ${first.region ?? ""
                        }, ${first.country ?? ""}`;
                    pincode = first.postalCode ?? "";
                }

                dispatch(
                    setLocation({
                        lat: latitude,
                        lng: longitude,
                        accuracy,
                        formattedAddress,
                        pincode,
                    })
                );
            } catch (err) {
                console.error("Error fetching geolocation:", err);
            }
        })();
    }, [dispatch]);

    // Bootstrap authentication (refresh tokens, etc.)
    useAuthBootstrap();

    return null;
}
