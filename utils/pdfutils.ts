import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { CVData } from '@/types/cv.types';

export const generateAndSharePDF = async (cvData: CVData) => {
    const html = `
    <html>
      <head>
        <style>
          body { font-family: sans-serif; padding: 20px; }
          h1 { color: #333; }
        </style>
      </head>
      <body>
        <h1>${cvData.personalInfo.fullName}</h1>
        <!-- experiencia, educación, habilidades -->
      </body>
    </html>
  `;
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
};
