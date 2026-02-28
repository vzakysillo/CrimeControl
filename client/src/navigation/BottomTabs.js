import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { useTranslation } from "react-i18next";

import CalendarStack from "./CalendarStack";
import MapStack from "./MapStack";
import NewScreen from "../screens/NewScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      initialRouteName="Map"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Calendar"
        component={CalendarStack}
        options={{
          title: t("calendar"),
          tabBarIcon: () => <Text>📅</Text>,
        }}
      />

      <Tab.Screen
        name="Map"
        component={MapStack}
        options={{
          title: t("map"),
          tabBarIcon: () => <Text>🗺️</Text>,
        }}
      />

      <Tab.Screen
        name="New"
        component={NewScreen}
        options={{
          title: t("new"),
          tabBarIcon: () => <Text>➕</Text>,
        }}
      />
    </Tab.Navigator>
  );
}
