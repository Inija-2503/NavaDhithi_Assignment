"use client";
import FeedbackCard from "./FeedbackCard";

export default function ReviewDisplay({ results }) {
  if (!results) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
        <div className="text-4xl mb-4">🔍</div>
        <h3 className="text-lg font-semibold text-slate-700">
          Ready for Analysis
        </h3>
        <p className="text-slate-500 max-w-xs">
          Paste your code and click Analyze to see potential bugs,
          improvements, and style suggestions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Overall Quality Summary */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-1">
          Analysis Summary
        </h2>
        <p className="text-slate-800 text-lg font-medium italic">
          {results.summary}
        </p>
      </div>

      {/* Categorized Feedbacks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-700">Detailed Feedback</h3>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
            {results.reviews?.length || 0} Issues Found
          </span>
        </div>

        {results.reviews && results.reviews.length > 0 ? (
          results.reviews.map((item, index) => (
            <FeedbackCard key={index} feedback={item} />
          ))
        ) : (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
            No specific issues found. Great job!
          </div>
        )}
      </div>
    </div>
  );
}
