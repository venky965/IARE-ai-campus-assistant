export interface Department {
  id: string;
  name: string;
  code: string;
  shortName: string;
  description: string;
  hodName: string;
  hodEmail: string;
  hodDesignation: string;
  deputyHead?: string;
  establishedYear: number;
  intake: number;
  programsOffered: string[];
  officeLocation: string;
  contactEmail: string;
  contactPhone: string;
  websiteUrl: string;
  totalFaculty: number;
  professorsCount?: number;
  associateProfessorsCount?: number;
  assistantProfessorsCount?: number;
  labsCount: number;
}

export interface Faculty {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  designation: string;
  role: string;
  isHod: boolean;
  isDeputyHead: boolean;
  qualifications: string;
  specialization: string;
  researchInterests: string[];
  experienceYears: number;
  publicationsCount: number;
  patentsCount?: number;
  email: string;
  phone?: string;
  roomOffice: string;
  profileUrl: string;
  sourceUrl: string;
  bio?: string;
  facultyCollegeId?: string;
  jntuhId?: string;
  aicteFacultyId?: string;
  experienceAtIare?: string;
  dateOfBirth?: string;
  undergraduateDegree?: string;
  postgraduateDegree?: string;
  employmentStatus?: string;
}

export interface AdministrationStaff {
  id: string;
  name: string;
  office: string;
  designation: string;
  role: string;
  departmentUnit: string;
  email: string;
  phone: string;
  extension?: string;
  location: string;
  profileUrl: string;
  sourceUrl: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: 'PDF' | 'Web' | 'DOCX' | 'TXT' | 'DOC' | 'RAR' | 'ZIP' | 'TEX' | string;
  category: 'Curriculum' | 'Department Info' | 'Placements' | 'Admissions' | 'Regulations' | 'Hostel' | 'Examination' | 'General' | 'Student Forms' | 'Faculty Forms' | 'Administrative Forms' | 'LaTeX Templates' | string;
  department?: string;
  chunksCount: number;
  status: 'Indexed' | 'Processing' | 'Failed';
  sourceUrl: string;
  fileSize?: string;
  formCode?: string;
  parentPageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeChunk {
  id: string;
  documentId: string;
  documentTitle: string;
  sourceUrl: string;
  category: string;
  department?: string;
  pageNumber?: number;
  text: string;
  similarityScore?: number;
}

export interface SourceCitation {
  id: string;
  title: string;
  type: string;
  url: string;
  pageNumber?: number;
  department?: string;
  snippet?: string;
}

export interface OrganizationalContext {
  targetCadre?: string;
  departmentId?: string;
  departmentName?: string;
  departmentCode?: string;
  cadreCounts?: {
    professorsCount: number;
    associateProfessorsCount: number;
    assistantProfessorsCount: number;
    totalFaculty: number;
  };
  matchedPersonnel?: Array<{
    name: string;
    designation: string;
    officeOrDepartment: string;
    email: string;
    phone?: string;
    cabinOrOffice?: string;
    qualifications?: string;
    type: 'Faculty' | 'Administration';
  }>;
  hierarchyLevel?: string;
  queryIntent: 'cadre_roster' | 'person_profile' | 'department_overview' | 'attendance_regulations' | 'general';
  negativeConstraints: {
    omitWhereToSearch: boolean;
    excludedDepartments?: string[];
  };
}

export interface PromptEnhancementResult {
  originalQuery: string;
  enhancedQuery: string;
  organizationalContext: OrganizationalContext;
  organizationalDirectives: string[];
  injectedContextText: string;
  appliedEnhancement: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  citations?: SourceCitation[];
  feedback?: 'positive' | 'negative' | null;
  latencyMs?: number;
  promptEnhancement?: PromptEnhancementResult;
  suggestedQuestions?: string[];
  debugInfo?: {
    chunksRetrieved: number;
    topSimilarity: number;
    retrievedSources: string[];
    structuredMatches: string[];
    detectedIntents?: string[];
    retrievalMethod?: string;
    sourceUrls?: string[];
    promptEnhancement?: PromptEnhancementResult;
    questionClassification?: string;
  };
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  messageCount?: number;
  lastMessagePreview?: string;
}

export interface CrawlLog {
  id: string;
  timestamp: string;
  type: 'INFO' | 'SUCCESS' | 'FETCH' | 'PROCESS' | 'WARN' | 'ERROR';
  message: string;
  url?: string;
}

export interface CrawlerStatus {
  status: 'Active' | 'Idle' | 'Paused';
  currentUrl?: string;
  progressPercent: number;
  pagesDiscovered: number;
  pagesProcessed: number;
  chunksCreated: number;
  departmentsDiscovered: number;
  facultyIndexed: number;
  pdfsDiscovered: number;
  estimatedRemainingMinutes: number;
  lastCrawlTime: string;
}

export interface DailyEngagementTrend {
  date: string;
  fullDate: string;
  queries: number;
  activeUsers: number;
  activeSessions?: number;
  avgLatencyMs?: number;
  successCount?: number;
  failureCount?: number;
}

export interface AnalyticsData {
  days?: 7 | 14 | 30;
  totalQueries30d: number;
  totalQueriesInRange?: number;
  totalQueriesAllTime?: number;
  totalQueries7d?: number;
  totalQueries14d?: number;
  queriesTrendPercent: number;
  hasPriorPeriodData?: boolean;
  avgResponseTimeSec: number;
  avgLatencyMs?: number;
  p95ResponseTimeSec?: number;
  p95LatencyMs?: number;
  resolutionRatePercent: number;
  successRatePercent?: number;
  successfulQueries?: number;
  failedQueries?: number;
  activeUsers: number;
  activeSessions?: number;
  peakDailyQueries?: number;
  peakDailyDate?: string;
  avgDailyQueries?: number;
  topicPopularity: { topic: string; shortName: string; count: number; volume: 'high' | 'medium' }[];
  userSatisfaction: {
    positive: number;
    neutral: number;
    negative: number;
    positiveCount?: number;
    neutralCount?: number;
    negativeCount?: number;
    totalFeedback?: number;
  };
  responsePerformance: { timestamp: string; latencyMs: number; query?: string; success?: boolean }[];
  dailyTrends?: DailyEngagementTrend[];
  dailyTrends30d?: DailyEngagementTrend[];
  unansweredQuestions: { id: string; query: string; timeAgo: string; count: number }[];
  activityLogs: {
    id: string;
    query: string;
    timeAgo: string;
    department: string;
    latencyMs?: number;
    success?: boolean;
    answered?: boolean;
    sessionId?: string;
  }[];
}

export interface RetrievalDebugResult {
  query: string;
  latencyMs: number;
  totalChunksFound: number;
  detectedIntents?: string[];
  questionClassification?: string;
  retrievalMethod?: string;
  structuredEntityMatches: {
    type: string;
    name: string;
    details: Record<string, any>;
  }[];
  retrievedContexts: {
    id: string;
    sourceDocument: string;
    category: string;
    department?: string;
    similarityPercent: number;
    content: string;
    sourceUrl: string;
    pageNumber?: number;
  }[];
  sourceUrls?: string[];
  finalEvidence?: string;
  finalSynthesizedResponse: string;
  citationsUsed: SourceCitation[];
  modelUsed: string;
}

export interface FacultyProfileRAGResult {
  faculty: Faculty;
  department?: Department;
  ragSummary: string;
  academicBackground: {
    degrees: string[];
    qualifications: string;
    undergraduateDegree?: string;
    postgraduateDegree?: string;
    collegeId?: string;
    aicteId?: string;
    jntuhId?: string;
    experienceYears: number;
    experienceAtIare?: string;
    employmentStatus?: string;
  };
  researchAndPublications: {
    publicationsCount: number;
    patentsCount: number;
    specialization: string;
    researchInterests: string[];
    indexedSummary: string;
    highlights: string[];
  };
  contactAndLocation: {
    email: string;
    phone: string;
    cabinRoom: string;
    departmentName: string;
    officeHours: string;
    profileUrl: string;
    sourceUrl: string;
  };
  citations: SourceCitation[];
  retrievedChunks: Array<{
    id: string;
    documentTitle: string;
    sourceUrl: string;
    department?: string;
    category?: string;
    text: string;
    score: number;
    similarityPercent: number;
  }>;
  suggestedQuestions: string[];
}
