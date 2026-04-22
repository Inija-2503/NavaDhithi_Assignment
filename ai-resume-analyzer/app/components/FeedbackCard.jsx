"use client";

export default function FeedbackCard({ feedback }) {
  const { category, issue, suggestion, line } = feedback;

  // Define styles based on the category and maps category names to their corresponding styles the style includes  border, background, text color, and label color.
  const config = {
    Bug: {
      border: "border-red-500",
      bg: "bg-red-50",
      text: "text-red-700",
      label: "bg-red-100 text-red-800",
    },
    Improvement: {
      border: "border-blue-500",
      bg: "bg-blue-50",
      text: "text-blue-700",
      label: "bg-blue-100 text-blue-800",
    },
    Style: {
      border: "border-amber-500",
      bg: "bg-amber-50",
      text: "text-amber-700",
      label: "bg-amber-100 text-amber-800",
    },
  };

  const style = config[category] || config.Style;
  console.log(style);

  return (
    <div
      className={`mb-4 p-5 rounded-lg border-l-4 shadow-sm bg-white transition-all hover:shadow-md ${style.border}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span
          className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${style.label}`}
        >
          {category}
        </span>
        {line && (
          <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
            Line: {line}
          </span>
        )}
      </div>

      <h3 className="text-slate-900 font-bold text-base leading-tight mb-2">
        {issue}
      </h3>

      <div className={`text-sm p-3 rounded border ${style.bg} ${style.text}`}>
        <span className="font-bold mr-1">Fix:</span>
        {suggestion}
      </div>
    </div>
  );
}
