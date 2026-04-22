"use client";

import { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import ReviewDisplay from "./components/ReviewDisplay";

export default function Home() {
  const [code, setCode] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });
      //it stores the data which is returned from the POST Function
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResults(data);
    } catch (err) {
      setError(err.message);
      console.error("Analysis Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            AI Code Reviewer
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get instant feedback on your code quality. Our AI identifies bugs,
            suggests performance optimizations, and enforces best practices.
          </p>
        </div>

        {/* Error Callout */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center">
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Main Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <section className="h-full">
            <div className="flex items-center mb-4">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-2">
                1
              </span>
              <h2 className="text-lg font-semibold text-slate-800">
                Paste your code
              </h2>
            </div>
            <CodeEditor
              code={code}
              setCode={setCode}
              onAnalyze={handleAnalyze}
              loading={loading}
            />
          </section>

          <section className="h-full lg:sticky lg:top-10">
            <div className="flex items-center mb-4">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-2">
                2
              </span>
              <h2 className="text-lg font-semibold text-slate-800">
                Review Results
              </h2>
            </div>
            <div className="min-h-[500px]">
              <ReviewDisplay results={results} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
