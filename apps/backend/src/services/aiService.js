const { GoogleGenerativeAI } = require("@google/generative-ai");

// Move initialization inside the action to ensure process.env is ready
const getModel = () => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  // Using gemini-2.0-flash as it is the current standard in 2026
  return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
};

const generateRemediesAction = async (userData) => {
  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.startsWith('your_')) {
      return getMockResponse(userData);
    }

    const model = getModel();
    const prompt = `
      You are an expert in natural home remedies and traditional medicine. 
      Generate a personalized home remedy plan based on the following patient data:
      
      Name: ${userData.patientName}
      Age: ${userData.age}
      Gender: ${userData.gender}
      Primary Illness: ${userData.illness}
      Symptoms: ${userData.symptoms}
      Duration: ${userData.duration} days
      Severity: ${userData.severity}
      Known Allergies: ${userData.allergies}
      Other Notes: ${userData.notes}

      Please provide the response in a structured JSON format with the following keys:
      1. "summary": A brief 2-3 sentence overview of the patient's condition and approach.
      2. "remedies": An array of 3-5 remedy objects, each with: "name", "ingredients" (array), "steps" (array), "dosage", "reliefTime".
      3. "dietaryAdvice": An array of strings.
      4. "lifestyleTips": An array of strings.
      5. "doctorWarning": A strong warning about when to seek professional medical attention.

      Ensure the remedies are safe, common, and use easily accessible ingredients. 
      IMPORTANT: Return ONLY the JSON object. No Markdown headers, no explaining.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Attempt to parse JSON. Sometimes AI adds markdown code blocks, so we strip them.
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error('Gemini AI Error Details:', error);
    
    // Check for specific error types to provide a helpful response
    const errorMessage = error.message || '';
    
    if (errorMessage.includes('location is not supported') || error.status === 403) {
      console.warn('Regional restriction detected. Falling back to Mock Mode.');
      return {
        ...getMockResponse(userData),
        isMock: true,
        reason: 'AI service is currently unavailable in your region. Providing standard high-quality advice.'
      };
    }

    if (errorMessage.includes('quota') || error.status === 429) {
      console.warn('Quota exceeded. Falling back to Mock Mode.');
      return {
        ...getMockResponse(userData),
        isMock: true,
        reason: 'AI service limit reached for today. Providing standard high-quality advice.'
      };
    }

    throw new Error('Failed to generate AI remedies: ' + errorMessage);
  }
};

const getMockResponse = (userData) => {
  return {
    summary: `Based on your symptoms (${userData.symptoms}), you seem to be experiencing a standard ${userData.illness}. We recommend natural hydration and rest.`,
    remedies: [
      {
        name: "Warm Ginger & Honey Tea",
        ingredients: ["Fresh Ginger", "Organic Honey", "Hot Water", "Lemon"],
        steps: [
          "Grate a small piece of fresh ginger into a cup.",
          "Add boiling water and let it steep for 5 minutes.",
          "Stir in one tablespoon of honey and a squeeze of lemon.",
          "Sip slowly while warm."
        ],
        dosage: "Drink 2-3 times a day",
        reliefTime: "within 30-60 minutes"
      },
      {
        name: "Steam Inhalation with Eucalyptus",
        ingredients: ["Hot Water", "2 drops Eucalyptus Oil", "Large Towel"],
        steps: [
          "Fill a large bowl with steaming hot water.",
          "Add eucalyptus oil.",
          "Cover your head with a towel and lean over the bowl.",
          "Breathe deeply for 10 minutes."
        ],
        dosage: "Once before bedtime",
        reliefTime: "Immediate congestion relief"
      }
    ],
    dietaryAdvice: [
      "Stay hydrated with warm fluids.",
      "Avoid cold drinks and dairy if experiencing congestion.",
      "Eat light, warm meals like soups."
    ],
    lifestyleTips: [
      "Get at least 8 hours of sleep.",
      "Keep your room well-ventilated.",
      "Use a humidifier if the air is dry."
    ],
    doctorWarning: "If your fever persists above 102°F or if you experience difficulty breathing, please consult a doctor immediately."
  };
};

module.exports = { generateRemediesAction };
