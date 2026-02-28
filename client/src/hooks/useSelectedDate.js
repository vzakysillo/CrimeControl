import { useCallback, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../storage/keys";
import { useFocusEffect } from "@react-navigation/native";

const getTodayLocal = () => {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
};

export function useSelectedDate() {
  const [selectedDate, setSelectedDateState] = useState(getTodayLocal());

  const load = async () => {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_DATE);
    if (saved) setSelectedDateState(saved);
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const setSelectedDate = async (date) => {
    setSelectedDateState(date);
    await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_DATE, date);
  };

  return { selectedDate, setSelectedDate };
}
