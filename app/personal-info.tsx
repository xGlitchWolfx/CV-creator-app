import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { PersonalInfo } from "../types/cv.types";

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
};

export default function PersonalInfoScreen() {
  const { cvData, updatePersonalInfo } = useCVContext();
  const [formData, setFormData] = useState<PersonalInfo>(cvData.personalInfo);
  const [errors, setErrors] = useState<FormErrors>({});
  const router = useRouter();

  useEffect(() => {
    setFormData(cvData.personalInfo);
  }, [cvData.personalInfo]);

  const handleSave = () => {
    setErrors({});
    let hasError = false;
    let newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "El nombre completo es obligatorio.";
      hasError = true;
    }

    if (!formData.email.trim()) {
     newErrors.email = "El correo electrónico es obligatorio.";
     hasError = true;
} else if (
    !formData.email.includes("@") ||
    !formData.email.includes(".") ||
    formData.email.indexOf("@") > formData.email.lastIndexOf(".")
) {
    newErrors.email = "Introduce un formato de email válido.";
    hasError = true;
}

    if (hasError) {
      setErrors(newErrors);
      Alert.alert("ERROR", "Por favor corrige los errores en el formulario.");
      return;
    }

    updatePersonalInfo(formData);
    Alert.alert(
      "Éxito",
      "Información guardada correctamente",
      [{ text: "OK", onPress: () => router.back() }],
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <InputField
          label="Nombre Completo *"
          placeholder="Juan Pérez"
          value={formData.fullName}
          onChangeText={(text) => setFormData({ ...formData, fullName: text })}
          error={errors.fullName}
        />

        <InputField
          label="Email *"
          placeholder="juan@email.com"
          value={formData.email}
          onChangeText={(text) => setFormData({ ...formData, email: text })}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />

        <InputField
          label="Número de Teléfono"
          placeholder="+52 999 9999"
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
          keyboardType="phone-pad"
          error={errors.phone}
        />

        <InputField
          label="Ubicación"
          placeholder="Quito, Ecuador"
          value={formData.location}
          onChangeText={(text) => setFormData({ ...formData, location: text })}
        />

        <InputField
          label="Resumen Profesional"
          placeholder="Describe brevemente tu perfil profesional..."
          value={formData.summary}
          onChangeText={(text) => setFormData({ ...formData, summary: text })}
          multiline
          numberOfLines={4}
          style={[{ height: 100, textAlignVertical: "top" }]}
        />

        <NavigationButton
          title="Guardar Información"
          onPress={handleSave}
          variant="primary"
        />

        <NavigationButton
          title="Cancelar"
          onPress={() => router.back()}
          variant="secondary"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
});