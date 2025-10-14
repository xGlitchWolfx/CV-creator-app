import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  ActionSheetIOS,
  Platform,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useCVContext } from "../context/CVContext";
import * as ImagePicker from "expo-image-picker";

type SectionCardProps = {
  number: number;
  title: string;
  count: number;
  onPress: () => void;
  isComplete: boolean;
  thumbnailUri?: string;
};

const SectionCard: React.FC<SectionCardProps> = ({
  number,
  title,
  count,
  onPress,
  isComplete,
  thumbnailUri,
}) => {
  const PENDING_COLOR = "#f39c12";
  const COMPLETE_COLOR = "#2ecc71";
  const isPhotoSection = number === 0;
  const BUTTON_TEXT = isPhotoSection
    ? isComplete
      ? "Cambiar Foto"
      : "Subir Foto"
    : isComplete
    ? "Editar"
    : "Agregar";

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleGroup}>
          {number > 0 && <Text style={styles.cardNumber}>{number}.</Text>}
          <Text style={styles.cardTitle}>{title}</Text>
        </View>
        {isPhotoSection && isComplete && thumbnailUri && (
          <Image style={styles.thumbnail} source={{ uri: thumbnailUri }} />
        )}
      </View>

      <View style={styles.statusRow}>
        <Text
          style={[
            styles.statusText,
            { color: isComplete ? COMPLETE_COLOR : PENDING_COLOR },
          ]}
        >
          {isComplete
            ? `✓ ${isPhotoSection ? "Agregada" : count > 0 ? `${count} Agregada(s)` : "Completado"}`
            : `⭓ ${isPhotoSection ? "Opcional" : "Pendiente"}`}
        </Text>
      </View>

      <TouchableOpacity style={styles.actionButton} onPress={onPress}>
        <Text style={styles.buttonText}>{BUTTON_TEXT}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const { cvData, setCVData } = useCVContext();

  const isPersonalInfoComplete = !!(
    cvData.personalInfo.fullName && cvData.personalInfo.email
  );
  const hasExperience = cvData.experiences.length > 0;
  const hasEducation = cvData.education.length > 0;
  const hasPhoto = !!cvData.personalInfo.profileImage;
  const isPreviewEnabled = isPersonalInfoComplete;

  const handleImagePick = async (type: string) => {
    let result;

    if (type === "library") {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permiso Requerido",
          "Necesitamos permiso para acceder a tu galería."
        );
        return;
      }
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
    } else {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permiso Requerido",
          "Necesitamos permiso para usar la cámara."
        );
        return;
      }
      result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
    }

    if (!result.canceled) {
      const selectedImageUri = result.assets[0].uri;
      setCVData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          profileImage: selectedImageUri,
        },
      }));
    }
  };

  const showImageOptions = () => {
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ["Seleccionar de Galería", "Tomar Foto con Cámara", "Cancelar"],
          cancelButtonIndex: 2,
        },
        (buttonIndex) => {
          if (buttonIndex === 0) handleImagePick("library");
          else if (buttonIndex === 1) handleImagePick("camera");
        }
      );
    } else {
      Alert.alert("Subir Foto de Perfil", "Elige cómo quieres añadir tu foto.", [
        { text: "Cancelar", style: "cancel" },
        { text: "Seleccionar de Galería", onPress: () => handleImagePick("library") },
        { text: "Tomar Foto", onPress: () => handleImagePick("camera") },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.mainTitle}>Generador de CV</Text>
        <Text style={styles.subTitle}>Dashboard de Progreso</Text>

        <SectionCard
          number={0}
          title="Foto de Perfil"
          count={0}
          isComplete={hasPhoto}
          onPress={showImageOptions}
          thumbnailUri={cvData.personalInfo.profileImage}
        />

        <SectionCard
          number={1}
          title="Información Personal"
          count={0}
          isComplete={isPersonalInfoComplete}
          onPress={() => router.push("/personal-info")}
          thumbnailUri={undefined}
        />

        <SectionCard
          number={2}
          title="Experiencia Laboral"
          count={cvData.experiences.length}
          isComplete={hasExperience}
          onPress={() => router.push("/experience")}
          thumbnailUri={undefined}
        />

        <SectionCard
          number={3}
          title="Educación y Títulos"
          count={cvData.education.length}
          isComplete={hasEducation}
          onPress={() => router.push("/education")}
          thumbnailUri={undefined}
        />

        <SectionCard
          number={4}
          title="Habilidades Técnicas"
          count={cvData.skills?.length || 0}
          isComplete={(cvData.skills?.length || 0) > 0}
          onPress={() => router.push("/skills")}
          thumbnailUri={undefined}
        />
      </ScrollView>

      {/* 🔥 Botón fijo de vista previa, visible siempre */}
      <View style={styles.fixedPreviewContainer}>
        <TouchableOpacity
          style={[
            styles.previewButton,
            !isPreviewEnabled && styles.previewButtonDisabled,
          ]}
          onPress={() => router.push("/preview")}
          disabled={!isPreviewEnabled}
        >
          <Text style={styles.previewButtonText}>✨ Ver Vista Previa del CV</Text>
        </TouchableOpacity>

        {!isPreviewEnabled && (
          <Text style={styles.helpText}>
            ¡Ojo! Llena tu <Text style={{ fontWeight: "bold" }}>Info Personal</Text>{" "}
            para generar el CV.
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1c1c1c",
  },
  container: {
    flex: 1,
    padding: 15,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#f39c12",
    textAlign: "center",
  },
  subTitle: {
    fontSize: 16,
    color: "#bdc3c7",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#2c3e50",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  cardTitleGroup: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  cardNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#7f8c8d",
    marginRight: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ecf0f1",
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#f39c12",
    marginLeft: 10,
  },
  statusRow: {
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#34495e",
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    backgroundColor: "#34495e",
  },
  actionButton: {
    backgroundColor: "#e67e22",
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },
  fixedPreviewContainer: {
    position: "absolute",
    bottom: 10,
    left: 15,
    right: 15,
    alignItems: "center",
  },
  previewButton: {
    backgroundColor: "#f39c12",
    padding: 16,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  previewButtonDisabled: {
    backgroundColor: "#7f8c8d",
    opacity: 0.7,
  },
  previewButtonText: {
    color: "#1c1c1c",
    fontSize: 16,
    fontWeight: "bold",
  },
  helpText: {
    color: "#bdc3c7",
    textAlign: "center",
    marginTop: 8,
    fontSize: 14,
    fontStyle: "italic",
  },
});
