import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { signUp } from "../../services/authService";

export default function SignupScreen({ navigation }: any) {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "tailor">("customer");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (!displayName.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Oops!", "Please fill in all the fields.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Oops!", "Password should be at least 6 characters long.");
      return;
    }
    setLoading(true);
    try {
      await signUp(email.trim(), password, displayName.trim(), role);
    } catch (error: any) {
      if (error.message?.includes("email-already-in-use")) {
        Alert.alert("Oops!", "This email is already registered. Try logging in instead.");
      } else {
        Alert.alert("Sign Up Failed", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.iconCircle}>
            <Ionicons name="person-add" size={45} color="#fff" />
          </View>
          <Text style={styles.title}>Join Us!</Text>
          <Text style={styles.subtitle}>Create your account in seconds</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.label}>What's your name?</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={22} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Your full name"
              placeholderTextColor="#aaa"
              value={displayName}
              onChangeText={setDisplayName}
            />
          </View>

          <Text style={styles.label}>Your email</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={22} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="example@email.com"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <Text style={styles.label}>Create a password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={22} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="At least 6 characters"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#999"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>I want to...</Text>
          <View style={styles.roleContainer}>
            <TouchableOpacity
              style={[styles.roleCard, role === "customer" && styles.roleCardActive]}
              onPress={() => setRole("customer")}
            >
              <View style={[styles.roleIconCircle, role === "customer" && styles.roleIconCircleActive]}>
                <Ionicons name="search" size={28} color={role === "customer" ? "#fff" : "#999"} />
              </View>
              <Text style={[styles.roleTitle, role === "customer" && styles.roleTitleActive]}>
                Find a Tailor
              </Text>
              <Text style={styles.roleDesc}>I need stitching done</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.roleCard, role === "tailor" && styles.roleCardActive]}
              onPress={() => setRole("tailor")}
            >
              <View style={[styles.roleIconCircle, role === "tailor" && styles.roleIconCircleActive]}>
                <Ionicons name="cut" size={28} color={role === "tailor" ? "#fff" : "#999"} />
              </View>
              <Text style={[styles.roleTitle, role === "tailor" && styles.roleTitleActive]}>
                I'm a Tailor
              </Text>
              <Text style={styles.roleDesc}>I offer tailoring services</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <View style={styles.buttonContent}>
                <Ionicons name="checkmark-circle-outline" size={22} color="#fff" />
                <Text style={styles.buttonText}>Create My Account</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.loginLinkText}>
              Already have an account? <Text style={styles.loginLinkBold}>Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#D97706" },
  scrollContent: { flexGrow: 1 },
  headerSection: {
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 25,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginTop: 5,
  },
  formSection: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 30,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
    marginBottom: 8,
    marginTop: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: "#eee",
    height: 55,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: "#333" },
  roleContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  roleCard: {
    flex: 1,
    padding: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#eee",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  roleCardActive: {
    borderColor: "#D97706",
    backgroundColor: "#FDE9C9",
  },
  roleIconCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  roleIconCircleActive: {
    backgroundColor: "#D97706",
  },
  roleTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#666",
  },
  roleTitleActive: {
    color: "#D97706",
  },
  roleDesc: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#D97706",
    borderRadius: 15,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#D97706",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  loginLink: {
    marginTop: 20,
    alignItems: "center",
  },
  loginLinkText: {
    fontSize: 15,
    color: "#999",
  },
  loginLinkBold: {
    color: "#D97706",
    fontWeight: "700",
  },
});
