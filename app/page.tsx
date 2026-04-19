"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
            👁 Vision Test Results Interpreter
          </h1>
          <p className="text-gray-400 text-lg">
            Input VA scores, IOP, refraction, visual fields, and OCT results to receive an interpretation of refractive error, glaucoma risk, macular changes, and referral urgency.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-orange-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-orange-300 uppercase tracking-wide">
            Vision Test Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-orange-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            rows={10}
            placeholder={`Example:\nVisual Acuity: OD +1.25 sph, OS +1.50 sph\nIOP: OD 18 mmHg, OS 21 mmHg\nRefraction: mild myopia, age 55\nVisual Fields: OD full, OS mild superior defect\nOCT Macula: no edema, RNFL normal\n\nPaste your vision test results here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Analyzing..." : "Generate Vision Interpretation"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-orange-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-orange-300 uppercase tracking-wide mb-4">Vision Analysis</h2>
            <div className="prose prose-invert prose-orange max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
