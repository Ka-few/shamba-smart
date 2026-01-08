import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import React from "react";

import InputsScreen from "../screens/InputsScreen";
import LabourScreen from "../screens/LabourScreen";
import LivestockScreen from "../screens/LivestockScreen";
import SalesScreen from "../screens/SalesScreen";
import SummaryScreen from "../screens/SummaryScreen";

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#2E7D32", // Active tab icon/text
    background: "#FFFFFF",
    card: "#F1F8E9", // Header and tab bar background
    text: "#1B5E20", // Header text
    border: "#FBC02D", // Gold border
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: "#2E7D32" },
          headerTintColor: "#FFD700",
          tabBarActiveTintColor: "#2E7D32",
          tabBarInactiveTintColor: "#666",
          headerShown: true,
          tabBarIcon: ({ color, size }) => {
            let iconName: string = "circle";

            switch (route.name) {
              case "Inputs":
                iconName = "cart"; // use "cart" instead of "cart-outline"
                break;
              case "Sales":
                iconName = "cash-multiple"; // updated icon
                break;
              case "Labour":
                iconName = "account-group";
                break;
              case "Livestock":
                iconName = "bird"; // updated icon
                break;
              case "Summary":
                iconName = "view-dashboard";
                break;
            }


            return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;

          },
        })}
      >
        <Tab.Screen name="Inputs" component={InputsScreen} />
        <Tab.Screen name="Sales" component={SalesScreen} />
        <Tab.Screen name="Labour" component={LabourScreen} />
        <Tab.Screen name="Livestock" component={LivestockScreen} />
        <Tab.Screen name="Summary" component={SummaryScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
