import React from "react";
import { MD3LightTheme, Provider as PaperProvider } from "react-native-paper";
import AppNavigator from "./app/navigation/AppNavigator";

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#2E7D32", // Green
    secondary: "#FBC02D", // Gold/Yellow
    tertiary: "#FFD700", // Bright Gold
    surface: "#F1F8E9", // Light Green Surface
    onSurface: "#1B5E20", // Dark Green Text
    background: "#FFFFFF",
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AppNavigator />
    </PaperProvider>
  );
}
