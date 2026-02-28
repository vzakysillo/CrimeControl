import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useEffect, useState } from "react";
import { getSubmissionById } from "../db/SubmissionsLocal";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

export default function SubmissionDetailsScreen({ route }) {
  const { id } = route.params;
  const { t } = useTranslation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    loadSubmission();
  }, []);

  const loadSubmission = async () => {
    const result = await getSubmissionById(id);
    setSubmission(result);
  };

  if (!submission) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>{t("loading")}</Text>
      </View>
    );
  }

  const statusStyle = {
    pending: styles.status_pending,
    approved: styles.status_approved,
    rejected: styles.status_rejected,
  }[submission.status] ?? styles.status_pending;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>{t("description")}</Text>
        <Text style={styles.text}>{submission.description}</Text>

        {submission.category && (
          <>
            <Text style={styles.label}>{t("category")}</Text>
            <Text style={styles.text}>{t(`categories.${submission.category}`)}</Text>
          </>
        )}

        <Text style={styles.label}>{t("date")}</Text>
        <Text style={styles.text}>
          {submission.createdAt.slice(0, 10)}
        </Text>

        {submission.photoBase64 && (
          <>
            <Text style={styles.label}>{t("photo")}</Text>
            <Image
              style={styles.image}
              source={{
                uri: `data:image/jpeg;base64,${submission.photoBase64}`,
              }}
            />
          </>
        )}

        <Text style={styles.label}>{t("location")}</Text>

        <MapView
          style={styles.map}
          initialRegion={{
            latitude: submission.latitude,
            longitude: submission.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: submission.latitude,
              longitude: submission.longitude,
            }}
          />
        </MapView>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      backgroundColor: theme.colors.background,
    },

    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.background,
    },

    loadingText: {
      color: theme.colors.text,
      fontSize: 16,
    },

    card: {
      width: "100%",
      maxWidth: 420,
      padding: 20,
      borderRadius: 12,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
    },

    label: {
      marginTop: 14,
      marginBottom: 4,
      fontWeight: "500",
      color: theme.colors.text,
    },

    text: {
      fontSize: 15,
      color: theme.colors.text,
    },

    statusBadge: {
      fontSize: 12,
      fontWeight: "600",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 4,
      overflow: "hidden",
      alignSelf: "flex-start",
      textTransform: "uppercase",
    },

    status_pending: {
      backgroundColor: "#FFF3CD",
      color: "#856404",
    },

    status_approved: {
      backgroundColor: "#D1E7DD",
      color: "#0A3622",
    },

    status_rejected: {
      backgroundColor: "#F8D7DA",
      color: "#58151C",
    },

    image: {
      width: "100%",
      height: 220,
      borderRadius: 10,
      marginTop: 10,
    },

    map: {
      width: "100%",
      height: 220,
      borderRadius: 10,
      marginTop: 10,
    },
  });