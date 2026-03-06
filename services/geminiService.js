import genAI from '../config/gemini.js';

export const generateInterviewQuestions = async (resumeText) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in server/.env");
  }
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an expert technical interviewer. Based on the following resume text, generate exactly 15 questions divided into 3 categories: 
    1. HR Questions (Behavioral, personality, culture fit)
    2. Technical Questions (Based on skills mentioned)
    3. Project Deep-Dive Questions (Based on specific projects in the resume)

    The output MUST be a valid JSON object with the following structure:
    {
      "hrQuestions": ["q1", "q2", "q3", "q4", "q5"],
      "technicalQuestions": ["q1", "q2", "q3", "q4", "q5"],
      "projectQuestions": ["q1", "q2", "q3", "q4", "q5"]
    }

    Resume Text:
    ${resumeText}

    Return ONLY the JSON object. No extra text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean up potential markdown code blocks
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("Gemini API Error (Interview):", error);
    throw error;
  }
};

export const evaluateAnswer = async (question, answer) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    As an interviewer, evaluate the following candidate's answer to a specific question.
    Question: ${question}
    Answer: ${answer}

    Provide evaluation in the following JSON format:
    {
      "score": number (0-10),
      "strengths": "string",
      "improvements": "string",
      "idealAnswer": "string"
    }

    Return ONLY the JSON object. No extra text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("Gemini API Error (Evaluation):", error);
    throw error;
  }
};

export const generateLearningContent = async (topic) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    Generate a detailed educational guide on the topic: "${topic}".
    The output MUST be a valid JSON object with the following structure:
    {
      "definition": "string",
      "whyImportant": "string",
      "types": ["type1", "type2"],
      "realWorldUse": "string",
      "timeComplexity": "string",
      "exampleCode": "string (formatted with proper indentation)",
      "commonMistakes": ["mistake1", "mistake2"],
      "summary": "string"
    }

    Return ONLY the JSON object. No extra text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("Gemini API Error (Learning):", error);
    throw error;
  }
};

export const generateMCQs = async (topic) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    Generate 20 Multiple Choice Questions (MCQs) for the topic: "${topic}".
    Requirements:
    - Mix of easy, medium, and hard difficulty.
    - Conceptual + Scenario-based questions.
    - Exactly 20 questions.

    Output format:
    {
      "questions": [
        {
          "question": "string",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": "A" (Must be one of the characters: A, B, C, or D corresponding to the index in options)
        }
      ]
    }

    Return ONLY the JSON object. No extra text.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanedJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("Gemini API Error (MCQ):", error);
    throw error;
  }
};
