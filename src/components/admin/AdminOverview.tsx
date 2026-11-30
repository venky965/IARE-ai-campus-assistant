import React from 'react';
import { 
  FileText, 
  Globe, 
  Layers, 
  MessageSquare, 
  CheckCircle2, 
  Users, 
  ArrowUpRight, 
  TrendingUp, 
  Play, 
  Upload, 
  Terminal, 
  School,
  ExternalLink,
  Clock,
  Sparkles
} from 'lucide-react';
import { AnalyticsData } from '../../types';

interface AdminOverviewProps {
  stats: {
    totalDocuments: number;
    indexedPages: number;
    totalChunks: number;
    totalQuestions: number;
    resolutionRate: number;
    activeUsers: number;
    totalDepartments: number;
    totalFaculty: number;
  };
  analytics: AnalyticsData;
  onNavigate: (tab: 'documents' | 'crawler' | 'debugger' | 'analytics' | 'directory') => void;
  onStartCrawl: () => void;
  crawlerStatus: {
    status: string;
    progressPercent: number;
  };
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  stats,
  analytics,
  onNavigate,
  onStartCrawl,
  crawlerStatus
}) => {
  const metricCards = [
    {
      label: 'Verified Documents',
      value: stats.totalDocuments,
      subtext: 'PDFs & Handbooks',
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-100',
      actionTab: 'documents' as const
    },
    {
      label: 'Indexed Web Pages',
      value: stats.indexedPages,
      subtext: 'iare.ac.in domains',
      icon: Globe,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100',
      actionTab: 'crawler' as const
    },
    {
      label: 'Knowledge Chunks',
      value: stats.totalChunks.toLocaleString(),
      subtext: 'Vector Embeddings',
      icon: Layers,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      actionTab: 'documents' as const
    },
    {
      label: 'Total Queries Handled',
      value: stats.totalQuestions.toLocaleString(),
      subtext: analytics.hasPriorPeriodData
        ? `${analytics.queriesTrendPercent >= 0 ? '+' : ''}${analytics.queriesTrendPercent}% vs prior period`
        : `${analytics.totalQueries30d} in last 30 days`,
      icon: MessageSquare,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
      actionTab: 'analytics' as const
    },
    {
      label: 'Grounding Accuracy',
      value: `${stats.resolutionRate}%`,
      subtext: stats.totalQuestions > 0 ? 'Verified responses' : 'No data available',
      icon: CheckCircle2,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      border: 'border-teal-100',
      actionTab: 'debugger' as const
    },
    {
      label: 'Active Campus Sessions',
      value: stats.activeUsers,
      subtext: stats.activeUsers > 0 ? 'Distinct chat sessions (30d)' : 'No active sessions',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      border: 'border-purple-100',
      actionTab: 'analytics' as const
    }
  ];

  return (
    <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#002b52] to-[#004b87] rounded-2xl p-6 md:p-8 text-white shadow-sm border border-blue-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-xs font-semibold text-blue-200">
            <School className="w-3.5 h-3.5" />
            <span>Institute of Aeronautical Engineering • Hyderabad</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-['Plus_Jakarta_Sans']">
            Autonomous Campus AI Intelligence
          </h2>
          <p className="text-sm text-blue-100/80 leading-relaxed">
            Multi-stage Hybrid RAG system indexing autonomous academic regulations (R20/R22), 11 engineering departments, official administrative offices, placement archives, and SAMVIDHA portal regulations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('documents')}
            className="flex items-center gap-2 px-4 py-2.5 bg-white text-[#003366] hover:bg-blue-50 rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>

          <button
            onClick={onStartCrawl}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Run Domain Crawl</span>
          </button>
        </div>
      </div>

      {/* 6 High-Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigate(card.actionTab)}
              className={`p-5 bg-white rounded-xl border ${card.border} hover:border-blue-400 shadow-2xs hover:shadow-md transition-all cursor-pointer group flex items-start justify-between`}
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {card.label}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans'] group-hover:text-blue-700 transition-colors">
                  {card.value}
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  {card.subtext}
                </p>
              </div>

              <div className={`p-3 rounded-xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform`}>
                <IconComp className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Launch & Status Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Activity Log */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                Recent User Query Inquiries
              </h3>
              <p className="text-xs text-slate-500">Live stream of student questions processed through hybrid RAG</p>
            </div>
            <button
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              <span>View Analytics</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {analytics.activityLogs && analytics.activityLogs.length > 0 ? (
              analytics.activityLogs.map((log) => (
                <div key={log.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        log.success === false
                          ? 'bg-red-500'
                          : log.answered === false
                          ? 'bg-amber-500'
                          : 'bg-blue-500'
                      }`}
                    ></span>
                    <span className="font-medium text-slate-800 truncate">{log.query}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {typeof log.latencyMs === 'number' && (
                      <span className="text-[11px] font-mono text-slate-400">{log.latencyMs}ms</span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      {log.department}
                    </span>
                    <span className="text-slate-400 font-mono">{log.timeAgo}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Quick Control Shortcuts */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Engine Tools & Shortcuts
            </h3>
            <p className="text-xs text-slate-500">Fast access to admin sub-modules</p>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={() => onNavigate('debugger')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-cyan-400 hover:bg-cyan-50/50 flex items-center justify-between text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-100 text-cyan-700">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-cyan-800">RAG Inspector</h4>
                  <p className="text-[11px] text-slate-500">Test vector similarity & chunking</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-700" />
            </button>

            <button
              onClick={() => onNavigate('crawler')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 flex items-center justify-between text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100 text-amber-700">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-amber-800">Crawler Terminal</h4>
                  <p className="text-[11px] text-slate-500">Monitor live domain parsing logs</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700" />
            </button>

            <button
              onClick={() => onNavigate('directory')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 flex items-center justify-between text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-100 text-indigo-700">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-indigo-800">Faculty Roster</h4>
                  <p className="text-[11px] text-slate-500">11 departments & HOD records</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-700" />
            </button>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <div className="flex items-center justify-between font-semibold text-slate-700">
              <span>Domain Ingestion</span>
              <span className="text-emerald-700">{crawlerStatus.status}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${crawlerStatus.progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
