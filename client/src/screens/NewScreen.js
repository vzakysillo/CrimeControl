import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Alert,
  Image,
  ScrollView,
} from "react-native";
import { useTranslation } from "react-i18next";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { createSubmission } from "../db/SubmissionsLocal";
import { useLocation } from "../hooks/useLocation";
import { useAppTheme } from "../theme/ThemeContext";
import { syncAllSubmissions } from "../api/SubmissionApi";

const decodeTokenUserId = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.userId ?? payload.sub ?? null;
  } catch {
    return null;
  }
};

export default function NewScreen() {
  const { t } = useTranslation();
  const { coords, loading } = useLocation();
  const navigation = useNavigation();
  const { theme, isDark } = useAppTheme();
  const styles = createStyles(theme, isDark);

  const [category, setCategory] = useState(null);
  const [description, setDescription] = useState("");
  const [imageUri, setImageUri] = useState(null);
  const [photoBase64, setPhotoBase64] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [userId, setUserId] = useState(null);

  const categories = ["accident", "parking", "garbage", "other"];

  useFocusEffect(
    React.useCallback(() => {
      const checkAuth = async () => {
        const token = await AsyncStorage.getItem("token");
        setIsAuthorized(!!token);
        if (token) setUserId(decodeTokenUserId(token));
      };
      checkAuth();
    }, [])
  );

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(t("permission_required"), t("camera_required"));
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      base64: true,
      quality: 0.6,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setPhotoBase64(result.assets[0].base64);
    }
  };

  const saveSubmission = async () => {
    try {
      if (!category) {
        Alert.alert(t("error"), t("select_category"));
        return;
      }
      if (!description.trim()) {
        Alert.alert(t("error"), t("description_empty"));
        return;
      }
      if (loading || !coords) {
        Alert.alert(t("error"), t("location_required"));
        return;
      }

      const createdAt = new Date().toISOString();

      await createSubmission({
        category,
        description: description.trim(),
        latitude: coords.latitude,
        longitude: coords.longitude,
        createdAt,
        photoBase64,
        status: "pending",
        userId,
      });

      await syncAllSubmissions();

      Alert.alert(t("success"), t("created"));

      setCategory(null);
      setDescription("");
      setImageUri(null);
      setPhotoBase64(null);
    } catch (error) {
      console.log("Save error:", error);
      Alert.alert(t("error"), t("save_failed"));
    }
  };

  if (!isAuthorized) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>{t("auth_needed")}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{t("new_title")}</Text>

        <Text style={styles.label}>{t("description")}</Text>
        <TextInput
          style={styles.input}
          value={description}
          onChangeText={setDescription}
          multiline
          placeholder={t("description_placeholder")}
          placeholderTextColor={isDark ? "#777" : "#999"}
        />

        <View style={styles.button}>
          <Button
            title={t("take_photo")}
            onPress={handleTakePhoto}
            color={theme.colors.primary}
          />
        </View>

        {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}

        <Text style={styles.label}>{t("category")}</Text>
        <View style={styles.categoryContainer}>
          {categories.map((cat) => (
            <Button
              key={cat}
              title={t(`categories.${cat}`)}
              color={category === cat ? theme.colors.primary : "#ccc"}
              onPress={() => setCategory(cat)}
            />
          ))}
        </View>

        <View style={styles.button}>
          <Button
            title={t("save")}
            onPress={saveSubmission}
            color={theme.colors.primary}
          />
        </View>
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
    card: {
      width: "100%",
      maxWidth: 420,
      padding: 20,
      borderRadius: 12,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
    },
    title: {
      fontSize: 20,
      fontWeight: "600",
      textAlign: "center",
      marginBottom: 20,
      color: theme.colors.text,
    },
    label: {
      marginBottom: 6,
      fontWeight: "500",
      color: theme.colors.text,
    },
    input: {
      borderWidth: 1,
      borderRadius: 8,
      padding: 12,
      minHeight: 90,
      marginBottom: 16,
      textAlignVertical: "top",
      borderColor: isDark ? "#333" : "#DDD",
      backgroundColor: isDark ? "#1E1E1E" : "#FFF",
      color: theme.colors.text,
    },
    image: {
      width: "100%",
      height: 200,
      borderRadius: 10,
      marginVertical: 15,
    },
    button: {
      marginTop: 10,
    },
    categoryContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10,
      marginBottom: 15,
      justifyContent: "space-between",
    },
  });