import { GoogleGenerativeAI } from "@google/generative-ai";

export const analyzeCode = async (code) => {
  const apiKey = process.env.GEMINI_API_KEY;
  //Condition to check whether the api key is present or not
  if(!apiKey) throw new Error("Missing API key.");
  //creates an instance to interact with the Google Generative AI by passing API as parameter.
  const genAI = new GoogleGenerativeAI(apiKey);
  //Defining the model
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
    generationConfig: {
      temperature: 0.1, 
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
    },
  });
//Prompt
  const prompt = `
    You are an expert Senior Software Engineer and specialized AI Code Reviewer. 
    Analyze the following code snippet for bugs, performance issues, and style consistency.

    STRICT INSTRUCTIONS:
    1. Return your response ONLY in valid JSON format.
    2. Do not include markdown formatting like \`\`\`json or any introductory text.
    3. Be specific about line numbers where issues occur.

    The JSON structure must be exactly:
    {
      "summary": "Short overall score (e.g., 8/10) and a high-level overview of the code quality.",
      "reviews": [
        {
          "category": "Bug",
          "issue": "Description of the logic error or potential crash.",
          "suggestion": "Specific code fix or logic change.",
          "line": 5
        },
        {
          "category": "Improvement",
          "issue": "Performance bottleneck or redundant logic.",
          "suggestion": "How to optimize this part.",
          "line": 12
        },
        {
          "category": "Style",
          "issue": "Naming conventions, indentation, or readability.",
          "suggestion": "Better coding practice.",
          "line": null
        }
      ]
    }

    Code to analyze:
    ${code}
  `;
//generateContent is method to generate content based on the prompt(the passed data can etheir be string orarray) and this method returns a promise
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Cleaning and parseing the response
  const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();
  //it returns a javascript object from the json string
  return JSON.parse(jsonString);
};