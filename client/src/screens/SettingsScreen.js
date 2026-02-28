import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import { useTranslation } from "react-i18next";
import { changeLanguage } from "../i18n";
import { useAppTheme } from "../theme/ThemeContext";

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme, theme } = useAppTheme();
  const styles = createStyles(theme, isDark);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{t("language")}</Text>

        <View style={styles.languageRow}>
          <TouchableOpacity
            style={[
              styles.langButton,
              i18n.language === "en" && styles.activeButton,
            ]}
            onPress={() => changeLanguage("en")}
          >
            <Text
              style={[
                styles.langText,
                i18n.language === "en" && styles.activeText,
              ]}
            >
              EN
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.langButton,
              i18n.language === "uk" && styles.activeButton,
            ]}
            onPress={() => changeLanguage("uk")}
          >
            <Text
              style={[
                styles.langText,
                i18n.language === "uk" && styles.activeText,
              ]}
            >
              UA
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Theme */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.text}>
            {isDark ? "Dark Theme" : "Light Theme"}
          </Text>

          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{
              false: isDark ? "#333" : "#ccc",
              true: theme.colors.primary,
            }}
            thumbColor={"#fff"}
          />
        </View>
      </View>

      {/* About */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.text}>{t("about")}</Text>
          <Text style={styles.version}>v1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: theme.colors.background,
    },

    card: {
      backgroundColor: theme.colors.card,
      borderRadius: 14,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: isDark ? "#2A2A2A" : "#E5E5E5",
    },

    sectionTitle: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 12,
      color: theme.colors.text,
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    text: {
      fontSize: 15,
      color: theme.colors.text,
    },

    version: {
      fontSize: 14,
      color: theme.colors.text + "88",
    },

    languageRow: {
      flexDirection: "row",
      gap: 10,
    },

    langButton: {
      paddingVertical: 8,
      paddingHorizontal: 18,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },

    activeButton: {
      backgroundColor: theme.colors.primary,
    },

    langText: {
      fontWeight: "600",
      color: theme.colors.primary,
    },

    activeText: {
      color: "#fff",
    },
  });
