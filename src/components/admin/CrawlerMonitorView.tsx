import React, { useState } from 'react';
import { 
  Globe, 
  Play, 
  Pause, 
  RotateCcw, 
  Terminal, 
  Layers, 
  FileText, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Filter, 
  Trash2,
  ExternalLink,
  School
} from 'lucide-react';
import { CrawlerStatus, CrawlLog } from '../../types';

interface CrawlerMonitorViewProps {
  status: CrawlerStatus;
  logs: CrawlLog[];
  onStartCrawl: () => void;
  onPauseCrawl: () => void;
  onReindexAll: () => void;
  isLoading?: boolean;
}

export const CrawlerMonitorView: React.FC<CrawlerMonitorViewProps> = ({
  status,
  logs,
  onStartCrawl,
  onPauseCrawl,
  onReindexAll,
  isLoading = false
}) => {
  const [logFilter, setLogFilter] = useState<string>('ALL');

  const filteredLogs = logs.filter((log) => {
    if (logFilter === 'ALL') return true;
    return log.type === logFilter;
  });

  const getLogTypeBadge = (type: CrawlLog['type']) => {
    switch (type) {
      case 'SUCCESS':
        return 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30';
      case 'FETCH':
        return 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30';
      case 'PROCESS':
        return 'text-purple-400 bg-purple-950/60 border-purple-500/30';
      case 'WARN':
        return 'text-amber-400 bg-amber-950/60 border-amber-500/30';
      case 'ERROR':
        return 'text-red-400 bg-red-950/60 border-red-500/30';
      default:
        return 'text-blue-400 bg-blue-950/60 border-blue-500/30';
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
            <Globe className="w-6 h-6 text-blue-600" />
            Website Crawler & Domain Ingestion
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Autonomous web scraping & recursive ingestion for <strong>https://www.iare.ac.in</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {status.status === 'Active' ? (
            <button
              onClick={onPauseCrawl}
              className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Pause className="w-4 h-4" />
              <span>Pause Ingestion</span>
            </button>
          ) : (
            <button
              onClick={onStartCrawl}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Start Web Crawl</span>
            </button>
          )}

          <button
            onClick={onReindexAll}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Purge & Re-index All</span>
          </button>
        </div>
      </div>

      {/* Real-time Progress Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className={`relative flex h-3 w-3 ${status.status === 'Active' ? 'animate-ping' : ''}`}>
              <span className={`inline-flex rounded-full h-3 w-3 ${status.status === 'Active' ? 'bg-emerald-500' : status.status === 'Paused' ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-800">
                  Crawl Status: <span className="text-blue-700 font-extrabold">{status.status}</span>
                </h3>
                {status.status === 'Active' && (
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-mono animate-pulse">
                    Live Stream
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 truncate max-w-xl">
                Current URL: <code className="text-blue-600 font-mono">{status.currentUrl || 'https://www.iare.ac.in'}</code>
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-2xl font-black text-slate-900 font-['Plus_Jakarta_Sans']">
              {status.progressPercent}%
            </p>
            <p className="text-[11px] text-slate-400">
              {status.estimatedRemainingMinutes > 0 ? `~${status.estimatedRemainingMinutes} mins remaining` : 'Crawl Completed'}
            </p>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              status.status === 'Active'
                ? 'bg-blue-600 progress-bar-stripes animate-progress'
                : 'bg-emerald-600'
            }`}
            style={{ width: `${status.progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Metric Counters Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Pages Found</p>
          <h4 className="text-xl font-extrabold text-slate-900 mt-1 font-['Plus_Jakarta_Sans']">
            {status.pagesDiscovered}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Discovered</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Pages Parsed</p>
          <h4 className="text-xl font-extrabold text-emerald-600 mt-1 font-['Plus_Jakarta_Sans']">
            {status.pagesProcessed}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Processed</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Chunks</p>
          <h4 className="text-xl font-extrabold text-blue-600 mt-1 font-['Plus_Jakarta_Sans']">
            {status.chunksCreated.toLocaleString()}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Vector Chunks</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Departments</p>
          <h4 className="text-xl font-extrabold text-indigo-600 mt-1 font-['Plus_Jakarta_Sans']">
            {status.departmentsDiscovered}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">All 11 Depts</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Faculty</p>
          <h4 className="text-xl font-extrabold text-purple-600 mt-1 font-['Plus_Jakarta_Sans']">
            {status.facultyIndexed}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Profiles</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">PDFs Discovered</p>
          <h4 className="text-xl font-extrabold text-amber-600 mt-1 font-['Plus_Jakarta_Sans']">
            {status.pdfsDiscovered}
          </h4>
          <p className="text-[10px] text-slate-500 mt-0.5">Handbooks</p>
        </div>
      </div>

      {/* Live Terminal Console */}
      <div className="bg-[#081524] rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-slate-200">
        {/* Terminal Header */}
        <div className="bg-[#050e18] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            </div>
            <div className="flex items-center gap-2 pl-3 border-l border-slate-700">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-slate-300">
                iare-crawler-daemon • live stream
              </span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 text-[11px]">
            {['ALL', 'INFO', 'SUCCESS', 'FETCH', 'PROCESS'].map((filter) => (
              <button
                key={filter}
                onClick={() => setLogFilter(filter)}
                className={`px-2 py-0.5 rounded font-mono transition-colors cursor-pointer ${
                  logFilter === filter
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Logs Terminal Body */}
        <div className="p-4 font-mono text-xs max-h-96 overflow-y-auto space-y-2 select-text">
          {filteredLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-2.5 hover:bg-white/5 p-1 rounded transition-colors">
              <span className="text-slate-500 shrink-0 text-[10px]">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
              <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold border uppercase shrink-0 ${getLogTypeBadge(log.type)}`}>
                {log.type}
              </span>
              <div className="flex-1 text-slate-300 leading-relaxed">
                <span>{log.message}</span>
                {log.url && (
                  <span className="text-cyan-400 ml-1 hover:underline cursor-pointer">
                    [{log.url}]
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
