import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import SearchTailorsScreen from "../screens/customer/SearchTailorsScreen";
import TailorListScreen from "../screens/customer/TailorListScreen";
import TailorProfileScreen from "../screens/customer/TailorProfileScreen";
import PlaceOrderScreen from "../screens/customer/PlaceOrderScreen";
import MyOrdersScreen from "../screens/customer/MyOrdersScreen";
import OrderDetailScreen from "../screens/customer/OrderDetailScreen";
import ReviewScreen from "../screens/customer/ReviewScreen";
import ChatListScreen from "../screens/customer/ChatListScreen";
import ChatScreen from "../screens/customer/ChatScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import SignupScreen from "../screens/auth/SignupScreen";
import LoginRequiredScreen from "../screens/auth/LoginRequiredScreen";
import { useAuth } from "../context/AuthContext";
import { colors, fonts } from "../theme";

const stackHeader = {
  headerStyle: { backgroundColor: colors.bg },
  headerTintColor: colors.text,
  headerTitleStyle: { fontFamily: fonts.heading, fontSize: 18 },
  headerShadowVisible: false,
};

const Tab = createBottomTabNavigator();
const SearchStack = createNativeStackNavigator();
const OrdersStack = createNativeStackNavigator();
const MessagesStack = createNativeStackNavigator();

function SearchStackScreen() {
  return (
    <SearchStack.Navigator screenOptions={stackHeader}>
      <SearchStack.Screen name="SearchTailors" component={SearchTailorsScreen} options={{ title: "Find Tailors", headerShown: false }} />
      <SearchStack.Screen name="TailorList" component={TailorListScreen} options={{ title: "Results" }} />
      <SearchStack.Screen name="TailorProfile" component={TailorProfileScreen} options={{ title: "Tailor Profile" }} />
      <SearchStack.Screen name="PlaceOrder" component={PlaceOrderScreen} options={{ title: "Place Order" }} />
      <SearchStack.Screen name="Chat" component={ChatScreen} options={({ route }: any) => ({ title: route.params?.tailorName || "Chat" })} />
      <SearchStack.Screen name="LoginRequired" component={LoginRequiredScreen} options={{ title: "Account Needed" }} />
      <SearchStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <SearchStack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
    </SearchStack.Navigator>
  );
}

function OrdersStackScreen() {
  const { firebaseUser } = useAuth();

  if (!firebaseUser) {
    return (
      <OrdersStack.Navigator screenOptions={stackHeader}>
        <OrdersStack.Screen
          name="LoginRequired"
          component={LoginRequiredScreen}
          options={{ title: "My Orders" }}
          initialParams={{ message: "Log in to view your orders and track their progress." }}
        />
        <OrdersStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <OrdersStack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
      </OrdersStack.Navigator>
    );
  }

  return (
    <OrdersStack.Navigator screenOptions={stackHeader}>
      <OrdersStack.Screen name="MyOrders" component={MyOrdersScreen} options={{ title: "My Orders" }} />
      <OrdersStack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: "Order Details" }} />
      <OrdersStack.Screen name="Review" component={ReviewScreen} options={{ title: "Leave Review" }} />
      <OrdersStack.Screen name="Chat" component={ChatScreen} options={({ route }: any) => ({ title: route.params?.tailorName || "Chat" })} />
    </OrdersStack.Navigator>
  );
}

function MessagesStackScreen() {
  const { firebaseUser } = useAuth();

  if (!firebaseUser) {
    return (
      <MessagesStack.Navigator screenOptions={stackHeader}>
        <MessagesStack.Screen
          name="LoginRequired"
          component={LoginRequiredScreen}
          options={{ title: "Messages" }}
          initialParams={{ message: "Log in to message tailors and discuss your orders." }}
        />
        <MessagesStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <MessagesStack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
      </MessagesStack.Navigator>
    );
  }

  return (
    <MessagesStack.Navigator screenOptions={stackHeader}>
      <MessagesStack.Screen name="ChatList" component={ChatListScreen} options={{ title: "Messages" }} />
      <MessagesStack.Screen name="Chat" component={ChatScreen} options={({ route }: any) => ({ title: route.params?.tailorName || "Chat" })} />
    </MessagesStack.Navigator>
  );
}

export default function CustomerTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "search";
          if (route.name === "SearchTab") iconName = focused ? "search" : "search-outline";
          else if (route.name === "OrdersTab") iconName = focused ? "receipt" : "receipt-outline";
          else if (route.name === "MessagesTab") iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSoft,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 5,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.bodyMedium,
          fontSize: 11,
          letterSpacing: 0.3,
        },
      })}
    >
      <Tab.Screen name="SearchTab" component={SearchStackScreen} options={{ title: "Search" }} />
      <Tab.Screen name="OrdersTab" component={OrdersStackScreen} options={{ title: "Orders" }} />
      <Tab.Screen name="MessagesTab" component={MessagesStackScreen} options={{ title: "Messages" }} />
    </Tab.Navigator>
  );
}
