import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MapScreen from "../screens/MapScreen";
import SubmissionDetailsScreen from "../screens/SubmissionDetailsScreen";
import { useTranslation } from "react-i18next";

const Stack = createNativeStackNavigator();

export default function MapStack() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MapMain"
        component={MapScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="SubmissionDetails"
        component={SubmissionDetailsScreen}
        options={{ title: t("violation") }}
      />
    </Stack.Navigator>
  );
}