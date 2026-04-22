NavaDhithi\_Assignment
======================

Project Setup Instructions
--------------------------

Follow these steps to get the application running on your local machine.

### 1\. Prerequisites

*   **Node.js** (v18.0.0 or higher)
    
*   **npm** or **yarn** or **pnpm**
    
*   A **Google AI Studio API Key** (Get one at [aistudio.google.com](https://aistudio.google.com/))
    

### 2\. Installation

Clone the repository and install the dependencies:

    git clone  "Github URL"
    cd ai-code-reviewer  
    npm install   

### 3\. Environment Configuration

Create a file named .env in the root directory and add your API key:

       GEMINI_API_KEY=your_actual_api_key_here   

### 4\. Run the Application

Start the development server:

    npm run dev

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) in your browser.

Tech Stack
----------

*   **Frontend:** **Next.js (App Router)** for optimized routing and performance.
    
*   **Styling:** **Tailwind CSS** for a responsive, modern developer-centric UI.
    
*   **AI Engine:** **Google Gemini 3 Flash Preview** via the @google/generative-ai SDK.
    

Architecture / Flow Explanation
-------------------------------

The application follows a **Client-Server-AI** architectural pattern to ensure security and scalability:

1.  **Frontend (Client Side):** Next.js (Next.js App Router) captures user code and manages the application state (loading, errors, and results).
    
2.  **API Route (Server Side):** An internal Route Handler (/api/review) acts as a secure gateway. It receives the code, attaches the private API key, and communicates with the AI service.
    
3.  **AI Service Layer:** A dedicated utility (lib/gemini.js) handles the logic of wrapping user code in system prompts and interacting with the Google Generative AI SDK.
    
4.  **Parsing & Mapping:** Raw AI output is sanitized and parsed into a JSON object, which the frontend then maps into categorized **FeedbackCards**.
    

AI Tools and Models Used
---------------------------

*   **Primary Model:** gemini-3-flash-preview — Selected for its advanced reasoning capabilities and low latency for code analysis.
    
*   **Framework:** Google Generative AI SDK (@google/generative-ai).
    
*   **Styling:** Tailwind CSS for a modern, responsive developer interface.
    

Prompts Used
---------------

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


Prompt Strategy Used
--------------------

*   **Role Prompting:** Instructing the AI to act as a "Senior Software Engineer" to set a high standard for feedback.
    
*   **Structured Output Enforcement:** Using responseMimeType: "application/json" in the generation configuration to force the model to comply with the JSON schema.
    
*   **Zero-Shot Constraint:** Providing a specific schema template within the prompt to eliminate formatting errors.
    

How Incorrect or Misleading Suggestions were Handled
----------------------------------------------------

To ensure the reliability of the "AI Code Sentinel," several engineering safeguards were implemented:

1.  **Deterministic Temperature:** The model's **temperature is set to 0.1**. This prevents the AI from being "creative" with code rules and forces it to rely on established programming standards.
    
2.  **Regex Post-Processing:** LLMs sometimes wrap JSON in markdown blocks despite instructions. I implemented a cleanup utility text.replace(/ \\\`\`json/g, "")to ensure the application never crashes duringJSON.parse()\`.
    
3.  **Validation via Line Numbers:** By requiring the AI to provide specific line numbers, the tool forces the model to ground its feedback in the actual text provided, reducing generic or irrelevant suggestions.
    
4.  **Error Boundaries:** The frontend includes error handling to catch API failures (like service overloads) and display user-friendly messages instead of a system crash.
    

Limitations
-----------

*   **Runtime Context:** As a static analyzer, the tool cannot detect bugs that depend on external runtime data or specific environment configurations.
    
*   **Context Window:** Extremely large files (thousands of lines) may reach the token limit of the AI model.
    

Possible Improvements
---------------------

1.  **Multi-file Context:** Allowing users to upload multiple files to analyze inter-file dependencies and imports.
    
2.  **GitHub Integration:** Creating a GitHub Action to automatically provide these reviews on Pull Requests.
    
3.  **Security Focus:** Adding specific checks for the OWASP Top 10 security vulnerabilities.
    
4.  **Auto-Fix Feature:** A button to automatically rewrite the user's code based on the AI's "Suggestion" field.
