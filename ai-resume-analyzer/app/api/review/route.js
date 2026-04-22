import { analyzeCode } from "../../lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // 1. Extract data from the request
    const { code } = await req.json();

    // 2. Validate input
    if (!code || code.trim() === "") {
      return NextResponse.json(
        { error: "No code provided for analysis." },
        { status: 400 }
      );
    }

    // 3. Call the analysis logic and feedback is storing the respponsed text from gemini in proper format
    const feedback = await analyzeCode(code);

    // 4. Return the results to the frontend
    return NextResponse.json(feedback);

  } catch (error) {
    console.error("Analysis Error:", error);
    
    // 5.Providing a clear error message to the frontend
    return NextResponse.json(
      { 
        error: "Failed to analyze code.", 
        details: error.message 
      },
      { status: 500 }
    );
  }
}