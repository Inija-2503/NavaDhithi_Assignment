"use client";
//Function taking 4 props code(collects the user input), setCode(updates the user input), onAnalyze(triggers the analysis), and loading(indicates if the analysis is in progress) and its using destructuring to access these props.
export default function CodeEditor({ code, setCode, onAnalyze, loading }) {
  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="relative group flex-1">
        {/* Header for the "Editor" */}
        <div className="flex items-center justify-between bg-slate-800 px-4 py-2 rounded-t-lg border-b border-slate-700">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(e) => {
            // console.log(code);
            setCode(e.target.value);
          }}
          placeholder="// Paste your code here for review..."
          spellCheck="false"
          className="w-full h-[500px] p-4 bg-slate-900 text-slate-100 font-mono text-sm outline-none resize-none rounded-b-lg border border-slate-800 focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      <button
        onClick={onAnalyze}
        disabled={loading || !code.trim()}
        className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-all transform active:scale-[0.98] ${
          loading
            ? "bg-slate-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/20"
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Analyzing Code...
          </span>
        ) : (
          "Analyze Code"
        )}
      </button>
    </div>
  );
}
