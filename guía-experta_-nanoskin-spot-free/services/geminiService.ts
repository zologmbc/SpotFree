
import { GoogleGenAI } from "@google/genai";
import { Step, ProductInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateInstructions = async (): Promise<{ product: ProductInfo; steps: Step[] }> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    Genera un instructivo TÉCNICO y PROFESIONAL en ESPAÑOL para el producto "NANOSKIN SPOT FREE Acid Water Spot Remover".
    IMPORTANTE: Este producto es un removedor de manchas de agua de base ÁCIDA y CONCENTRADO.
    
    DEBES incluir obligatoriamente estas pautas técnicas:
    1. DILUCIÓN: Debe diluirse 4 a 1 (4 partes de agua por 1 de producto).
    2. SUPERFICIE: Siempre trabajar a la sombra y con la superficie fría al tacto.
    3. TIEMPO: Nunca dejar que el producto se seque sobre la pintura o vidrio.
    4. ENJUAGUE: Enjuagar con abundante agua inmediatamente después de frotar.

    Devuelve un objeto JSON con la siguiente estructura:
    {
      "product": {
        "name": "NANOSKIN SPOT FREE",
        "tagline": "Removedor de Manchas de Agua Ácida (Concentrado)",
        "description": "Potente fórmula ácida diseñada para disolver depósitos minerales y manchas de agua alcalina en pintura y vidrios. Requiere dilución y manejo cuidadoso.",
        "warnings": [
          "DILUIR SIEMPRE 4:1 antes de usar.",
          "NO aplicar sobre superficies calientes o bajo el sol directo.",
          "NO dejar que el producto se seque; puede causar daños permanentes.",
          "Usar guantes y protección ocular obligatoriamente."
        ]
      },
      "steps": [
        {
          "id": 1,
          "title": "Dilución Precisa (4:1)",
          "description": "Mezcle en un atomizador o cubeta 4 partes de agua por 1 parte de SPOT FREE. No use el producto puro a menos que sea una mancha extrema y bajo supervisión profesional.",
          "imagePrompt": "A professional car detailer mixing a blue liquid with water in a measuring bottle, ratio 4 to 1, clean laboratory style background, cinematic lighting",
          "icon": "fa-vial"
        },
        {
          "id": 2,
          "title": "Preparación de Superficie",
          "description": "Lave y seque el vehículo previamente. Asegúrese de que la superficie esté fría y el vehículo esté estacionado a la sombra.",
          "imagePrompt": "A hand touching a car hood in the shade to check temperature, professional automotive detailing environment",
          "icon": "fa-thermometer-empty"
        },
        {
          "id": 3,
          "title": "Aplicación Controlada",
          "description": "Aplique la solución diluida en un aplicador de microfibra o esponja. Trabaje áreas pequeñas (no mayores a 50x50cm) para mantener control total sobre el producto.",
          "imagePrompt": "Close up of a microfiber applicator applying product to a car window with water spots, professional focus",
          "icon": "fa-hand-sparkles"
        },
        {
          "id": 4,
          "title": "Agitación Suave",
          "description": "Frote suavemente la zona afectada durante 30 a 60 segundos. Si la mancha es persistente, repita el proceso en lugar de dejar el producto actuando más tiempo.",
          "imagePrompt": "Detailed view of a hand scrubbing water spots on car paint with a blue sponge, suds visible",
          "icon": "fa-wind"
        },
        {
          "id": 5,
          "title": "Enjuague e Interrupción",
          "description": "Enjuague con abundante agua inmediatamente para neutralizar el ácido. Seque con una toalla de microfibra limpia para verificar que la mancha haya desaparecido.",
          "imagePrompt": "A high pressure water hose rinsing a car door thoroughly, water beads flying, bright lighting",
          "icon": "fa-faucet-drip"
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  const data = JSON.parse(response.text || "{}");
  return data;
};

export const generateStepImage = async (imagePrompt: string): Promise<string> => {
  const model = 'gemini-2.5-flash-image';
  
  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [{ text: imagePrompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  return `https://picsum.photos/800/450?random=${Math.random()}`;
};
