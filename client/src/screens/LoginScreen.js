import React, { useState } from "react";
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { login } from "../api/AuthApi";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

export default function LoginScreen({ navigation }) {
  const { t } = useTranslation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await login({ email, password });

      if (data.token) {
        await AsyncStorage.setItem("token", data.token);
        navigation.goBack();
      } else {
        Alert.alert(t("error"), data.message || t("wrong_data"));
      }
    } catch {
      Alert.alert(t("error"), t("server_unavailable"));
    }
  };

  const CustomButton = ({ title, onPress, variant = "primary" }) => (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "primary" && styles.primaryButton,
        variant === "secondary" && styles.secondaryButton,
        variant === "ghost" && styles.ghostButton,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.buttonText,
          variant === "secondary" && styles.secondaryButtonText,
          variant === "ghost" && styles.ghostButtonText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{t("login")}</Text>

        <TextInput
          placeholder={t("email")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          placeholder={t("password")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <CustomButton title={t("login")} onPress={handleLogin} />

        <View style={styles.space} />

        <CustomButton
          title={t("register")}
          variant="secondary"
          onPress={() => navigation.navigate("Register")}
        />

        <View style={styles.spaceSmall} />

        <CustomButton
          title={t("cancel")}
          variant="ghost"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}

const createStyles = (theme, isDark) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      padding: 20,
      backgroundColor: theme.colors.background,
    },

    card: {
      backgroundColor: theme.colors.card,
      padding: 24,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: isDark ? "#2A2A2A" : "#E5E5E5",
    },

    title: {
      fontSize: 22,
      fontWeight: "600",
      textAlign: "center",
      marginBottom: 20,
      color: theme.colors.text,
    },

    input: {
      borderWidth: 1,
      borderColor: isDark ? "#333" : "#DDD",
      backgroundColor: isDark ? "#1E1E1E" : "#FFF",
      color: theme.colors.text,
      borderRadius: 8,
      padding: 12,
      marginBottom: 14,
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

    ghostButton: {},

    buttonText: {
      fontSize: 15,
      fontWeight: "600",
      color: "#fff",
    },

    secondaryButtonText: {
      color: theme.colors.primary,
    },

    ghostButtonText: {
      color: theme.colors.text,
    },

    space: {
      height: 14,
    },

    spaceSmall: {
      height: 8,
    },
  });
