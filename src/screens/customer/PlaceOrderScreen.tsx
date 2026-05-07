import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../services/orderService";

export default function PlaceOrderScreen({ route, navigation }: any) {
  const { tailorId, tailorName, services, pricing } = route.params;
  const { firebaseUser, userProfile } = useAuth();
  const [selectedService, setSelectedService] = useState(services[0] || "");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const price = pricing[selectedService] || 0;

  const handlePlaceOrder = async () => {
    if (!selectedService) {
      Alert.alert("Error", "Please select a service.");
      return;
    }
    if (!description.trim()) {
      Alert.alert("Error", "Please add a description or measurements.");
      return;
    }
    setLoading(true);
    try {
      await createOrder({
        customerId: firebaseUser!.uid,
        tailorId,
        customerName: userProfile!.displayName,
        tailorName,
        service: selectedService,
        description: description.trim(),
        price,
      });
      Alert.alert("Success", "Your order has been placed!", [
        { text: "OK", onPress: () => navigation.popToTop() },
      ]);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Place Order</Text>
      <Text style={styles.subtitle}>with {tailorName}</Text>

      <Text style={styles.label}>Select Service</Text>
      <View style={styles.serviceContainer}>
        {services.map((service: string) => (
          <TouchableOpacity
            key={service}
            style={[
              styles.serviceChip,
              selectedService === service && styles.serviceChipActive,
            ]}
            onPress={() => setSelectedService(service)}
          >
            <Text
              style={[
                styles.serviceChipText,
                selectedService === service && styles.serviceChipTextActive,
              ]}
            >
              {service}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Price</Text>
      <Text style={styles.priceText}>₹{price}</Text>

      <Text style={styles.label}>Description / Measurements</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Describe what you need, include measurements if applicable..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={5}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Place Order - ${price}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#333" },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 25 },
  label: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 8, marginTop: 15 },
  serviceContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  serviceChip: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20,
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#ddd",
  },
  serviceChipActive: { backgroundColor: "#D97706", borderColor: "#D97706" },
  serviceChipText: { fontSize: 14, color: "#666", textTransform: "capitalize" },
  serviceChipTextActive: { color: "#fff" },
  priceText: { fontSize: 28, fontWeight: "bold", color: "#D97706" },
  textArea: {
    backgroundColor: "#fff", borderRadius: 10, padding: 15,
    fontSize: 15, borderWidth: 1, borderColor: "#ddd", minHeight: 120,
  },
  button: {
    backgroundColor: "#D97706", borderRadius: 10, padding: 15,
    alignItems: "center", marginTop: 25, marginBottom: 40,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
