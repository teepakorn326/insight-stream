"use client"
import { useState } from 'react';
import { Activity, Send, Cpu, CheckCircle, AlertCircle } from 'lucide-react';

export default function Home() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyzeSentiment = async () => {
    if (!input) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      
      const res = await fetch('http://localhost:3000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to fetch');
      setResult(data);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-24">
      <div className="z-10 max-w-2xl w-full items-center justify-between font-mono text-sm">
        
        {/* Header */}
        <div className="flex items-center justify-center space-x-4 mb-10">
          <Activity className="text-blue-500 w-10 h-10" />
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            InsightStream
          </h1>
        </div>

        {/* Input Card */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-2xl border border-slate-700">
          <textarea
            className="w-full bg-slate-900 text-white p-4 rounded-lg border border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition"
            rows="3"
            placeholder="Type something here... (e.g., 'The service was terrible but the food was okay')"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <button
            onClick={analyzeSentiment}
            disabled={loading}
            className={`mt-4 w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-bold transition duration-200 ${
              loading ? 'bg-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'
            }`}
          >
            {loading ? (
              <span>Processing...</span>
            ) : (
              <>
                <Send size={18} />
                <span>Analyze Sentiment</span>
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-900/50 border border-red-500 text-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} /> {error}
          </div>
        )}

        {/* Result Card */}
        {result && result.data && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-6 rounded-xl border-l-4 shadow-lg ${
              result.data.analysis.sentiment === 'positive' ? 'bg-green-900/30 border-green-500' :
              result.data.analysis.sentiment === 'negative' ? 'bg-red-900/30 border-red-500' :
              'bg-yellow-900/30 border-yellow-500'
            }`}>
              
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold capitalize flex items-center gap-2">
                  {result.data.analysis.sentiment === 'positive' && <CheckCircle className="text-green-500" />}
                  {result.data.analysis.sentiment}
                </h2>
                <span className="bg-slate-700 px-3 py-1 rounded-full text-xs text-slate-300 flex items-center gap-1">
                  <Cpu size={12} /> {result.data.processed_by}
                </span>
              </div>

              <p className="text-slate-300 italic mb-4">"{result.data.analysis.summary}"</p>

              {/* Confidence Bar */}
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1 text-slate-400">
                  <span>Confidence Score</span>
                  <span>{(result.data.analysis.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${
                      result.data.analysis.sentiment === 'positive' ? 'bg-green-500' :
                      result.data.analysis.sentiment === 'negative' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} 
                    style={{ width: `${result.data.analysis.confidence * 100}%` }}
                  ></div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </main>
  );
}