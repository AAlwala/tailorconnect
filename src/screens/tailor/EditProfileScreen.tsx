import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet,
  Alert, ActivityIndicator, Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../../context/AuthContext";
import { updateTailorProfile, uploadProfilePhoto } from "../../services/tailorService";
import {
  HYDERABAD_AREAS,
  HYDERABAD_CITY,
  HYDERABAD_CITY_LABEL,
} from "../../utils/hyderabad";

export default function EditProfileScreen({ route, navigation }: any) {
  const existingProfile = route.params?.profile;
  const { firebaseUser } = useAuth();

  const [name, setName] = useState(existingProfile?.name || "");
  const [address, setAddress] = useState(existingProfile?.address || "");
  const [phone, setPhone] = useState(existingProfile?.phone || "");
  const [area, setArea] = useState(existingProfile?.area || "");
  const [deliveryDays, setDeliveryDays] = useState(existingProfile?.deliveryDays?.toString() || "");
  const [services, setServices] = useState<string[]>(existingProfile?.services || []);
  const [pricing, setPricing] = useState<{ [key: string]: number }>(existingProfile?.pricing || {});
  const [newService, setNewService] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [photoURL, setPhotoURL] = useState(existingProfile?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const addService = () => {
    if (!newService.trim() || !newPrice.trim()) {
      Alert.alert("Error", "Enter both service name and price.");
      return;
    }
    const serviceName = newService.trim().toLowerCase();
    if (services.includes(serviceName)) {
      Alert.alert("Error", "Service already exists.");
      return;
    }
    setServices([...services, serviceName]);
    setPricing({ ...pricing, [serviceName]: parseFloat(newPrice) });
    setNewService("");
    setNewPrice("");
  };

  const removeService = (service: string) => {
    setServices(services.filter((s) => s !== service));
    const newPricing = { ...pricing };
    delete newPricing[service];
    setPricing(newPricing);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"], allowsEditing: true, aspect: [1, 1], quality: 0.5,
    });
    if (!result.canceled && result.assets[0]) {
      setLoading(true);
      try {
        const url = await uploadProfilePhoto(firebaseUser!.uid, result.assets[0].uri);
        setPhotoURL(url);
      } catch (error: any) {
        Alert.alert("Error", "Failed to upload photo.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Error", "Name and phone are required.");
      return;
    }
    if (!area) {
      Alert.alert("Error", "Please select your area in Hyderabad.");
      return;
    }
    if (services.length === 0) {
      Alert.alert("Error", "Add at least one service.");
      return;
    }
    setLoading(true);
    try {
      await updateTailorProfile(firebaseUser!.uid, {
        name: name.trim(), address: address.trim(), phone: phone.trim(),
        city: HYDERABAD_CITY, area: area.toLowerCase(),
        deliveryDays: parseInt(deliveryDays) || 0, services, pricing, photoURL,
      });
      Alert.alert("Success", "Profile updated!", [{ text: "OK", onPress: () => navigation.goBack() }]);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Profile</Text>
      <TouchableOpacity style={styles.photoSection} onPress={pickImage}>
        {photoURL ? (
          <Image source={{ uri: photoURL }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}><Text style={styles.photoPlaceholderText}>Add Photo</Text></View>
        )}
      </TouchableOpacity>

      <Text style={styles.label}>Name *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <Text style={styles.label}>Phone *</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Text style={styles.label}>Address</Text>
      <TextInput style={styles.input} value={address} onChangeText={setAddress} />
      <Text style={styles.label}>City</Text>
      <View style={styles.cityLock}>
        <Text style={styles.cityLockText}>{HYDERABAD_CITY_LABEL}</Text>
        <Text style={styles.cityLockHint}>Tailor Connect is currently only in Hyderabad</Text>
      </View>
      <Text style={styles.label}>Area *</Text>
      <View style={styles.areaPicker}>
        {HYDERABAD_AREAS.map((opt) => {
          const selected = area.toLowerCase() === opt.toLowerCase();
          return (
            <TouchableOpacity
              key={opt}
              style={[styles.areaOption, selected && styles.areaOptionActive]}
              onPress={() => setArea(opt.toLowerCase())}
            >
              <Text style={[styles.areaOptionText, selected && styles.areaOptionTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.label}>Delivery Time (days)</Text>
      <TextInput style={styles.input} value={deliveryDays} onChangeText={setDeliveryDays} keyboardType="numeric" />

      <Text style={styles.label}>Services & Pricing</Text>
      {services.map((service) => (
        <View key={service} style={styles.serviceRow}>
          <Text style={styles.serviceName}>{service}</Text>
          <Text style={styles.servicePrice}>₹{pricing[service]}</Text>
          <TouchableOpacity onPress={() => removeService(service)}>
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>
      ))}
      <View style={styles.addServiceRow}>
        <TextInput style={[styles.input, { flex: 2 }]} placeholder="Service name" value={newService} onChangeText={setNewService} autoCapitalize="none" />
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Price" value={newPrice} onChangeText={setNewPrice} keyboardType="numeric" />
        <TouchableOpacity style={styles.addButton} onPress={addService}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>Save Profile</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 20 },
  photoSection: { alignItems: "center", marginBottom: 20 },
  photo: { width: 100, height: 100, borderRadius: 50 },
  photoPlaceholder: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: "#ddd",
    justifyContent: "center", alignItems: "center",
  },
  photoPlaceholderText: { color: "#666", fontSize: 13 },
  label: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 5, marginTop: 10 },
  input: {
    backgroundColor: "#fff", borderRadius: 10, padding: 12,
    fontSize: 15, borderWidth: 1, borderColor: "#ddd", marginBottom: 5,
  },
  cityLock: {
    backgroundColor: "#FDE9C9",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#F3E0BE",
    marginBottom: 5,
  },
  cityLockText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#D97706",
  },
  cityLockHint: {
    fontSize: 12,
    color: "#8B6E55",
    marginTop: 2,
  },
  areaPicker: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 5,
  },
  areaOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  areaOptionActive: {
    backgroundColor: "#D97706",
    borderColor: "#D97706",
  },
  areaOptionText: {
    fontSize: 13,
    color: "#555",
    fontWeight: "500",
  },
  areaOptionTextActive: {
    color: "#fff",
  },
  serviceRow: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#fff",
    padding: 10, borderRadius: 8, marginBottom: 5, gap: 10,
  },
  serviceName: { flex: 1, fontSize: 15, textTransform: "capitalize" },
  servicePrice: { fontSize: 15, fontWeight: "600", color: "#D97706" },
  removeText: { color: "#e74c3c", fontSize: 13, fontWeight: "600" },
  addServiceRow: { flexDirection: "row", gap: 8, alignItems: "center", marginTop: 5 },
  addButton: {
    backgroundColor: "#D97706", width: 42, height: 42, borderRadius: 21,
    justifyContent: "center", alignItems: "center",
  },
  addButtonText: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  saveButton: {
    backgroundColor: "#D97706", borderRadius: 10, padding: 15,
    alignItems: "center", marginTop: 25, marginBottom: 40,
  },
  saveButtonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
