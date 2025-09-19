import { AppButton } from "@/components/common";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLocationSelector } from "@/hooks/useLocationSelector";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { TextInput as PaperInput, Surface, Text } from "react-native-paper";

const GOOGLE_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY!;

export default function SelectLocation() {
  const theme = useAppTheme();
  const router = useRouter();
  const {
    searchText,
    setSearchText,
    selected,
    setSelected,
    fetchAddress,
    getCurrentLocation,
    handleConfirm,
    loading,
    geoError,
  } = useLocationSelector();

  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  /** 🔍 Call Places Autocomplete API */
  const fetchPlaces = useCallback(async (input: string) => {
    if (!input || input.length < 2) {
      setSuggestions([]);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
          input
        )}&key=${GOOGLE_API_KEY}&language=en`
      );
      const data = await res.json();
      setSuggestions(data.predictions || []);
    } catch (err) {
      console.warn("Error fetching places:", err);
    } finally {
      setSearching(false);
    }
  }, []);

  /** 📍 When user selects a place */
  const handlePlaceSelect = async (placeId: string, description: string) => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_API_KEY}`
      );
      const data = await res.json();

      if (data?.result?.geometry?.location) {
        const { lat, lng } = data.result.geometry.location;
        fetchAddress(lat, lng);
        setSelected({
          formattedAddress: description,
          lat,
          lng,
        });
        setSuggestions([]); // hide suggestions
        setSearchText(description);
      }
    } catch (err) {
      console.warn("Error fetching place details:", err);
    }
  };

  const handleMarkerDragEnd = (e: any) => {
    const lat = e.nativeEvent.coordinate.latitude;
    const lng = e.nativeEvent.coordinate.longitude;
    fetchAddress(lat, lng);
  };

  const handleSave = () => {
    handleConfirm();
    router.back();
  };

  return (
    <Surface
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* 🔎 Search Input */}
      {/* <TextInput
        placeholder="Search for a location"
        placeholderTextColor={theme.colors.onSurfaceVariant}
        value={searchText}
        onChangeText={(text) => {
          setSearchText(text);
          fetchPlaces(text);
        }}
        style={[
          styles.searchInput,
          { backgroundColor: theme.colors.surface, color: theme.colors.onSurface },
        ]}
      /> */}
      <PaperInput
        mode="outlined"
        placeholder="Search for a location"
        value={searchText}
        onChangeText={(text) => {
          setSearchText(text);
          fetchPlaces(text);
        }}
        left={<PaperInput.Icon icon="magnify" />}  // 🔍 search icon
        style={styles.searchInput}
        outlineStyle={{ borderRadius: theme.roundness }} // rounded corners
        activeOutlineColor={theme.colors.primary} // color when focused
        placeholderTextColor={theme.colors.onSurfaceVariant}
      />

      {/* 📋 Suggestions */}
      {suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item) => item.place_id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => handlePlaceSelect(item.place_id, item.description)}
            >
              <View
                style={[
                  styles.suggestionItem,
                  { backgroundColor: theme.colors.surface },
                ]}
              >
                <Text style={{ color: theme.colors.onSurface }}>
                  {item.description}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          style={styles.suggestionsList}
        />
      )}



      {/* 🗺️ Map */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: selected?.lat || 12.9716,
          longitude: selected?.lng || 77.5946,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        region={
          selected
            ? {
              latitude: selected.lat,
              longitude: selected.lng,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }
            : undefined
        }
      >
        {selected && (
          <Marker
            coordinate={{ latitude: selected.lat, longitude: selected.lng }}
            draggable
            onDragEnd={handleMarkerDragEnd}
          />
        )}
      </MapView>

      {/* 📍 Error / Info */}
      {geoError && (
        <Text style={{ color: theme.colors.error, marginVertical: 4 }}>
          {geoError}
        </Text>
      )}

      {/* 📌 Buttons */}
      <View style={styles.buttons}>
        <AppButton
          mode="outlined"
          onPress={getCurrentLocation}
          loading={loading}
          style={styles.button}
          icon={"LOCATION"}
        >
          Use My Location
        </AppButton>

        <AppButton
          mode="contained"
          onPress={handleSave}
          style={styles.button}
          disabled={!selected}
        >
          Confirm Location
        </AppButton>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  searchInput: {
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 8,
  },
  suggestionsList: {
    position: "absolute",
    top: 60, // just below your TextInput
    left: 12,
    right: 12,
    maxHeight: 200,
    backgroundColor: "#fff",
    borderRadius: 8,
    zIndex: 10,      // for iOS
    elevation: 10,   // for Android
  },

  suggestionItem: {
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  map: { flex: 1, borderRadius: 12, marginVertical: 8 },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});
