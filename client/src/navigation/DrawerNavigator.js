import { createDrawerNavigator } from "@react-navigation/drawer";
import BottomTabs from "./BottomTabs";
import SettingsScreen from "../screens/SettingsScreen";
import ProfileStack from "./ProfileStack";
import { useTranslation } from "react-i18next";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  const { t } = useTranslation();

  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="Home"
        component={BottomTabs}
        options={{
          title: `${t("crime_control")} 🚨`,
        }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: `${t("settings")} ⚙️`,
          title: `${t("settings")} ⚙️`,
        }}
      />

      <Drawer.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          drawerLabel: `${t("profile")} 👤`,
          title: `${t("profile")} 👤`,
        }}
      />
    </Drawer.Navigator>
  );
}
