import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Search, 
  Sparkles, 
  Clock, 
  Layers, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  Cpu, 
  BookOpen, 
  ArrowRight,
  Maximize2,
  X,
  Code
} from 'lucide-react';
import Markdown from 'react-markdown';
import { RetrievalDebugResult } from '../../types';

interface RetrievalDebuggerViewProps {
  initialQuery?: string;
  onDebugQuery: (query: string) => Promise<RetrievalDebugResult | null>;
  isLoading?: boolean;
}

export const RetrievalDebuggerView: React.FC<RetrievalDebuggerViewProps> = ({
  initialQuery = '',
  onDebugQuery,
  isLoading = false
}) => {
  const [testQuery, setTestQuery] = useState(initialQuery || 'Who is the HOD of Computer Science and Engineering?');
  const [debugResult, setDebugResult] = useState<RetrievalDebugResult | null>(null);
  const [inspectingChunk, setInspectingChunk] = useState<any | null>(null);

  const sampleQueries = [
    'Who is the HOD of Computer Science and Engineering?',
    'What is the attendance condonation criteria in R20 regulations?',
    'What was the highest placement package in IARE this year?',
    'Who is the Principal of IARE and where is his office?',
    'What are the working hours of the Central Library?'
  ];

  useEffect(() => {
    if (initialQuery) {
      setTestQuery(initialQuery);
      runDebug(initialQuery);
    } else {
      runDebug(testQuery);
    }
  }, [initialQuery]);

  const runDebug = async (q: string) => {
    if (!q.trim()) return;
    const res = await onDebugQuery(q);
    if (res) {
      setDebugResult(res);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runDebug(testQuery);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
          <Terminal className="w-6 h-6 text-cyan-600" />
          Hybrid Retrieval & Vector Debugger (RAG Inspector)
        </h2>
        <p className="text-xs md:text-sm text-slate-500">
          Inspect vector cosine similarity, structured entity resolution, lexical boosting, and prompt assembly
        </p>
      </div>

      {/* Query Tester Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={testQuery}
              onChange={(e) => setTestQuery(e.target.value)}
              placeholder="Enter question to trace hybrid retrieval pipeline..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs md:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:border-cyan-600 transition-colors font-medium text-slate-900"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !testQuery.trim()}
            className="px-5 py-2.5 bg-cyan-700 hover:bg-cyan-800 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer flex items-center gap-2 shadow-xs shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isLoading ? 'Tracing Retrieval...' : 'Inspect RAG'}</span>
          </button>
        </form>

        {/* Quick Sample Queries */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] pt-1">
          <span className="font-semibold text-slate-400 uppercase tracking-wider shrink-0">Presets:</span>
          {sampleQueries.map((sq, i) => (
            <button
              key={i}
              onClick={() => {
                setTestQuery(sq);
                runDebug(sq);
              }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-cyan-50 hover:text-cyan-800 rounded-lg text-slate-600 whitespace-nowrap transition-colors cursor-pointer"
            >
              {sq}
            </button>
          ))}
        </div>
      </div>

      {/* Debug Results */}
      {debugResult && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Execution Latency</p>
              <h4 className="text-xl font-bold text-slate-900 mt-1 font-['Plus_Jakarta_Sans'] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-cyan-600" />
                <span>{debugResult.latencyMs} ms</span>
              </h4>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Chunks Retrieved</p>
              <h4 className="text-xl font-bold text-blue-600 mt-1 font-['Plus_Jakarta_Sans'] flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>{debugResult.totalChunksFound} Chunks</span>
              </h4>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Entity Extraction</p>
              <h4 className="text-xl font-bold text-emerald-600 mt-1 font-['Plus_Jakarta_Sans'] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{debugResult.structuredEntityMatches.length} Matches</span>
              </h4>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Synthesis Model</p>
              <h4 className="text-sm font-bold text-purple-700 mt-1 font-mono flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-600" />
                <span className="truncate">{debugResult.modelUsed}</span>
              </h4>
            </div>
          </div>

          {/* Detected Intents & Retrieval Method */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Detected Intents:</span>
              {(debugResult.detectedIntents && debugResult.detectedIntents.length > 0) ? (
                debugResult.detectedIntents.map((intent, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wide border border-cyan-200"
                  >
                    {intent}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">general information</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Method:</span>
              <span className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold border border-indigo-200">
                {debugResult.retrievalMethod || 'Hybrid BM25 + Vector Cosine + Entity Matching'}
              </span>
            </div>
          </div>

          {/* Structured Entity Matches */}
          {debugResult.structuredEntityMatches.length > 0 && (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <h3 className="text-sm font-bold text-emerald-900 font-['Plus_Jakarta_Sans']">
                  Structured Institutional Entity Matches
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {debugResult.structuredEntityMatches.map((ent, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-emerald-200 text-xs space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{ent.name}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                        {ent.type}
                      </span>
                    </div>
                    <pre className="p-2 bg-slate-50 rounded text-[11px] font-mono text-slate-700 overflow-x-auto max-h-32">
                      {JSON.stringify(ent.details, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Retrieved Knowledge Contexts & Vector Similarity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-600" />
                Ranked Retrieved Context Chunks ({debugResult.retrievedContexts.length})
              </h3>
              <span className="text-xs text-slate-500">Sorted by Vector Cosine Similarity & Lexical Relevance</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {debugResult.retrievedContexts.map((ctx, idx) => (
                <div
                  key={ctx.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-blue-300 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
                      <div>
                        <span className="text-[10px] font-bold font-mono text-blue-600 uppercase">
                          Rank #{idx + 1}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 line-clamp-1">
                          {ctx.sourceDocument}
                        </h4>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="px-2 py-0.5 rounded-full text-xs font-extrabold bg-blue-50 text-blue-700 border border-blue-200">
                          {ctx.similarityPercent}% Match
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed line-clamp-4 font-normal bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      {ctx.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-medium">
                        {ctx.category}
                      </span>
                      {ctx.pageNumber && (
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded font-bold">
                          Page {ctx.pageNumber}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {ctx.sourceUrl && (
                        <a
                          href={ctx.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-cyan-700 flex items-center gap-0.5"
                          title="Open official source"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        onClick={() => setInspectingChunk(ctx)}
                        className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Full Chunk</span>
                        <Maximize2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Evidence Preview */}
          {debugResult.finalEvidence && (
            <div className="bg-slate-900 text-slate-200 rounded-2xl p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span className="text-amber-400 font-bold flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
                  <FileText className="w-4 h-4" />
                  Final Grounded Evidence Chunks Sent to Model
                </span>
                <span className="text-slate-400 text-[10px]">Strict Grounding Context</span>
              </div>
              <pre className="whitespace-pre-wrap overflow-x-auto max-h-48 text-[11px] text-slate-300 leading-relaxed">
                {debugResult.finalEvidence}
              </pre>
            </div>
          )}

          {/* Final Synthesized Response Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                  Final Grounded Synthesis Output
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {debugResult.citationsUsed.length} Grounded Citations Attached
              </span>
            </div>

            <div className="prose prose-sm max-w-none text-slate-800 bg-slate-50 p-4 rounded-xl border border-slate-200 leading-relaxed">
              <Markdown>{debugResult.finalSynthesizedResponse}</Markdown>
            </div>
          </div>
        </div>
      )}

      {/* Inspect Full Chunk Modal */}
      {inspectingChunk && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                  {inspectingChunk.sourceDocument}
                </h3>
                <p className="text-xs text-slate-500">
                  Vector Match: {inspectingChunk.similarityPercent}% • Category: {inspectingChunk.category}
                </p>
              </div>
              <button
                onClick={() => setInspectingChunk(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 max-h-96 overflow-y-auto font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
              {inspectingChunk.content}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setInspectingChunk(null)}
                className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
