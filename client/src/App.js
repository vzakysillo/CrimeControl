import "react-native-gesture-handler";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";

import DrawerNavigator from "./navigation/DrawerNavigator";

import { initDB } from "./db/SubmissionsLocal";
import { syncAllSubmissions } from "./api/SubmissionApi";
import { loadLanguage } from "./i18n";

import { ThemeProvider, useAppTheme } from "./theme/ThemeContext";

function Root() {
  const { theme } = useAppTheme();

  useEffect(() => {
    const init = async () => {
      await initDB();
      await syncAllSubmissions();
      await loadLanguage();
    };

    init();
  }, []);

  return (
    <NavigationContainer theme={theme}>
      <DrawerNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  );
}