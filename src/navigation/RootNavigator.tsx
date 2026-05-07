import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import CustomerTabNavigator from "./CustomerTabNavigator";
import TailorTabNavigator from "./TailorTabNavigator";
import AuthNavigator from "./AuthNavigator";

const linking = {
  prefixes: [],
  config: {
    screens: {
      Splash: "",
      RoleSelect: "role",
      Login: "login",
      Signup: "signup",
      CustomerBrowse: {
        path: "browse",
        screens: {
          SearchTab: {
            path: "search",
            screens: {
              SearchTailors: "",
              TailorList: "results",
              TailorProfile: "tailor",
              PlaceOrder: "order",
              Chat: "chat",
              LoginRequired: "login-required",
              Login: "auth-login",
              Signup: "auth-signup",
            },
          },
          OrdersTab: {
            path: "orders",
            screens: {
              LoginRequired: "",
              MyOrders: "list",
              OrderDetail: "detail",
              Review: "review",
              Chat: "chat",
              Login: "auth-login",
              Signup: "auth-signup",
            },
          },
          MessagesTab: {
            path: "messages",
            screens: {
              LoginRequired: "",
              ChatList: "list",
              Chat: "chat",
              Login: "auth-login",
              Signup: "auth-signup",
            },
          },
        },
      },
    },
  },
};

export default function RootNavigator() {
  const { userProfile, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#D97706" />
      </View>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      {!userProfile ? (
        <AuthNavigator />
      ) : userProfile.role === "tailor" ? (
        <TailorTabNavigator />
      ) : (
        <CustomerTabNavigator />
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
});
