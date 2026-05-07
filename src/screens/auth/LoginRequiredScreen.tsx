import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginRequiredScreen({ navigation, route }: any) {
  const message = route?.params?.message || "Please log in to continue.";

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="lock-closed" size={50} color="#D97706" />
      </View>
      <Text style={styles.title}>Account Required</Text>
      <Text style={styles.message}>{message}</Text>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Ionicons name="log-in-outline" size={22} color="#fff" />
        <Text style={styles.loginButtonText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => navigation.navigate("Signup")}
      >
        <Ionicons name="person-add-outline" size={22} color="#D97706" />
        <Text style={styles.signupButtonText}>Create an Account</Text>
      </TouchableOpacity>

      <Text style={styles.browseText}>
        You can still browse tailors without an account
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF8E7",
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FDE9C9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },
  loginButton: {
    flexDirection: "row",
    backgroundColor: "#D97706",
    borderRadius: 15,
    height: 55,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    shadowColor: "#D97706",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  signupButton: {
    flexDirection: "row",
    borderWidth: 2,
    borderColor: "#D97706",
    borderRadius: 15,
    height: 55,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  signupButtonText: {
    color: "#D97706",
    fontSize: 18,
    fontWeight: "700",
  },
  browseText: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
  },
});
