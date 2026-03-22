"use client";

import { useState } from "react";

const THEME = {
  bg: "bg-gradient-to-br from-teal-950 via-slate-900 to-black",
  card: "bg-slate-900/80 border border-teal-500/30",
  accent: "text-teal-400",
  accentBg: "bg-teal-500 hover:bg-teal-400",
  input: "bg-slate-800/80 border-slate-700 text-white placeholder-slate-500 focus:border-teal-500 focus:ring-teal-500/30",
  label: "text-slate-300",
};

export default function ProductSpecSheetPage() {
  const [form, setForm] = useState({ productName: "", productType: "", targetMarket: "", topFeatures: "", pricingModel: "", keyDifferentiator: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${THEME.bg} text-white p-6`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-5xl">📋</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
              AI Product Spec Sheet Generator
            </h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Generate a complete, professional product spec sheet / one-pager in seconds — problem statements, feature deep-dives, technical specs, competitive comparisons, pricing tables, and customer stories.
          </p>
        </div>

        <div className={`${THEME.card} rounded-2xl p-8 mb-8 shadow-2xl shadow-teal-900/20`}>
          <h2 className={`text-lg font-semibold ${THEME.accent} mb-6 flex items-center gap-2`}>
            <span>🔧</span> Describe Your Product
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Product Name</label>
                <input name="productName" value={form.productName} onChange={handleChange} placeholder="e.g. AI Pipeline Predictor" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Product Type</label>
                <select name="productType" value={form.productType} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select type...</option>
                  <option value="SaaS platform">SaaS platform</option>
                  <option value="API / Developer tool">API / Developer tool</option>
                  <option value="Mobile app">Mobile app</option>
                  <option value="Data / Analytics product">Data / Analytics product</option>
                  <option value="AI / ML product">AI / ML product</option>
                  <option value="Automation / Workflow tool">Automation / Workflow tool</option>
                  <option value="Security / Compliance tool">Security / Compliance tool</option>
                  <option value="Communication / Collaboration">Communication / Collaboration</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Target Market</label>
                <input name="targetMarket" value={form.targetMarket} onChange={handleChange} placeholder="e.g. B2B SaaS sales teams (10-500 users)" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Pricing Model</label>
                <input name="pricingModel" value={form.pricingModel} onChange={handleChange} placeholder="e.g. $49/seat/month, enterprise custom" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Top Features (comma-separated)</label>
              <textarea
                name="topFeatures"
                value={form.topFeatures}
                onChange={handleChange}
                rows={2}
                placeholder="e.g. AI-powered deal scoring, real-time pipeline visibility, rep performance analytics..."
                className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Key Differentiator</label>
              <input name="keyDifferentiator" value={form.keyDifferentiator} onChange={handleChange} placeholder="e.g. Most accurate AI deal prediction (94% vs industry avg 72%)" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                loading ? "bg-slate-700 text-slate-400 cursor-not-allowed" : `${THEME.accentBg} text-slate-900 shadow-lg shadow-teal-500/30 hover:shadow-teal-400/50`
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Building your spec sheet...
                </span>
              ) : (
                "⚡ Generate Product Spec Sheet"
              )}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {result && (
          <div className={`${THEME.card} rounded-2xl p-8 shadow-2xl shadow-teal-900/20`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${THEME.accent} flex items-center gap-2`}>
                <span>📄</span> Generated Product Spec Sheet
              </h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-slate-400 hover:text-teal-400 transition-colors px-3 py-1.5 rounded-lg border border-slate-700 hover:border-teal-500/50">
                📋 Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-slate-600 text-sm">
          Powered by DeepSeek · Built with OpenAI SDK + Next.js
        </div>
      </div>
    </div>
  );
}
