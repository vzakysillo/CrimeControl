import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from "react-native";
import { useEffect, useRef, useState } from "react";
import MapView, { Marker } from "react-native-maps";
import { getSubmissionsByDate } from "../db/SubmissionsLocal";
import { useTranslation } from "react-i18next";
import { useLocation } from "../hooks/useLocation";
import { useSelectedDate } from "../hooks/useSelectedDate";
import ViolationList from "../components/ViolationList";

const MAX_VISIBLE = 3;

export default function MapScreen({ navigation }) {
  const { t } = useTranslation();
  const { coords, loading, error } = useLocation();
  const { selectedDate } = useSelectedDate();

  const [submissions, setSubmissions] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const mapRef = useRef(null);

  useEffect(() => {
    loadSubmissions();
  }, [selectedDate]);

  const loadSubmissions = async () => {
    try {
      setRefreshing(true);

      const result = await getSubmissionsByDate(selectedDate);

      const sorted = result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setSubmissions(sorted);
    } catch (e) {
      console.log("Error loading submissions:", e);
    } finally {
      setRefreshing(false);
    }
  };

  const focusOnSubmission = (v) => {
    mapRef.current?.animateToRegion(
      {
        latitude: v.latitude,
        longitude: v.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      },
      500
    );
  };

  if (loading)
    return (
      <Center>
        <ActivityIndicator size="large" />
        <Text>{t("loading")}</Text>
      </Center>
    );

  if (error || !coords)
    return (
      <Center>
        <Text>{t("location_required")}</Text>
      </Center>
    );

  const latestSubmissions = submissions.slice(0, MAX_VISIBLE);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 10,
          longitudeDelta: 10,
        }}
      >
        <Marker
          coordinate={coords}
          title={t("you_are_here")}
          pinColor="green"
        />

        {submissions.map((v) => (
          <Marker
            key={v.id}
            coordinate={{
              latitude: v.latitude,
              longitude: v.longitude,
            }}
            pinColor="red"
            onPress={() => {
              focusOnSubmission(v);
              setTimeout(() => {
                navigation.navigate("SubmissionDetails", { id: v.id });
              }, 300);
            }}
          />
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.reloadButton}
        onPress={loadSubmissions}
        disabled={refreshing}
      >
        {refreshing ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.reloadText}>{t("refresh")}</Text>
        )}
      </TouchableOpacity>

      <ViolationList
        violations={latestSubmissions}
        selectedDate={selectedDate}
        onPressItem={(v) => {
          focusOnSubmission(v);
          navigation.navigate("SubmissionDetails", { id: v.id });
        }}
      />
    </View>
  );
}

const Center = ({ children }) => (
  <View style={styles.center}>{children}</View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },

  reloadButton: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    elevation: 5,
  },

  reloadText: {
    color: "#fff",
    fontWeight: "600",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});