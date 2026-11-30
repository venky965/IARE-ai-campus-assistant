import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatView } from './components/ChatView';
import { AdminOverview } from './components/admin/AdminOverview';
import { KnowledgeBaseView } from './components/admin/KnowledgeBaseView';
import { CrawlerMonitorView } from './components/admin/CrawlerMonitorView';
import { RetrievalDebuggerView } from './components/admin/RetrievalDebuggerView';
import { AnalyticsView } from './components/admin/AnalyticsView';
import { DirectoryView } from './components/DirectoryView';
import { 
  ChatMessage,
  ChatSession,
  DocumentItem, 
  KnowledgeChunk, 
  Department, 
  Faculty, 
  AdministrationStaff, 
  CrawlerStatus, 
  CrawlLog, 
  AnalyticsData, 
  RetrievalDebugResult 
} from './types';

export const App: React.FC = () => {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<'chat' | 'admin'>('chat');
  const [adminSubTab, setAdminSubTab] = useState<'overview' | 'documents' | 'crawler' | 'debugger' | 'analytics' | 'directory'>('overview');
  const [debuggerQuery, setDebuggerQuery] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  // Core Data State
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [chunks, setChunks] = useState<KnowledgeChunk[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [administration, setAdministration] = useState<AdministrationStaff[]>([]);
  
  const [crawlerStatus, setCrawlerStatus] = useState<CrawlerStatus>({
    status: 'Idle',
    currentUrl: 'https://www.iare.ac.in/?q=departments',
    progressPercent: 100,
    pagesDiscovered: 485,
    pagesProcessed: 485,
    chunksCreated: 5380,
    departmentsDiscovered: 11,
    facultyIndexed: 142,
    pdfsDiscovered: 86,
    estimatedRemainingMinutes: 0,
    lastCrawlTime: new Date().toISOString()
  });

  const [crawlLogs, setCrawlLogs] = useState<CrawlLog[]>([]);
  
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState<'30d' | '14d' | '7d'>('30d');

  const [analytics, setAnalytics] = useState<AnalyticsData>({
    days: 30,
    totalQueries30d: 0,
    totalQueriesInRange: 0,
    totalQueriesAllTime: 0,
    queriesTrendPercent: 0,
    hasPriorPeriodData: false,
    avgResponseTimeSec: 0,
    p95ResponseTimeSec: 0,
    resolutionRatePercent: 0,
    activeUsers: 0,
    activeSessions: 0,
    peakDailyQueries: 0,
    peakDailyDate: '',
    avgDailyQueries: 0,
    topicPopularity: [],
    userSatisfaction: { positive: 0, neutral: 0, negative: 0, positiveCount: 0, neutralCount: 0, negativeCount: 0, totalFeedback: 0 },
    responsePerformance: [],
    dailyTrends: [],
    dailyTrends30d: [],
    unansweredQuestions: [],
    activityLogs: []
  });

  const [stats, setStats] = useState({
    totalDocuments: 0,
    indexedPages: 0,
    totalChunks: 0,
    totalQuestions: 0,
    resolutionRate: 0,
    activeUsers: 0,
    totalDepartments: 0,
    totalFaculty: 0
  });

  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isGlobalLoading, setIsGlobalLoading] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchAllData();
    // Poll crawler status every 3 seconds
    const interval = setInterval(() => {
      fetchCrawlerStatus();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const timeframeToDays = (tf: '30d' | '14d' | '7d'): 7 | 14 | 30 =>
    tf === '7d' ? 7 : tf === '14d' ? 14 : 30;

  const fetchAnalyticsAndStats = async (tf: '30d' | '14d' | '7d' = analyticsTimeframe) => {
    try {
      const days = timeframeToDays(tf);
      const [statsRes, analRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch(`/api/admin/analytics?days=${days}`)
      ]);
      if (statsRes.ok) setStats(await statsRes.json());
      if (analRes.ok) setAnalytics(await analRes.json());
    } catch (err) {
      console.warn('Analytics/stats refresh failed:', err);
    }
  };

  const handleTimeframeChange = async (tf: '30d' | '14d' | '7d') => {
    setAnalyticsTimeframe(tf);
    await fetchAnalyticsAndStats(tf);
  };

  const fetchAllData = async () => {
    setIsGlobalLoading(true);
    try {
      // 1. Stats & Analytics
      await fetchAnalyticsAndStats(analyticsTimeframe);

      // 2. Documents
      const docsRes = await fetch('/api/admin/documents');
      if (docsRes.ok) {
        const dData = await docsRes.json();
        setDocuments(dData.documents || []);
      }

      // 3. Crawler Status & Logs
      await fetchCrawlerStatus();

      // 4. Directory
      const dirRes = await fetch('/api/directory');
      if (dirRes.ok) {
        const dirData = await dirRes.json();
        setDepartments(dirData.departments || []);
        setFaculty(dirData.faculty || []);
        setAdministration(dirData.administration || []);
      }

      // 6. Chat Sessions & History
      const sessRes = await fetch('/api/chat/sessions');
      if (sessRes.ok) {
        const sessData = await sessRes.json();
        const loadedSessions: ChatSession[] = sessData.sessions || [];
        setSessions(loadedSessions);

        if (loadedSessions.length > 0) {
          // If we already have an activeSessionId, keep it; otherwise select the first session
          const current = activeSessionId 
            ? loadedSessions.find(s => s.id === activeSessionId) || loadedSessions[0]
            : loadedSessions[0];
          
          setActiveSessionId(current.id);
          setMessages(current.messages || []);
        } else {
          // Create initial session if none exist
          const newSessRes = await fetch('/api/chat/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'New Chat' })
          });
          if (newSessRes.ok) {
            const newSessData = await newSessRes.json();
            setSessions([newSessData.session]);
            setActiveSessionId(newSessData.session.id);
            setMessages([]);
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch store data:', err);
    } finally {
      setIsGlobalLoading(false);
    }
  };

  const fetchCrawlerStatus = async () => {
    try {
      const res = await fetch('/api/admin/crawler/status');
      if (res.ok) {
        const data = await res.json();
        setCrawlerStatus(data.status);
        if (data.logs) setCrawlLogs(data.logs);
      }
    } catch (err) {
      console.warn('Crawler status check failed:', err);
    }
  };

  // Chat Session Actions
  const handleNewChat = async () => {
    try {
      const res = await fetch('/api/chat/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'New Chat' })
      });
      if (res.ok) {
        const data = await res.json();
        const newSession: ChatSession = data.session;
        setSessions(prev => [newSession, ...prev]);
        setActiveSessionId(newSession.id);
        setMessages([]);
        setCurrentTab('chat');
      }
    } catch (err) {
      console.error('Failed to create new chat session:', err);
    }
  };

  const handleSelectSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setActiveSessionId(session.id);
      setMessages(session.messages || []);
      setCurrentTab('chat');
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    try {
      await fetch(`/api/chat/sessions/${sessionId}`, { method: 'DELETE' });
      const updatedSessions = sessions.filter(s => s.id !== sessionId);
      setSessions(updatedSessions);

      if (activeSessionId === sessionId) {
        if (updatedSessions.length > 0) {
          setActiveSessionId(updatedSessions[0].id);
          setMessages(updatedSessions[0].messages || []);
        } else {
          // Create a brand new session
          handleNewChat();
        }
      }
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  };

  const handleRenameSession = async (sessionId: string, newTitle: string) => {
    try {
      const res = await fetch(`/api/chat/sessions/${sessionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle })
      });
      if (res.ok) {
        const data = await res.json();
        setSessions(prev =>
          prev.map(s => (s.id === sessionId ? { ...s, title: data.session.title } : s))
        );
      }
    } catch (err) {
      console.error('Failed to rename session:', err);
    }
  };

  const handleClearAllSessions = async () => {
    try {
      await fetch('/api/chat/sessions', { method: 'DELETE' });
      // Create a fresh default session
      handleNewChat();
    } catch (err) {
      console.error('Failed to clear all sessions:', err);
    }
  };

  // Chat Actions
  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // If no active session, create one first
    let currentSessId = activeSessionId;
    if (!currentSessId) {
      try {
        const sessRes = await fetch('/api/chat/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: 'New Chat' })
        });
        if (sessRes.ok) {
          const sessData = await sessRes.json();
          currentSessId = sessData.session.id;
          setActiveSessionId(currentSessId);
          setSessions(prev => [sessData.session, ...prev]);
        }
      } catch (err) {
        console.error('Failed to create session on message:', err);
      }
    }

    // Optimistically add user message
    const tempUserMsg: ChatMessage = {
      id: `temp-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          sessionId: currentSessId,
          history: messages.slice(-6).map((m) => ({ sender: m.sender, text: m.text }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        const finalMessages = [
          ...messages.filter((m) => m.id !== tempUserMsg.id),
          data.userMessage,
          data.assistantMessage
        ];
        setMessages(finalMessages);

        // Update sessions in sidebar
        if (data.session) {
          setSessions(prev => {
            const exists = prev.some(s => s.id === data.session.id);
            if (exists) {
              return prev.map(s => s.id === data.session.id ? data.session : s);
            }
            return [data.session, ...prev];
          });
        }

        // Refresh stats and analytics
        await fetchAnalyticsAndStats(analyticsTimeframe);
      } else {
        await fetchAnalyticsAndStats(analyticsTimeframe);
        throw new Error('Failed to generate answer');
      }
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: 'assistant',
        text: `I encountered a momentary issue consulting the IARE knowledge base: ${err.message}. Please retry your question.`,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMsg]);
      await fetchAnalyticsAndStats(analyticsTimeframe);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleFeedback = async (messageId: string, feedback: 'positive' | 'negative') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, feedback } : m))
    );
    try {
      await fetch('/api/chat/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, feedback, sessionId: activeSessionId })
      });
      // Refresh analytics and stats
      await fetchAnalyticsAndStats(analyticsTimeframe);
    } catch (err) {
      console.warn('Feedback sync failed:', err);
    }
  };

  const handleClearChat = async () => {
    setMessages([]);
    try {
      if (activeSessionId) {
        await fetch(`/api/chat/history?sessionId=${activeSessionId}`, { method: 'DELETE' });
        setSessions(prev =>
          prev.map(s => (s.id === activeSessionId ? { ...s, messages: [] } : s))
        );
      } else {
        await fetch('/api/chat/history', { method: 'DELETE' });
      }
    } catch (err) {
      console.warn('Clear history failed:', err);
    }
  };

  const handleInspectInDebugger = (query: string) => {
    setDebuggerQuery(query);
    setCurrentTab('admin');
    setAdminSubTab('debugger');
  };

  const handleAskAboutDepartment = (query: string) => {
    setCurrentTab('chat');
    handleSendMessage(query);
  };

  // Admin Document Actions
  const handleUploadDocument = async (formData: FormData): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/documents/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Upload failed:', err);
      return false;
    }
  };

  const handleDeleteDocument = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/admin/documents/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setDocuments((prev) => prev.filter((d) => d.id !== id));
        await fetchAllData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Delete document failed:', err);
      return false;
    }
  };

  const handleReindexDocument = async (id: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/admin/documents/${id}/reindex`, { method: 'POST' });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Reindex failed:', err);
      return false;
    }
  };

  // Crawler Actions
  const handleStartCrawl = async () => {
    try {
      const res = await fetch('/api/admin/crawler/start', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setCrawlerStatus(data.status);
      }
    } catch (err) {
      console.error('Start crawl failed:', err);
    }
  };

  const handlePauseCrawl = async () => {
    try {
      const res = await fetch('/api/admin/crawler/pause', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setCrawlerStatus(data.status);
      }
    } catch (err) {
      console.error('Pause crawl failed:', err);
    }
  };

  const handleReindexAll = async () => {
    try {
      const res = await fetch('/api/admin/crawler/reindex', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setCrawlerStatus(data.status);
      }
    } catch (err) {
      console.error('Reindex all failed:', err);
    }
  };

  // Debugger Actions
  const handleDebugQuery = async (query: string): Promise<RetrievalDebugResult | null> => {
    try {
      const res = await fetch('/api/admin/rag/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      if (res.ok) {
        return await res.json();
      }
      return null;
    } catch (err) {
      console.error('Debug query failed:', err);
      return null;
    }
  };

  // Analytics FAQ additions
  const handleAddFaqToKb = async (query: string, answer: string, category: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/admin/unanswered/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, answer, category })
      });
      if (res.ok) {
        await fetchAllData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Add FAQ failed:', err);
      return false;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f8f9ff] text-slate-800 font-sans overflow-hidden">
      {/* Navigation Sidebar */}
      <Sidebar
        currentTab={currentTab}
        adminSubTab={adminSubTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          if (tab === 'admin') {
            fetchAnalyticsAndStats(analyticsTimeframe);
          }
        }}
        onSelectAdminSubTab={(sub) => {
          setCurrentTab('admin');
          setAdminSubTab(sub);
          if (sub === 'analytics' || sub === 'overview') {
            fetchAnalyticsAndStats(analyticsTimeframe);
          }
        }}
        onNewChat={handleNewChat}
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onDeleteSession={handleDeleteSession}
        onRenameSession={handleRenameSession}
        onClearAllSessions={handleClearAllSessions}
        crawlerRunning={crawlerStatus.status === 'Active'}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header
          currentTab={currentTab}
          adminSubTab={adminSubTab}
          onRefresh={fetchAllData}
          isLoading={isGlobalLoading}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* View Router */}
        <main className="flex-1 overflow-hidden flex flex-col">
          {currentTab === 'chat' ? (
            <ChatView
              messages={messages}
              isLoading={isChatLoading}
              onSendMessage={handleSendMessage}
              onFeedback={handleFeedback}
              onInspectInDebugger={handleInspectInDebugger}
              onClearChat={handleClearChat}
              activeSessionTitle={sessions.find(s => s.id === activeSessionId)?.title}
              onNewChat={handleNewChat}
            />
          ) : (
            <div className="flex-1 overflow-y-auto">
              {adminSubTab === 'overview' && (
                <AdminOverview
                  stats={stats}
                  analytics={analytics}
                  onNavigate={setAdminSubTab}
                  onStartCrawl={handleStartCrawl}
                  crawlerStatus={crawlerStatus}
                />
              )}

              {adminSubTab === 'documents' && (
                <KnowledgeBaseView
                  documents={documents}
                  chunks={chunks}
                  onUploadDocument={handleUploadDocument}
                  onDeleteDocument={handleDeleteDocument}
                  onReindexDocument={handleReindexDocument}
                  isLoading={isGlobalLoading}
                />
              )}

              {adminSubTab === 'crawler' && (
                <CrawlerMonitorView
                  status={crawlerStatus}
                  logs={crawlLogs}
                  onStartCrawl={handleStartCrawl}
                  onPauseCrawl={handlePauseCrawl}
                  onReindexAll={handleReindexAll}
                  isLoading={isGlobalLoading}
                />
              )}

              {adminSubTab === 'debugger' && (
                <RetrievalDebuggerView
                  initialQuery={debuggerQuery}
                  onDebugQuery={handleDebugQuery}
                  isLoading={isGlobalLoading}
                />
              )}

              {adminSubTab === 'analytics' && (
                <AnalyticsView
                  analytics={analytics}
                  timeframe={analyticsTimeframe}
                  onTimeframeChange={handleTimeframeChange}
                  onAddFaqToKb={handleAddFaqToKb}
                />
              )}

              {adminSubTab === 'directory' && (
                <DirectoryView
                  departments={departments}
                  faculty={faculty}
                  administration={administration}
                  onAskAboutDepartment={handleAskAboutDepartment}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
