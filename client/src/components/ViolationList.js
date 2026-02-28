import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

export default function ViolationList({
  violations,
  selectedDate,
  onPressItem,
}) {
  const { t } = useTranslation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  return (
    <View style={styles.violationList}>
      <Text style={styles.listTitle}>
        {t("violation")} ({selectedDate})
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {violations.length === 0 && (
          <Text style={styles.emptyText}>—</Text>
        )}

        {violations.map((v) => (
          <TouchableOpacity
            key={v.id}
            style={styles.violationItem}
            onPress={() => onPressItem(v)}
          >
            <Text style={styles.violationText} numberOfLines={2}>
              {v.description}
            </Text>

            <Text style={styles.violationDate}>
              {new Date(v.createdAt)
                .toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    violationList: {
      position: "absolute",
      top: 40,
      left: 10,
      width: 200,
      maxHeight: 320,
      backgroundColor: isDark
        ? theme.colors.card
        : "rgba(255,255,255,0.95)",
      borderRadius: 10,
      padding: 8,
      elevation: 4,
    },

    listTitle: {
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 6,
      fontSize: 13,
      color: theme.colors.text,
    },

    emptyText: {
      textAlign: "center",
      color: theme.colors.text + "88",
      marginTop: 20,
    },

    violationItem: {
      paddingVertical: 6,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? "#333" : "#ddd",
    },

    violationText: {
      fontSize: 12,
      fontWeight: "500",
      color: theme.colors.text,
    },

    violationDate: {
      fontSize: 10,
      color: theme.colors.text + "99",
      textAlign: "right",
    },
  });
