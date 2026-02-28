import { useCallback, useState } from "react";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../storage/keys";
import { useFocusEffect } from "@react-navigation/native";

export function useLocation() {
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      setLoading(true);

      const cached = await AsyncStorage.getItem(STORAGE_KEYS.LAST_LOCATION);
      if (cached) setCoords(JSON.parse(cached));

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setError("Permission denied");
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setCoords(loc.coords);

      await AsyncStorage.setItem(
        STORAGE_KEYS.LAST_LOCATION,
        JSON.stringify(loc.coords)
      );

      setLoading(false);
    } catch {
      setError("Location error");
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  return { coords, loading, error };
}
