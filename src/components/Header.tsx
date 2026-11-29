import React from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Search, 
  RefreshCw, 
  Award,
  Sparkles,
  PanelLeft,
  PanelLeftClose,
  Maximize2
} from 'lucide-react';

interface HeaderProps {
  currentTab: 'chat' | 'admin';
  adminSubTab: string;
  onRefresh?: () => void;
  isLoading?: boolean;
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  adminSubTab,
  onRefresh,
  isLoading = false,
  isSidebarOpen = true,
  onToggleSidebar
}) => {
  const getTitle = () => {
    if (currentTab === 'chat') {
      return {
        title: 'IARE Campus AI Assistant',
        subtitle: 'Institution-wide RAG Intelligence & Regulations Assistant'
      };
    }
    switch (adminSubTab) {
      case 'overview':
        return {
          title: 'Admin Console • System Overview',
          subtitle: 'Institutional knowledge graphs, crawl metrics, and query logs'
        };
      case 'documents':
        return {
          title: 'Knowledge Base • Documents & Regulations',
          subtitle: 'Manage verified institutional handbooks, syllabi, and PDF archives'
        };
      case 'crawler':
        return {
          title: 'Website Crawler & Domain Ingestion',
          subtitle: 'Autonomous crawler monitoring for https://www.iare.ac.in'
        };
      case 'debugger':
        return {
          title: 'Hybrid Retrieval Debugger (RAG Inspector)',
          subtitle: 'Inspect vector similarity, entity extraction, and grounding contexts'
        };
      case 'analytics':
        return {
          title: 'Analytics & Insights Dashboard',
          subtitle: 'Query trends, user satisfaction, and knowledge coverage'
        };
      case 'directory':
        return {
          title: 'IARE Departments & Faculty Directory',
          subtitle: 'Autonomous departments, HOD offices, and faculty credentials'
        };
      default:
        return {
          title: 'IARE Admin Console',
          subtitle: 'Autonomous Knowledge Management'
        };
    }
  };

  const info = getTitle();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shrink-0 z-10 shadow-xs">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            title={isSidebarOpen ? 'Hide Sidebar (Full Chat Mode)' : 'Show Sidebar'}
            className="p-2 rounded-xl text-slate-600 hover:text-blue-700 hover:bg-blue-50 border border-slate-200 shadow-2xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
          >
            <PanelLeft className="w-4 h-4 text-blue-600" />
            {!isSidebarOpen && (
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline">
                Menu
              </span>
            )}
          </button>
        )}

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm md:text-base font-bold text-[#0b1c30] tracking-tight font-['Plus_Jakarta_Sans']">
              {info.title}
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <Award className="w-3 h-3 text-blue-600" />
              NAAC A+ Autonomous
            </span>
          </div>
          <p className="text-xs text-slate-500 hidden sm:block">
            {info.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Academic year badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-lg border border-slate-200 text-xs font-medium text-slate-700">
          <Building2 className="w-3.5 h-3.5 text-slate-500" />
          <span>AY 2024–2025 (R20/R22)</span>
        </div>

        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={isLoading}
            title="Refresh Store Data"
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-blue-600' : ''}`} />
          </button>
        )}

        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs"></div>
          <span className="text-xs font-semibold text-slate-700 hidden sm:inline">IARE Autonomous</span>
        </div>
      </div>
    </header>
  );
};
