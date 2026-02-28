import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

export default function ProfileScreen({ navigation }) {
  const { t } = useTranslation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const [isAuth, setIsAuth] = useState(false);

  const checkAuth = async () => {
    const token = await AsyncStorage.getItem("token");
    setIsAuth(!!token);
  };

  useFocusEffect(
    useCallback(() => {
      checkAuth();
    }, [])
  );

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    setIsAuth(false);
    Alert.alert(t("success"), t("logout"));
  };

  const CustomButton = ({ title, onPress, variant = "primary" }) => (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "primary" && styles.primaryButton,
        variant === "secondary" && styles.secondaryButton,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.buttonText,
          variant === "secondary" && styles.secondaryButtonText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {!isAuth ? (
          <>
            <CustomButton
              title={t("login")}
              onPress={() => navigation.navigate("Login")}
            />

            <View style={styles.space} />

            <CustomButton
              title={t("register")}
              variant="secondary"
              onPress={() => navigation.navigate("Register")}
            />
          </>
        ) : (
          <>
            <Text style={styles.text}>
              {t("succesfull_login")}
            </Text>

            <View style={styles.space} />

            <CustomButton
              title={t("logout")}
              variant="secondary"
              onPress={logout}
            />
          </>
        )}
      </View>
    </View>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      backgroundColor: theme.colors.background,
    },

    card: {
      width: "100%",
      maxWidth: 420,
      padding: 24,
      borderRadius: 14,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: isDark ? "#2A2A2A" : "#E5E5E5",
    },

    text: {
      fontSize: 16,
      textAlign: "center",
      color: theme.colors.text,
    },

    space: {
      height: 14,
    },

    button: {
      paddingVertical: 14,
      borderRadius: 10,
      alignItems: "center",
    },

    primaryButton: {
      backgroundColor: theme.colors.primary,
    },

    secondaryButton: {
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },

    buttonText: {
      fontSize: 15,
      fontWeight: "600",
      color: "#fff",
    },

    secondaryButtonText: {
      color: theme.colors.primary,
    },
  });
