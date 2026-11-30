import fs from 'fs';
import path from 'path';
import {
  Department,
  Faculty,
  AdministrationStaff,
  DocumentItem,
  KnowledgeChunk,
  CrawlLog,
  CrawlerStatus,
  AnalyticsData,
  DailyEngagementTrend,
  ChatMessage,
  ChatSession
} from '../../src/types';
import {
  INITIAL_DEPARTMENTS,
  INITIAL_FACULTY,
  INITIAL_ADMINISTRATION,
  INITIAL_DOCUMENTS,
  INITIAL_KNOWLEDGE_CHUNKS,
  IARE_INSTITUTION_INFO
} from '../data/iareKnowledgeSeed';

export interface UserFeedbackEntry {
  messageId: string;
  sessionId?: string;
  feedback: 'positive' | 'negative';
  timestamp: string;
}

export interface QueryLogEntry {
  id: string;
  query: string;
  timestamp: string;
  latencyMs: number;
  chunksCount: number;
  sessionId?: string;
  messageId?: string;
  success: boolean;
  answered: boolean;
  department?: string;
  topic?: string;
  intent?: string;
  error?: string;
  resolvedByKb?: boolean;
}

interface StoreData {
  departments: Department[];
  faculty: Faculty[];
  administration: AdministrationStaff[];
  documents: DocumentItem[];
  chunks: KnowledgeChunk[];
  messages: ChatMessage[];
  sessions: ChatSession[];
  crawlLogs: CrawlLog[];
  crawlerStatus: CrawlerStatus;
  userFeedbacks: UserFeedbackEntry[];
  queryLogs: QueryLogEntry[];
}

export class KnowledgeStore {
  private data: StoreData;
  private storagePath: string;
  private idCounter = 100;

  constructor() {
    this.storagePath = path.join(process.cwd(), 'data_store.json');
    this.data = this.loadData();
  }

  private loadData(): StoreData {
    try {
      if (fs.existsSync(this.storagePath)) {
        const fileContent = fs.readFileSync(this.storagePath, 'utf-8');
        const parsed = JSON.parse(fileContent);
        // Sync faculty, departments, and administration seeds
        parsed.faculty = INITIAL_FACULTY;
        parsed.departments = INITIAL_DEPARTMENTS;
        parsed.administration = INITIAL_ADMINISTRATION;
        
        // Preserve dynamically crawled documents alongside initial seed documents
        const initialDocIds = new Set(INITIAL_DOCUMENTS.map(d => d.id));
        const dynamicDocs = Array.isArray(parsed.documents)
          ? parsed.documents.filter((d: DocumentItem) => !initialDocIds.has(d.id))
          : [];
        parsed.documents = [...INITIAL_DOCUMENTS, ...dynamicDocs];

        // Preserve dynamic chunks alongside initial seed chunks
        const initialChunkIds = new Set(INITIAL_KNOWLEDGE_CHUNKS.map(c => c.id));
        const dynamicChunks = Array.isArray(parsed.chunks)
          ? parsed.chunks.filter((c: KnowledgeChunk) => !initialChunkIds.has(c.id))
          : [];
        parsed.chunks = [...INITIAL_KNOWLEDGE_CHUNKS, ...dynamicChunks];

        if (!parsed.sessions || !Array.isArray(parsed.sessions)) {
          parsed.sessions = [];
        }
        if (!Array.isArray(parsed.userFeedbacks)) {
          parsed.userFeedbacks = [];
        }
        const seedDemoQueryIds = new Set(['q-1', 'q-2', 'q-3', 'q-4']);
        parsed.queryLogs = Array.isArray(parsed.queryLogs)
          ? parsed.queryLogs
              .filter((q: any) => q && q.query && !seedDemoQueryIds.has(q.id))
              .map((q: any) => ({
                ...q,
                latencyMs: typeof q.latencyMs === 'number' && Number.isFinite(q.latencyMs) ? q.latencyMs : 0,
                chunksCount: typeof q.chunksCount === 'number' && Number.isFinite(q.chunksCount) ? q.chunksCount : 0,
                success: q.success !== undefined ? Boolean(q.success) : true,
                answered: q.answered !== undefined ? Boolean(q.answered) : true
              }))
          : [];
        return parsed;
      }
    } catch (err) {
      console.warn('Failed to load storage file, initializing with seeds:', err);
    }

    return {
      departments: [...INITIAL_DEPARTMENTS],
      faculty: [...INITIAL_FACULTY],
      administration: [...INITIAL_ADMINISTRATION],
      documents: [...INITIAL_DOCUMENTS],
      chunks: [...INITIAL_KNOWLEDGE_CHUNKS],
      messages: [],
      sessions: [
        {
          id: 'session-default',
          title: 'IARE Campus Q&A',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          messages: []
        }
      ],
      crawlLogs: [
        {
          id: 'log-1',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          type: 'INFO',
          message: 'Initialized Crawler monitoring service for https://www.iare.ac.in'
        },
        {
          id: 'log-2',
          timestamp: new Date(Date.now() - 3500000).toISOString(),
          type: 'SUCCESS',
          message: 'Indexed 11 academic departments and 45 faculty profiles'
        },
        {
          id: 'log-3',
          timestamp: new Date(Date.now() - 3000000).toISOString(),
          type: 'FETCH',
          message: 'Discovered academic regulations R20, R22 and Examination manual PDFs',
          url: 'https://www.iare.ac.in/sites/default/files/academic_regulations_R20.pdf'
        }
      ],
      crawlerStatus: {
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
        lastCrawlTime: new Date(Date.now() - 1800000).toISOString()
      },
      userFeedbacks: [],
      queryLogs: []
    };
  }

  public saveData(): void {
    try {
      fs.writeFileSync(this.storagePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save data to storage file:', err);
    }
  }

  // Getters
  public getDepartments(): Department[] {
    return this.data.departments;
  }

  public getFaculty(): Faculty[] {
    return this.data.faculty;
  }

  public getAdministration(): AdministrationStaff[] {
    return this.data.administration;
  }

  public getDocuments(): DocumentItem[] {
    return this.data.documents;
  }

  public hasDocumentWithUrl(url: string): boolean {
    if (!url) return false;
    const clean = url.trim().toLowerCase();
    return this.data.documents.some(d => d.sourceUrl && d.sourceUrl.trim().toLowerCase() === clean);
  }

  public hasDocumentWithTitle(title: string): boolean {
    if (!title) return false;
    const clean = title.trim().toLowerCase();
    return this.data.documents.some(d => d.title && d.title.trim().toLowerCase() === clean);
  }

  public getChunks(): KnowledgeChunk[] {
    return this.data.chunks;
  }

  public getCrawlLogs(): CrawlLog[] {
    return this.data.crawlLogs;
  }

  public getCrawlerStatus(): CrawlerStatus {
    const actualChunks = this.data.chunks.length;
    const actualDepts = this.data.departments.length;
    const actualFaculty = this.data.faculty.length;
    const actualPdfs = this.data.documents.filter(d => d.type === 'PDF').length;

    return {
      ...this.data.crawlerStatus,
      chunksCreated: Math.max(actualChunks, this.data.crawlerStatus.chunksCreated || actualChunks),
      departmentsDiscovered: actualDepts,
      facultyIndexed: actualFaculty,
      pdfsDiscovered: Math.max(actualPdfs, this.data.crawlerStatus.pdfsDiscovered || actualPdfs)
    };
  }

  public getMessages(): ChatMessage[] {
    return this.data.messages;
  }

  public getSessions(): ChatSession[] {
    if (!this.data.sessions) {
      this.data.sessions = [];
    }
    return this.data.sessions.map(s => ({
      ...s,
      messageCount: s.messages ? s.messages.length : 0,
      lastMessagePreview: s.messages && s.messages.length > 0 ? s.messages[s.messages.length - 1].text.slice(0, 70) : undefined
    }));
  }

  public getSession(id: string): ChatSession | undefined {
    return (this.data.sessions || []).find(s => s.id === id);
  }

  public createSession(title?: string): ChatSession {
    if (!this.data.sessions) this.data.sessions = [];
    const newSession: ChatSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: title || 'New Chat',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    };
    this.data.sessions.unshift(newSession);
    this.saveData();
    return newSession;
  }

  public updateSession(id: string, updates: Partial<ChatSession>): ChatSession | null {
    const session = (this.data.sessions || []).find(s => s.id === id);
    if (!session) return null;
    if (updates.title !== undefined) session.title = updates.title.trim();
    if (updates.messages !== undefined) session.messages = updates.messages;
    session.updatedAt = new Date().toISOString();
    this.saveData();
    return session;
  }

  public deleteSession(id: string): boolean {
    if (!this.data.sessions) return false;
    const initialLen = this.data.sessions.length;
    this.data.sessions = this.data.sessions.filter(s => s.id !== id);
    this.saveData();
    return this.data.sessions.length < initialLen;
  }

  public clearAllSessions(): void {
    this.data.sessions = [];
    this.data.messages = [];
    this.saveData();
  }

  // Updates
  public addCrawlLog(log: Omit<CrawlLog, 'id'>): void {
    const newLog: CrawlLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      ...log
    };
    this.data.crawlLogs.unshift(newLog);
    if (this.data.crawlLogs.length > 200) {
      this.data.crawlLogs = this.data.crawlLogs.slice(0, 200);
    }
    this.saveData();
  }

  public updateCrawlerStatus(status: Partial<CrawlerStatus>): void {
    this.data.crawlerStatus = {
      ...this.data.crawlerStatus,
      ...status
    };
    this.saveData();
  }

  public addDocument(doc: Omit<DocumentItem, 'id' | 'createdAt' | 'updatedAt'>, chunks: (string | { text: string; pageNumber?: number })[]): DocumentItem {
    const docId = `doc-${Date.now()}`;
    const newDoc: DocumentItem = {
      id: docId,
      ...doc,
      chunksCount: chunks.length,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    this.data.documents.unshift(newDoc);

    // Add chunks
    chunks.forEach((chunkItem, idx) => {
      const chunkText = typeof chunkItem === 'string' ? chunkItem : chunkItem.text;
      const pageNum = typeof chunkItem === 'string' ? idx + 1 : (chunkItem.pageNumber || idx + 1);
      this.data.chunks.push({
        id: `chunk-${docId}-${idx + 1}`,
        documentId: docId,
        documentTitle: newDoc.title,
        sourceUrl: newDoc.sourceUrl,
        category: newDoc.category,
        department: newDoc.department,
        pageNumber: pageNum,
        text: chunkText
      });
    });

    this.saveData();
    return newDoc;
  }

  public deleteDocument(docId: string): boolean {
    const initialLen = this.data.documents.length;
    this.data.documents = this.data.documents.filter(d => d.id !== docId);
    this.data.chunks = this.data.chunks.filter(c => c.documentId !== docId);
    this.saveData();
    return this.data.documents.length < initialLen;
  }

  public reindexDocument(docId: string): DocumentItem | null {
    const doc = this.data.documents.find(d => d.id === docId);
    if (!doc) return null;
    doc.status = 'Indexed';
    doc.updatedAt = new Date().toISOString().split('T')[0];
    this.saveData();
    return doc;
  }

  public addChatMessage(message: ChatMessage, sessionId?: string): string | undefined {
    this.data.messages.push(message);
    if (this.data.messages.length > 100) {
      this.data.messages = this.data.messages.slice(-100);
    }

    // Add to specific session if provided
    if (!this.data.sessions) this.data.sessions = [];
    
    let targetSession: ChatSession | undefined;
    if (sessionId) {
      targetSession = this.data.sessions.find(s => s.id === sessionId);
    }

    // If no target session found or not specified, use the latest session or create one
    if (!targetSession) {
      if (this.data.sessions.length > 0) {
        targetSession = this.data.sessions[0];
      } else {
        targetSession = this.createSession('New Chat');
      }
    }

    if (targetSession) {
      if (!targetSession.messages) targetSession.messages = [];
      targetSession.messages.push(message);
      targetSession.updatedAt = new Date().toISOString();

      // Auto-title session if it's the first user message and title is generic
      if (message.sender === 'user' && (targetSession.title === 'New Chat' || targetSession.title === 'IARE Campus Q&A')) {
        let cleanTitle = message.text.replace(/^(who is|what is|tell me about|can you explain|how to|where is)\s+/i, '').trim();
        cleanTitle = cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1);
        if (cleanTitle.length > 38) {
          cleanTitle = cleanTitle.slice(0, 35) + '...';
        }
        if (cleanTitle.length > 3) {
          targetSession.title = cleanTitle;
        }
      }
    }

    this.saveData();
    return targetSession?.id;
  }

  public clearChatHistory(sessionId?: string): void {
    if (sessionId) {
      const session = (this.data.sessions || []).find(s => s.id === sessionId);
      if (session) {
        session.messages = [];
        session.updatedAt = new Date().toISOString();
      }
    } else {
      this.data.messages = [];
    }
    this.saveData();
  }

  public recordFeedback(messageId: string, feedback: 'positive' | 'negative', sessionId?: string): void {
    const msg = this.data.messages.find(m => m.id === messageId);
    if (msg) {
      msg.feedback = feedback;
    }

    let resolvedSessionId = sessionId;
    for (const session of this.data.sessions || []) {
      const sMsg = (session.messages || []).find(m => m.id === messageId);
      if (sMsg) {
        sMsg.feedback = feedback;
        if (!resolvedSessionId) {
          resolvedSessionId = session.id;
        }
      }
    }

    const nowIso = new Date().toISOString();
    const existingIdx = this.data.userFeedbacks.findIndex(f => f.messageId === messageId);
    if (existingIdx >= 0) {
      this.data.userFeedbacks[existingIdx] = {
        messageId,
        sessionId: resolvedSessionId || this.data.userFeedbacks[existingIdx].sessionId,
        feedback,
        timestamp: nowIso
      };
    } else {
      this.data.userFeedbacks.push({
        messageId,
        sessionId: resolvedSessionId,
        feedback,
        timestamp: nowIso
      });
    }
    this.saveData();
  }

  public classifyAnalyticsTopic(
    query: string,
    department?: string,
    classification?: string
  ): { topic: string; shortName: string } {
    const q = (query || '').toLowerCase();

    if (/\b(form|download|pdf|template|latex|proforma|bonafide|undertaking|application form|noc)\b/i.test(q)) {
      return { topic: 'Official Forms & Downloads', shortName: 'Forms' };
    }
    if (/\b(placement|package|salary|lpa|ctc|recruit|company|companies|pat|internship|job)\b/i.test(q)) {
      return { topic: 'Placements & Career Guidance (PAT)', shortName: 'Placements' };
    }
    if (/\b(attendance|condonation|detained|detention|r20|r22|regulation|exam|ciat|see|credit|cgpa|sgpa|syllabus|backlog|supplementary|hall ticket|grading)\b/i.test(q)) {
      return { topic: 'Academic Regulations & Exams', shortName: 'Regulations' };
    }
    if (/\b(admission|eamcet|ecet|fee|tuition|scholarship|intake|seat|cutoff|eligibility)\b/i.test(q)) {
      return { topic: 'Admissions & Fee Structure', shortName: 'Admissions' };
    }
    if (/\b(hostel|bus|transport|library|timings|canteen|cafeteria|mess|sports|wifi|samvidha)\b/i.test(q)) {
      return { topic: 'Campus Facilities & Portals', shortName: 'Facilities' };
    }
    if (
      department ||
      /\b(hod|head of department|principal|dean|coe|controller|faculty|professor|deputy|staff|cabin|email|contact|department|cse|ece|eee|aero|civil|mech|mba|h&s)\b/i.test(q)
    ) {
      return { topic: 'Departments & Faculty Directory', shortName: 'Directory' };
    }
    if (classification === 'identity_and_purpose' || /^(hi|hello|hey|hlo|thanks|thank you|bye|good morning|good afternoon|good evening|who are you|what can you do)/i.test(q.trim())) {
      return { topic: 'Assistant & Portal Guidance', shortName: 'Assistant' };
    }
    if (classification === 'general_knowledge') {
      return { topic: 'General Academic Concepts', shortName: 'Concepts' };
    }
    return { topic: 'General Campus Inquiries', shortName: 'General' };
  }

  public recordQuery(entry: {
    query: string;
    latencyMs: number;
    chunksCount: number;
    sessionId?: string;
    messageId?: string;
    success: boolean;
    answered: boolean;
    department?: string;
    topic?: string;
    intent?: string;
    error?: string;
  }): QueryLogEntry {
    const resolvedTopic = entry.topic || this.classifyAnalyticsTopic(entry.query, entry.department).topic;
    const logEntry: QueryLogEntry = {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      query: entry.query,
      timestamp: new Date().toISOString(),
      latencyMs: Math.max(0, Math.round(entry.latencyMs)),
      chunksCount: Math.max(0, entry.chunksCount),
      sessionId: entry.sessionId,
      messageId: entry.messageId,
      success: entry.success,
      answered: entry.answered,
      department: entry.department,
      topic: resolvedTopic,
      intent: entry.intent,
      error: entry.error
    };

    this.data.queryLogs.unshift(logEntry);
    if (this.data.queryLogs.length > 5000) {
      this.data.queryLogs = this.data.queryLogs.slice(0, 5000);
    }
    this.saveData();
    return logEntry;
  }

  public markUnansweredResolved(query: string): void {
    const normalized = query.trim().toLowerCase();
    let changed = false;
    for (const log of this.data.queryLogs) {
      if (log.query.trim().toLowerCase() === normalized && (!log.success || !log.answered) && !log.resolvedByKb) {
        log.resolvedByKb = true;
        changed = true;
      }
    }
    if (changed) {
      this.saveData();
    }
  }

  private buildDailyTimeline(logs: QueryLogEntry[], daysCount: number, now: Date): DailyEngagementTrend[] {
    const dayBuckets = new Map<string, {
      date: string;
      fullDate: string;
      queries: number;
      sessions: Set<string>;
      totalLatency: number;
      successCount: number;
      failureCount: number;
    }>();

    const orderedKeys: string[] = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const fullDate = d.toISOString().split('T')[0];
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
      orderedKeys.push(fullDate);
      dayBuckets.set(fullDate, {
        date: dateStr,
        fullDate,
        queries: 0,
        sessions: new Set<string>(),
        totalLatency: 0,
        successCount: 0,
        failureCount: 0
      });
    }

    for (const log of logs) {
      const parsedDate = new Date(log.timestamp);
      if (Number.isNaN(parsedDate.getTime())) continue;
      const fullDate = parsedDate.toISOString().split('T')[0];
      const bucket = dayBuckets.get(fullDate);
      if (!bucket) continue;

      bucket.queries += 1;
      bucket.totalLatency += Math.max(0, log.latencyMs || 0);
      if (log.success && log.answered) {
        bucket.successCount += 1;
      } else {
        bucket.failureCount += 1;
      }
      if (log.sessionId && log.sessionId.trim()) {
        bucket.sessions.add(log.sessionId.trim());
      } else {
        bucket.sessions.add('legacy-default');
      }
    }

    return orderedKeys.map(key => {
      const b = dayBuckets.get(key)!;
      const activeSessCount = b.sessions.size;
      return {
        date: b.date,
        fullDate: b.fullDate,
        queries: b.queries,
        activeUsers: activeSessCount,
        activeSessions: activeSessCount,
        avgLatencyMs: b.queries > 0 ? Math.round(b.totalLatency / b.queries) : 0,
        successCount: b.successCount,
        failureCount: b.failureCount
      };
    });
  }

  public getAnalytics(daysParam: number = 30): AnalyticsData {
    const days: 7 | 14 | 30 = daysParam === 7 ? 7 : daysParam === 14 ? 14 : 30;
    const now = new Date();
    const cleanLogs = this.data.queryLogs || [];

    const dayKeyForOffset = (offsetDays: number) =>
      new Date(now.getTime() - offsetDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const todayKey = dayKeyForOffset(0);
    const startKeyForDays = (dCount: number) => dayKeyForOffset(dCount - 1);
    const prevStartKeyForDays = (dCount: number) => dayKeyForOffset(dCount * 2 - 1);

    const filterByDateKeys = <T extends { timestamp: string }>(items: T[], startKey: string, endKeyInclusive: string): T[] => {
      return items.filter(item => {
        const dt = new Date(item.timestamp);
        if (Number.isNaN(dt.getTime())) return false;
        const key = dt.toISOString().split('T')[0];
        return key >= startKey && key <= endKeyInclusive;
      });
    };

    const windowStartKey = startKeyForDays(days);
    const prevWindowStartKey = prevStartKeyForDays(days);
    const prevWindowEndKey = dayKeyForOffset(days);

    const logs7d = filterByDateKeys(cleanLogs, startKeyForDays(7), todayKey);
    const logs14d = filterByDateKeys(cleanLogs, startKeyForDays(14), todayKey);
    const logs30d = filterByDateKeys(cleanLogs, startKeyForDays(30), todayKey);

    const logsInWindow = days === 7 ? logs7d : days === 14 ? logs14d : logs30d;
    const logsInPrevWindow = filterByDateKeys(cleanLogs, prevWindowStartKey, prevWindowEndKey);

    const hasPriorPeriodData = logsInPrevWindow.length > 0;
    const queriesTrendPercent = hasPriorPeriodData
      ? Number((((logsInWindow.length - logsInPrevWindow.length) / logsInPrevWindow.length) * 100).toFixed(1))
      : 0;

    // Real latency metrics in window
    const latencies = logsInWindow
      .map(l => (typeof l.latencyMs === 'number' && Number.isFinite(l.latencyMs) ? Math.max(0, l.latencyMs) : 0))
      .sort((a, b) => a - b);

    const avgLatencyMs = latencies.length > 0
      ? Math.round(latencies.reduce((sum, val) => sum + val, 0) / latencies.length)
      : 0;
    const p95Idx = latencies.length > 0 ? Math.min(latencies.length - 1, Math.floor(0.95 * (latencies.length - 1))) : 0;
    const p95LatencyMs = latencies.length > 0 ? latencies[p95Idx] : 0;

    const avgResponseTimeSec = Number((avgLatencyMs / 1000).toFixed(2));
    const p95ResponseTimeSec = Number((p95LatencyMs / 1000).toFixed(2));

    // Real success & resolution metrics
    const successfulQueries = logsInWindow.filter(l => l.success !== false).length;
    const failedQueries = logsInWindow.length - successfulQueries;
    const answeredQueries = logsInWindow.filter(l => l.success !== false && l.answered !== false).length;

    const resolutionRatePercent = logsInWindow.length > 0
      ? Number(((answeredQueries / logsInWindow.length) * 100).toFixed(1))
      : 0;
    const successRatePercent = logsInWindow.length > 0
      ? Number(((successfulQueries / logsInWindow.length) * 100).toFixed(1))
      : 0;

    // Real active sessions in window
    const activeSessionIds = new Set<string>();
    for (const log of logsInWindow) {
      if (log.sessionId && log.sessionId.trim()) {
        activeSessionIds.add(log.sessionId.trim());
      } else {
        activeSessionIds.add('legacy-default');
      }
    }
    for (const sess of this.data.sessions || []) {
      if (sess.messages && sess.messages.length > 0 && sess.updatedAt) {
        const dt = new Date(sess.updatedAt);
        if (!Number.isNaN(dt.getTime())) {
          const key = dt.toISOString().split('T')[0];
          if (key >= windowStartKey && key <= todayKey) {
            activeSessionIds.add(sess.id);
          }
        }
      }
    }
    const activeSessions = activeSessionIds.size;

    // Real daily trends (7d, 14d, 30d)
    const dailyTrends30d = this.buildDailyTimeline(logs30d, 30, now);
    const dailyTrends = days === 30 ? dailyTrends30d : dailyTrends30d.slice(-days);

    let peakDailyQueries = 0;
    let peakDailyDate = '';
    for (const dayItem of dailyTrends) {
      if (dayItem.queries > peakDailyQueries) {
        peakDailyQueries = dayItem.queries;
        peakDailyDate = dayItem.date;
      }
    }
    const avgDailyQueries = dailyTrends.length > 0
      ? Number((logsInWindow.length / dailyTrends.length).toFixed(1))
      : 0;

    // Real user satisfaction breakdown (only from submitted feedback in window, deduplicated by messageId)
    const feedbacksInWindow = filterByDateKeys(this.data.userFeedbacks || [], windowStartKey, todayKey);
    const latestFeedbackByMsg = new Map<string, UserFeedbackEntry>();
    for (const fb of feedbacksInWindow) {
      latestFeedbackByMsg.set(fb.messageId, fb);
    }
    const uniqueFeedbacks = Array.from(latestFeedbackByMsg.values());
    const positiveCount = uniqueFeedbacks.filter(f => f.feedback === 'positive').length;
    const negativeCount = uniqueFeedbacks.filter(f => f.feedback === 'negative').length;
    const totalFeedback = positiveCount + negativeCount;

    const posPercent = totalFeedback > 0 ? Math.round((positiveCount / totalFeedback) * 100) : 0;
    const negPercent = totalFeedback > 0 ? Math.round((negativeCount / totalFeedback) * 100) : 0;
    const neutralPercent = totalFeedback > 0 ? Math.max(0, 100 - (posPercent + negPercent)) : 0;

    // Real topic distribution in window
    const topicMap = new Map<string, { topic: string; shortName: string; count: number }>();
    for (const log of logsInWindow) {
      const classified = this.classifyAnalyticsTopic(log.query, log.department);
      const topicName = log.topic || classified.topic;
      const shortName = topicName === classified.topic
        ? classified.shortName
        : topicName.split(/[\s&]+/).slice(0, 2).join(' ');
      const existing = topicMap.get(topicName);
      if (existing) {
        existing.count += 1;
      } else {
        topicMap.set(topicName, { topic: topicName, shortName, count: 1 });
      }
    }
    const topicPopularity = Array.from(topicMap.values())
      .sort((a, b) => b.count - a.count)
      .map(t => ({
        topic: t.topic,
        shortName: t.shortName,
        count: t.count,
        volume: (t.count >= 5 ? 'high' : 'medium') as 'high' | 'medium'
      }));

    // Real response latency history
    const responsePerformance = logsInWindow
      .slice(0, 20)
      .reverse()
      .map(log => ({
        timestamp: new Date(log.timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'UTC'
        }),
        latencyMs: log.latencyMs,
        query: log.query,
        success: log.success && log.answered
      }));

    // Real unanswered / failed questions backlog
    const existingFaqTitles = new Set(
      (this.data.documents || [])
        .filter(d => d.title && d.title.startsWith('FAQ: '))
        .map(d => d.title.slice(5).trim().toLowerCase())
    );
    const unresolvedMap = new Map<string, { id: string; query: string; latestTs: number; count: number }>();
    for (const log of cleanLogs) {
      if ((log.success === false || log.answered === false) && !log.resolvedByKb) {
        const key = log.query.trim().toLowerCase();
        if (!key || existingFaqTitles.has(key)) continue;
        const ts = new Date(log.timestamp).getTime() || 0;
        const prev = unresolvedMap.get(key);
        if (prev) {
          prev.count += 1;
          if (ts > prev.latestTs) {
            prev.latestTs = ts;
            prev.query = log.query.trim();
          }
        } else {
          unresolvedMap.set(key, {
            id: log.id,
            query: log.query.trim(),
            latestTs: ts,
            count: 1
          });
        }
      }
    }
    const unansweredQuestions = Array.from(unresolvedMap.values())
      .sort((a, b) => b.latestTs - a.latestTs)
      .slice(0, 15)
      .map(u => ({
        id: u.id,
        query: u.query,
        timeAgo: this.formatTimeAgo(new Date(u.latestTs || Date.now())),
        count: u.count
      }));

    return {
      days,
      totalQueries30d: logs30d.length,
      totalQueriesInRange: logsInWindow.length,
      totalQueriesAllTime: cleanLogs.length,
      totalQueries7d: logs7d.length,
      totalQueries14d: logs14d.length,
      queriesTrendPercent,
      hasPriorPeriodData,
      avgResponseTimeSec,
      avgLatencyMs,
      p95ResponseTimeSec,
      p95LatencyMs,
      resolutionRatePercent,
      successRatePercent,
      successfulQueries,
      failedQueries,
      activeUsers: activeSessions,
      activeSessions,
      peakDailyQueries,
      peakDailyDate,
      avgDailyQueries,
      topicPopularity,
      userSatisfaction: {
        positive: posPercent,
        neutral: neutralPercent,
        negative: negPercent,
        positiveCount,
        neutralCount: 0,
        negativeCount,
        totalFeedback
      },
      responsePerformance,
      dailyTrends,
      dailyTrends30d,
      unansweredQuestions,
      activityLogs: logsInWindow.slice(0, 10).map(q => ({
        id: q.id,
        query: q.query,
        timeAgo: this.formatTimeAgo(new Date(q.timestamp)),
        department: q.department || q.topic || 'General',
        latencyMs: q.latencyMs,
        success: q.success,
        answered: q.answered,
        sessionId: q.sessionId
      }))
    };
  }

  private formatTimeAgo(date: Date): string {
    const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  }
}

export const store = new KnowledgeStore();
