require('dotenv').config({ path: './apps/backend/.env' });
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testGemini() {
  const key = process.env.GEMINI_API_KEY;
  console.log('Testing with key:', key ? `${key.substring(0, 5)}...` : 'MISSING');
  
  if (!key || key.startsWith('your_')) {
    console.log('Please provide a real API key in apps/backend/.env');
    return;
  }

  try {
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Hello?");
    console.log('Gemini Response:', result.response.text());
    console.log('SUCCESS: gemini-2.5-flash is working!');
  } catch (error) {
    console.error('FAILURE: Global error:', error.message);
  }
}

testGemini();
