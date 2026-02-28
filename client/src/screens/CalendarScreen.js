import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import Calendar from "../components/Calendar";
import {
  getSubmissionDates,
  getSubmissionsByDate,
} from "../db/SubmissionsLocal";
import { useSelectedDate } from "../hooks/useSelectedDate";
import { useAppTheme } from "../theme/ThemeContext";

const formatTime = (dateString) => {
  const d = new Date(dateString);
  return d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function CalendarScreen() {
  const { i18n, t } = useTranslation();
  const navigation = useNavigation();
  const { theme } = useAppTheme();

  const { selectedDate, setSelectedDate } = useSelectedDate();
  const [submissionDates, setSubmissionDates] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadSubmissionDates();
      if (selectedDate) loadSubmissions(selectedDate);
    }, [selectedDate])
  );

  const loadSubmissionDates = async () => {
    const result = await getSubmissionDates();
    setSubmissionDates(result);
  };

  const loadSubmissions = async (date) => {
    const result = await getSubmissionsByDate(date);
    setSubmissions(result);
  };

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Calendar
        locale={i18n.language}
        violationDates={submissionDates}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>
          {t("violations")}
        </Text>

        <FlatList
          data={submissions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.submissionItem}
              onPress={() =>
                navigation.navigate("SubmissionDetails", {
                  id: item.id,
                })
              }
            >
              <Text style={styles.submissionText}>
                {item.description}
              </Text>

              <Text style={styles.submissionDate}>
                {formatTime(item.createdAt)}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {t("noViolations")}
            </Text>
          }
        />
      </View>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    listContainer: {
      flex: 1,
      width: "100%",
      padding: 16,
    },

    listTitle: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 8,
      color: theme.colors.text,
    },

    submissionItem: {
      backgroundColor: theme.colors.card,
      padding: 12,
      borderRadius: 8,
      marginBottom: 8,
      elevation: 2,
    },

    submissionText: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.colors.text,
    },

    submissionMeta: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 4,
    },

    submissionDate: {
      fontSize: 12,
      color: theme.colors.text + "99",
    },

    statusBadge: {
      fontSize: 10,
      fontWeight: "600",
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
      overflow: "hidden",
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
  });