import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import IncomingOrdersScreen from "../screens/tailor/IncomingOrdersScreen";
import TailorOrderDetailScreen from "../screens/tailor/TailorOrderDetailScreen";
import TailorDashboardScreen from "../screens/tailor/TailorDashboardScreen";
import EditProfileScreen from "../screens/tailor/EditProfileScreen";
import ChatListScreen from "../screens/tailor/ChatListScreen";
import ChatScreen from "../screens/tailor/ChatScreen";

const Tab = createBottomTabNavigator();
const OrdersStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();
const MessagesStack = createNativeStackNavigator();

function OrdersStackScreen() {
  return (
    <OrdersStack.Navigator>
      <OrdersStack.Screen name="IncomingOrders" component={IncomingOrdersScreen} options={{ title: "Orders" }} />
      <OrdersStack.Screen name="TailorOrderDetail" component={TailorOrderDetailScreen} options={{ title: "Order Details" }} />
      <OrdersStack.Screen name="Chat" component={ChatScreen} options={({ route }: any) => ({ title: route.params?.tailorName || "Chat" })} />
    </OrdersStack.Navigator>
  );
}

function ProfileStackScreen() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen name="TailorDashboard" component={TailorDashboardScreen} options={{ title: "Profile" }} />
      <ProfileStack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: "Edit Profile" }} />
    </ProfileStack.Navigator>
  );
}

function MessagesStackScreen() {
  return (
    <MessagesStack.Navigator>
      <MessagesStack.Screen name="ChatList" component={ChatListScreen} options={{ title: "Messages" }} />
      <MessagesStack.Screen name="Chat" component={ChatScreen} options={({ route }: any) => ({ title: route.params?.tailorName || "Chat" })} />
    </MessagesStack.Navigator>
  );
}

export default function TailorTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "list";
          if (route.name === "OrdersTab") iconName = focused ? "receipt" : "receipt-outline";
          else if (route.name === "ProfileTab") iconName = focused ? "person" : "person-outline";
          else if (route.name === "MessagesTab") iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#D97706",
        tabBarInactiveTintColor: "#999",
      })}
    >
      <Tab.Screen name="OrdersTab" component={OrdersStackScreen} options={{ title: "Orders" }} />
      <Tab.Screen name="ProfileTab" component={ProfileStackScreen} options={{ title: "Profile" }} />
      <Tab.Screen name="MessagesTab" component={MessagesStackScreen} options={{ title: "Messages" }} />
    </Tab.Navigator>
  );
}
