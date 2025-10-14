import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface DateInputProps {
  label: string;
  value: string;
  onSelect: (dateString: string) => void;
  error?: string;
}

export const DateInput = ({ label, value, onSelect, error }: DateInputProps) => {
  // Estado para manejar si el DatePicker debe mostrarse
  const [showPicker, setShowPicker] = useState(false);
  // Estado para mantener la fecha como objeto Date (necesario para el picker)
  const [date, setDate] = useState(new Date());

  // Función que se llama cuando el usuario selecciona una fecha
  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    // Esto oculta el selector después de elegir la fecha en Android/iOS
    setShowPicker(Platform.OS === "ios");

    if (selectedDate) {
      // Se actualiza el objeto Date interno
      setDate(selectedDate);
      
      // Se convierte el objeto Date a un string con formato "Ene 2024"
      // Se usa date-fns para el formato y localización en español
      const formattedDate = format(selectedDate, "MMM yyyy", { locale: es });
      
      // Se pasa el string formateado al formulario principal (ExperienceScreen)
      onSelect(formattedDate);
    }
  };

  // Función para abrir el selector
  const showDatepicker = () => {
    setShowPicker(true);
  };

  // Se determina el texto a mostrar, si no hay valor, muestra el placeholder
  const displayValue = value || "Seleccionar fecha";

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      
      {/* Botón táctil que simula el campo de texto y abre el selector */}
      <TouchableOpacity
        onPress={showDatepicker}
        style={[styles.input, error && styles.inputError]}
      >
        <Text style={value ? styles.textValue : styles.textPlaceholder}>
          {displayValue}
        </Text>
      </TouchableOpacity>

      {/* El selector de fecha que solo se muestra si 'showPicker' es true */}
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChange}
        />
      )}
      
      {/* Muestra el mensaje de error si existe */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#e74c3c",
  },
  textValue: {
    fontSize: 16,
    color: "#333",
  },
  textPlaceholder: {
    fontSize: 16,
    color: "#999",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 12,
    marginTop: 4,
  },
});