import React from "react";
import { View, StyleSheet, Button, ScrollView } from "react-native";
import { useCVContext } from "@/context/CVContext";
import { CVPreview } from "@/components/CVpreview";
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export default function PreviewScreen() {
    const { cvData } = useCVContext();

    const generatePDF = async () => {
        const html = `
        <html>
          <head>
            <style>
              body { font-family: sans-serif; padding: 20px; color: #333; }
              h1 { text-align: center; color: #222; }
              h2 { margin-top: 20px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
              ul { padding-left: 20px; }
              li { margin-bottom: 5px; }
              p { margin: 2px 0; }
            </style>
          </head>
          <body>
            <h1>${cvData.personalInfo.fullName || ''}</h1>
            <p>Email: ${cvData.personalInfo.email || ''}</p>
            <p>Teléfono: ${cvData.personalInfo.phone || ''}</p>

            <h2>Experiencia</h2>
            <ul>
              ${cvData.experiences.map(exp => `
                <li>
                  <strong>${exp.position}</strong> en ${exp.company} (${exp.startDate} - ${exp.endDate || 'Actual'})
                  <p>${exp.description || ''}</p>
                </li>
              `).join('')}
            </ul>

            <h2>Educación</h2>
            <ul>
              ${cvData.education.map(edu => `
                <li>
                  <strong>${edu.degree}</strong> - ${edu.institution} (${edu.graduationYear})
                </li>
              `).join('')}
            </ul>

            <h2>Habilidades</h2>
            <ul>
              ${cvData.skills.map(skill => `
                <li>${skill.name} ${skill.level ? `(${skill.level})` : ''}</li>
              `).join('')}
            </ul>
          </body>
        </html>
      `;

        try {
            const { uri } = await Print.printToFileAsync({ html });
            await Sharing.shareAsync(uri);
        } catch (error) {
            console.error("Error al generar el PDF:", error);
        }
    };

    return (
        <View style={styles.container}>
            {/* Botón de imprimir arriba */}
            <View style={styles.buttonWrapper}>
                <Button title="Exportar CV a PDF" onPress={generatePDF} />
            </View>

            <ScrollView style={{ flex: 1, marginTop: 10 }}>
                <CVPreview cvData={cvData} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 10 },
    buttonWrapper: {
        marginBottom: 10,
        marginHorizontal: 5,
    },
});
