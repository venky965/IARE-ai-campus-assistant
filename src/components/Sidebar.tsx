import React, { useState } from 'react';
import { 
  Bot, 
  LayoutDashboard, 
  BookOpen, 
  Globe, 
  Terminal, 
  BarChart3, 
  Users, 
  Plus, 
  Sparkles,
  School,
  ExternalLink,
  ShieldCheck,
  PanelLeftClose,
  MessageSquare,
  Trash2,
  Edit2,
  Check,
  X,
  History
} from 'lucide-react';
import { ChatSession } from '../types';

interface SidebarProps {
  currentTab: 'chat' | 'admin';
  adminSubTab: 'overview' | 'documents' | 'crawler' | 'debugger' | 'analytics' | 'directory';
  onSelectTab: (tab: 'chat' | 'admin') => void;
  onSelectAdminSubTab: (subTab: 'overview' | 'documents' | 'crawler' | 'debugger' | 'analytics' | 'directory') => void;
  onNewChat: () => void;
  sessions?: ChatSession[];
  activeSessionId?: string;
  onSelectSession?: (sessionId: string) => void;
  onDeleteSession?: (sessionId: string) => void;
  onRenameSession?: (sessionId: string, newTitle: string) => void;
  onClearAllSessions?: () => void;
  crawlerRunning?: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  adminSubTab,
  onSelectTab,
  onSelectAdminSubTab,
  onNewChat,
  sessions = [],
  activeSessionId,
  onSelectSession,
  onDeleteSession,
  onRenameSession,
  onClearAllSessions,
  crawlerRunning = false,
  isOpen,
  onToggle
}) => {
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState<string>('');

  const handleStartRename = (e: React.MouseEvent, session: ChatSession) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditTitle(session.title);
  };

  const handleSaveRename = (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    if (editTitle.trim() && onRenameSession) {
      onRenameSession(sessionId, editTitle.trim());
    }
    setEditingSessionId(null);
  };

  const handleCancelRename = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(null);
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const diffMin = Math.floor(diffMs / 60000);
      if (diffMin < 1) return 'Just now';
      if (diffMin < 60) return `${diffMin}m ago`;
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    } catch {
      return '';
    }
  };

  return (
    <aside
      className={`bg-[#0b1c30] text-slate-100 flex flex-col h-screen shrink-0 border-r border-[#1e344f] select-none transition-all duration-300 ease-in-out overflow-hidden z-20 ${
        isOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full border-r-0 p-0 pointer-events-none'
      }`}
    >
      {/* Brand Header with Close Button */}
      <div className="p-4 border-b border-[#1e344f] flex items-center justify-between min-w-[256px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#004b87] to-[#002d5c] border border-blue-400/30 flex items-center justify-center text-white shadow-md">
            <School className="w-5 h-5 text-blue-200" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight text-white flex items-center gap-1.5 font-['Plus_Jakarta_Sans']">
              IARE AI Assistant
              <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 bg-blue-500/20 text-blue-300 rounded border border-blue-400/30">RAG</span>
            </h1>
            <p className="text-xs text-blue-200/70 font-medium">Academic Intelligence</p>
          </div>
        </div>

        <button
          onClick={onToggle}
          id="btn-close-sidebar"
          title="Close Sidebar (Focus on Chat)"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Action: New Chat */}
      <div className="p-3">
        <button
          onClick={() => {
            onSelectTab('chat');
            onNewChat();
          }}
          id="btn-new-chat-sidebar"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-sm font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-5 scrollbar-thin scrollbar-thumb-slate-700">
        {/* Core User Workspace */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-bold tracking-wider text-blue-300/60 uppercase">
            User Workspace
          </div>
          <div className="space-y-1">
            <button
              onClick={() => onSelectTab('chat')}
              id="nav-campus-assistant"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'chat'
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4 text-blue-300" />
              <span className="flex-1 text-left">Campus Assistant</span>
              <span className="text-[10px] bg-blue-400/20 text-blue-200 px-1.5 py-0.5 rounded font-mono">Live</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('directory');
              }}
              id="nav-departments-faculty"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'directory'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4 text-indigo-300" />
              <span className="flex-1 text-left">Departments & Faculty</span>
              <span className="text-[10px] text-slate-400">11 Depts</span>
            </button>
          </div>
        </div>

        {/* Chat History Section */}
        <div>
          <div className="px-3 pb-2 flex items-center justify-between text-[11px] font-bold tracking-wider text-blue-300/60 uppercase">
            <div className="flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-blue-400/70" />
              <span>Chat History</span>
            </div>
            {sessions.length > 0 && onClearAllSessions && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Clear all chat history?')) {
                    onClearAllSessions();
                  }
                }}
                title="Clear all chat history"
                className="text-[10px] lowercase text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="space-y-1">
            {sessions.length === 0 ? (
              <div className="px-3 py-3 rounded-lg bg-slate-900/40 border border-slate-800/80 text-center">
                <p className="text-xs text-slate-400 font-medium">No past conversations</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Click + New Chat to start</p>
              </div>
            ) : (
              sessions.map((session) => {
                const isActive = currentTab === 'chat' && activeSessionId === session.id;
                const isEditing = editingSessionId === session.id;

                return (
                  <div
                    key={session.id}
                    onClick={() => {
                      if (!isEditing) {
                        onSelectTab('chat');
                        if (onSelectSession) onSelectSession(session.id);
                      }
                    }}
                    className={`group relative flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600/35 text-white font-medium border border-blue-500/40 shadow-sm'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {isEditing ? (
                      <div className="flex items-center gap-1.5 w-full" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveRename(e as any, session.id);
                            if (e.key === 'Escape') handleCancelRename(e as any);
                          }}
                          autoFocus
                          className="flex-1 bg-slate-900 border border-blue-500 rounded px-2 py-0.5 text-xs text-white outline-none"
                        />
                        <button
                          onClick={(e) => handleSaveRename(e, session.id)}
                          className="p-1 text-emerald-400 hover:text-emerald-300"
                          title="Save title"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={handleCancelRename}
                          className="p-1 text-slate-400 hover:text-white"
                          title="Cancel"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
                          <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                          <div className="truncate flex-1">
                            <span className="truncate block font-medium">{session.title || 'Conversation'}</span>
                            <span className="text-[10px] text-slate-400/80 block truncate">
                              {session.messages?.length || 0} messages • {formatRelativeTime(session.updatedAt || session.createdAt)}
                            </span>
                          </div>
                        </div>

                        {/* Action buttons on hover */}
                        <div className="hidden group-hover:flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => handleStartRename(e, session)}
                            title="Rename chat"
                            className="p-1 rounded text-slate-400 hover:text-blue-300 hover:bg-white/10 transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          {onDeleteSession && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteSession(session.id);
                              }}
                              title="Delete chat"
                              className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-white/10 transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Administration & AI Monitoring */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-bold tracking-wider text-blue-300/60 uppercase flex items-center justify-between">
            <span>Admin Console</span>
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400/80" />
          </div>
          <div className="space-y-1">
            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('overview');
              }}
              id="nav-admin-overview"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'overview'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-blue-400" />
              <span className="flex-1 text-left">Overview</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('documents');
              }}
              id="nav-admin-kb"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'documents'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span className="flex-1 text-left">Knowledge Base</span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">PDFs</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('crawler');
              }}
              id="nav-admin-crawler"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'crawler'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe className="w-4 h-4 text-amber-400" />
              <span className="flex-1 text-left">Website Crawler</span>
              {crawlerRunning && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('debugger');
              }}
              id="nav-admin-debugger"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'debugger'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="flex-1 text-left">RAG Debugger</span>
              <Sparkles className="w-3 h-3 text-cyan-300" />
            </button>

            <button
              onClick={() => {
                onSelectTab('admin');
                onSelectAdminSubTab('analytics');
              }}
              id="nav-admin-analytics"
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'admin' && adminSubTab === 'analytics'
                  ? 'bg-blue-600/30 text-blue-200 border border-blue-500/40'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-purple-400" />
              <span className="flex-1 text-left">Analytics</span>
            </button>
          </div>
        </div>

        {/* Institutional Links */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-bold tracking-wider text-blue-300/60 uppercase">
            Official Portals
          </div>
          <div className="space-y-1 text-xs">
            <a
              href="https://samvidha.iare.ac.in"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3 py-1.5 rounded text-slate-400 hover:text-blue-300 hover:bg-white/5 transition-colors"
            >
              <span>SAMVIDHA ERP</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.iare.ac.in"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3 py-1.5 rounded text-slate-400 hover:text-blue-300 hover:bg-white/5 transition-colors"
            >
              <span>IARE Official Web</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Profile & Status */}
      <div className="p-3 border-t border-[#1e344f] bg-[#081524]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-medium text-emerald-400">RAG Engine Online</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">v2.4 Autonomous</span>
        </div>
        <div className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="w-7 h-7 rounded-full bg-blue-900/60 border border-blue-400/30 flex items-center justify-center text-xs font-bold text-blue-200">
            IA
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">IARE Campus Portal</p>
            <p className="text-[10px] text-slate-400 truncate">Dundigal, Hyderabad</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
