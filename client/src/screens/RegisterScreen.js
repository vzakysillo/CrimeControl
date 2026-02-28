import React, { useState } from "react";
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { register } from "../api/AuthApi";
import { useTranslation } from "react-i18next";
import { useAppTheme } from "../theme/ThemeContext";

export default function RegisterScreen({ navigation }) {
  const { t } = useTranslation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userName, setUserName] = useState("");

  const handleRegister = async () => {
    if (!userName.trim()) {
      Alert.alert(t("error"), t("enter_name"));
      return;
    }

    if (!email.trim()) {
      Alert.alert(t("error"), t("enter_email"));
      return;
    }

    if (password.length < 6) {
      Alert.alert(t("error"), t("password_min_6"));
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(t("error"), t("passwords_not_match"));
      return;
    }

    try {
      const data = await register({ email, password, name: userName });

      console.log("REGISTER RESPONSE:", data);
      console.log(data);
      if (data) {
        Alert.alert(t("success"), t("account_created"));
        navigation.goBack();
      } else {
        Alert.alert(t("error"), data.message || t("error"));
      }
    } catch (error) {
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
        <Text style={styles.title}>{t("register")}</Text>

        <TextInput
          style={styles.input}
          placeholder={t("name")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          value={userName}
          onChangeText={setUserName}
        />

        <TextInput
          style={styles.input}
          placeholder={t("email")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder={t("password")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TextInput
          style={styles.input}
          placeholder={t("confirm_password")}
          placeholderTextColor={isDark ? "#777" : "#999"}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <View style={styles.space} />

        <CustomButton title={t("register")} onPress={handleRegister} />

        <View style={styles.space} />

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
      width: "100%",
      maxWidth: 420,
      padding: 24,
      borderRadius: 14,
      backgroundColor: theme.colors.card,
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
  });