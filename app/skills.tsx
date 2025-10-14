import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useCVContext } from "../context/CVContext";
import { Skill } from "../types/cv.types";

const levels: Skill["level"][] = ["Básico", "Intermedio", "Avanzado", "Experto"];

export default function SkillsScreen() {
  const { cvData, setCVData } = useCVContext();
  const router = useRouter();

  const [skillName, setSkillName] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<Skill["level"]>("Básico");

  const addSkill = () => {
      if (!skillName.trim()) {
      Alert.alert("Error", "Debes ingresar el nombre de la habilidad");
      return;
    }

    const newSkill: Skill = {
      id: Date.now().toString(),
      name: skillName.trim(),
      level: selectedLevel,
    };

    setCVData((prev) => ({
      ...prev,
      skills: [...(prev.skills || []), newSkill],
    }));

    setSkillName("");
    setSelectedLevel("Básico");
  };

  const removeSkill = (index: number) => {
    setCVData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habilidades Técnicas</Text>

      <TextInput
        placeholder="Ej: JavaScript, React, Linux..."
        placeholderTextColor="#aaa"
        style={styles.input}
        value={skillName}
        onChangeText={setSkillName}
      />

      <View style={styles.levelContainer}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level}
            style={[
              styles.levelButton,
              selectedLevel === level && styles.selectedLevel,
            ]}
            onPress={() => setSelectedLevel(level)}
          >
            <Text
              style={[
                styles.levelText,
                selectedLevel === level && styles.selectedLevelText,
              ]}
            >
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={addSkill}>
        <Text style={styles.addButtonText}>+ Agregar Habilidad</Text>
      </TouchableOpacity>

      <FlatList
        data={cvData.skills || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.skillItem}>
            <Text style={styles.skillText}>
              {item.name} — <Text style={styles.skillLevel}>{item.level}</Text>
            </Text>
            <TouchableOpacity onPress={() => removeSkill(index)}>
              <Text style={styles.removeButton}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No has agregado habilidades aún.</Text>
        }
      />

      <TouchableOpacity style={styles.finishButton} onPress={() => router.back()}>
        <Text style={styles.finishText}>Guardar y Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1c1c1c",
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: "#f39c12",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#2c3e50",
    color: "#fff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
  },
  levelContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  levelButton: {
    flex: 1,
    backgroundColor: "#34495e",
    padding: 10,
    marginHorizontal: 3,
    borderRadius: 6,
    alignItems: "center",
  },
  selectedLevel: {
    backgroundColor: "#f39c12",
  },
  levelText: {
    color: "#ecf0f1",
    fontWeight: "600",
  },
  selectedLevelText: {
    color: "#1c1c1c",
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#e67e22",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  skillItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#2c3e50",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  skillText: {
    color: "#fff",
    fontSize: 16,
  },
  skillLevel: {
    color: "#f39c12",
    fontWeight: "600",
  },
  removeButton: {
    color: "#e74c3c",
    fontSize: 18,
  },
  emptyText: {
    color: "#7f8c8d",
    textAlign: "center",
    marginTop: 15,
  },
  finishButton: {
    backgroundColor: "#f39c12",
    padding: 14,
    borderRadius: 10,
    marginTop: 30,
  },
  finishText: {
    color: "#1c1c1c",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});
