import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CalendarScreen from "../screens/CalendarScreen";
import SubmissionDetailsScreen from "../screens/SubmissionDetailsScreen";
import { useTranslation } from "react-i18next";

const Stack = createNativeStackNavigator();

export default function CalendarStack() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CalendarMain"
        component={CalendarScreen}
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