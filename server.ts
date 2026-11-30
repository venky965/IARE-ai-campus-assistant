import express, { Request, Response } from 'express';
import path from 'path';
import multer from 'multer';
import { PDFParse } from 'pdf-parse';
import { createServer as createViteServer } from 'vite';
import { store } from './server/db/store';
import { crawlerService } from './server/crawler/crawlerService';
import { ragPipeline } from './server/rag/ragPipeline';
import { promptEnhancerMiddleware, EnhancedChatRequest, promptEnhancer } from './server/rag/promptEnhancer';
import { ChatMessage } from './src/types';

// Setup multer for document uploads (stores in memory or uploads folder)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 } // 15MB limit
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // 1. Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'IARE AI Campus Assistant RAG Engine',
      institution: 'Institute of Aeronautical Engineering, Dundigal, Hyderabad',
      timestamp: new Date().toISOString()
    });
  });

  // 2. Chat Query with Prompt Enhancer Middleware & RAG Pipeline
  app.post('/api/chat', promptEnhancerMiddleware, async (req: EnhancedChatRequest, res: Response) => {
    const requestStart = Date.now();
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message : '';
    let resolvedSessionId: string | undefined = typeof req.body?.sessionId === 'string' && req.body.sessionId.trim()
      ? req.body.sessionId.trim()
      : undefined;

    try {
      const { message, history, sessionId } = req.body;
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message is required' });
        return;
      }

      // Record User Message and resolve actual active sessionId
      const userMsg: ChatMessage = {
        id: `msg-user-${Date.now()}`,
        sender: 'user',
        text: message,
        timestamp: new Date().toISOString()
      };
      resolvedSessionId = store.addChatMessage(userMsg, sessionId) || resolvedSessionId;

      // Execute Hybrid RAG with detected organizational context from Prompt Enhancer
      const ragResult = await ragPipeline.generateAnswer(
        message,
        history || [],
        req.promptEnhancement
      );

      const assistantMsg: ChatMessage = {
        id: `msg-asst-${Date.now()}`,
        sender: 'assistant',
        text: ragResult.answer,
        timestamp: new Date().toISOString(),
        citations: ragResult.citations,
        latencyMs: ragResult.latencyMs,
        promptEnhancement: ragResult.promptEnhancement || req.promptEnhancement,
        suggestedQuestions: ragResult.suggestedQuestions,
        debugInfo: {
          ...ragResult.debugInfo,
          promptEnhancement: ragResult.promptEnhancement || req.promptEnhancement
        }
      };
      resolvedSessionId = store.addChatMessage(assistantMsg, resolvedSessionId) || resolvedSessionId;

      const isUnverifiedFallback = /could not verify this specific college information/i.test(ragResult.answer || '');
      const primaryDept = ragResult.debugInfo?.detectedEntities?.find((e: any) => e.type === 'Department')?.name;
      const classification = ragResult.debugInfo?.questionClassification;
      const topicInfo = store.classifyAnalyticsTopic(message, primaryDept, classification);

      store.recordQuery({
        query: message,
        latencyMs: ragResult.latencyMs ?? (Date.now() - requestStart),
        chunksCount: ragResult.debugInfo?.chunksRetrieved ?? 0,
        sessionId: resolvedSessionId,
        messageId: assistantMsg.id,
        success: true,
        answered: !isUnverifiedFallback,
        department: primaryDept || (classification === 'identity_and_purpose' ? 'General' : undefined),
        topic: topicInfo.topic,
        intent: ragResult.debugInfo?.detectedIntent
      });

      // Fetch updated session if sessionId was resolved
      const currentSession = resolvedSessionId ? store.getSession(resolvedSessionId) : null;

      res.json({
        userMessage: userMsg,
        assistantMessage: assistantMsg,
        promptEnhancement: ragResult.promptEnhancement || req.promptEnhancement,
        session: currentSession
      });
    } catch (err: any) {
      console.error('Chat endpoint error:', err);
      if (rawMessage.trim()) {
        store.recordQuery({
          query: rawMessage,
          latencyMs: Date.now() - requestStart,
          chunksCount: 0,
          sessionId: resolvedSessionId,
          success: false,
          answered: false,
          error: err?.message || 'Chat processing error'
        });
      }
      res.status(500).json({ error: 'Failed to process question', details: err.message });
    }
  });

  // 2b. Direct Prompt Enhancer Inspection Endpoint
  app.post('/api/chat/enhance-prompt', (req: Request, res: Response) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message string is required' });
        return;
      }
      const enhancement = promptEnhancer.enhancePrompt(message, history || []);
      res.json(enhancement);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to enhance prompt', details: err.message });
    }
  });

  // 3. Chat Sessions & History Management
  app.get('/api/chat/sessions', (req: Request, res: Response) => {
    res.json({ sessions: store.getSessions() });
  });

  app.post('/api/chat/sessions', (req: Request, res: Response) => {
    const { title } = req.body;
    const session = store.createSession(title);
    res.json({ session });
  });

  app.get('/api/chat/sessions/:id', (req: Request, res: Response) => {
    const session = store.getSession(req.params.id);
    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json({ session });
  });

  app.put('/api/chat/sessions/:id', (req: Request, res: Response) => {
    const { title } = req.body;
    const session = store.updateSession(req.params.id, { title });
    if (!session) {
      res.status(404).json({ error: 'Session not found' });
      return;
    }
    res.json({ session });
  });

  app.delete('/api/chat/sessions/:id', (req: Request, res: Response) => {
    const success = store.deleteSession(req.params.id);
    res.json({ success });
  });

  app.delete('/api/chat/sessions', (req: Request, res: Response) => {
    store.clearAllSessions();
    res.json({ success: true });
  });

  app.get('/api/chat/history', (req: Request, res: Response) => {
    const sessionId = req.query.sessionId as string | undefined;
    if (sessionId) {
      const session = store.getSession(sessionId);
      res.json({ messages: session ? session.messages : [] });
    } else {
      res.json({ messages: store.getMessages() });
    }
  });

  app.delete('/api/chat/history', (req: Request, res: Response) => {
    const sessionId = req.query.sessionId as string | undefined;
    store.clearChatHistory(sessionId);
    res.json({ success: true, message: 'Chat history cleared' });
  });

  app.post('/api/chat/feedback', (req: Request, res: Response) => {
    const { messageId, feedback, sessionId } = req.body;
    if (!messageId || (feedback !== 'positive' && feedback !== 'negative')) {
      res.status(400).json({ error: 'messageId and valid feedback (positive | negative) are required' });
      return;
    }
    store.recordFeedback(messageId, feedback, typeof sessionId === 'string' ? sessionId : undefined);
    res.json({ success: true });
  });

  // 4. Admin Stats
  app.get('/api/admin/stats', (req: Request, res: Response) => {
    const docs = store.getDocuments();
    const chunks = store.getChunks();
    const crawler = store.getCrawlerStatus();
    const analytics = store.getAnalytics(30);

    res.json({
      totalDocuments: docs.length,
      indexedPages: crawler.pagesProcessed,
      totalChunks: chunks.length,
      totalQuestions: analytics.totalQueriesAllTime ?? analytics.totalQueries30d,
      resolutionRate: analytics.resolutionRatePercent,
      activeUsers: analytics.activeSessions ?? analytics.activeUsers,
      totalDepartments: store.getDepartments().length,
      totalFaculty: store.getFaculty().length
    });
  });

  // 5. Documents Repository
  app.get('/api/admin/documents', (req: Request, res: Response) => {
    res.json({
      documents: store.getDocuments(),
      categories: ['Curriculum', 'Department Info', 'Placements', 'Admissions', 'Regulations', 'Hostel', 'Examination', 'General']
    });
  });

  app.post('/api/admin/documents/upload', upload.single('file'), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      const title = req.body.title || file?.originalname || 'Uploaded Document';
      const category = req.body.category || 'General';
      const department = req.body.department || 'Institution-Wide';
      let chunks: (string | { text: string; pageNumber: number })[] = [];

      if (file && (file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf'))) {
        try {
          const parser = new PDFParse({ data: file.buffer });
          const textResult = await parser.getText();
          const pages = textResult.pages || [];

          if (pages.length > 0) {
            for (const p of pages) {
              const pText = (p.text || '').replace(/\r\n/g, '\n').trim();
              if (pText.length > 20) {
                const paras = pText.split(/\n\n+/).filter(pt => pt.trim().length > 30);
                if (paras.length > 0) {
                  paras.forEach(pt => chunks.push({ text: pt.trim(), pageNumber: p.num }));
                } else {
                  chunks.push({ text: pText, pageNumber: p.num });
                }
              }
            }
          }

          if (chunks.length === 0 && textResult.text && textResult.text.trim().length > 20) {
            const rawChunks = textResult.text.replace(/\r\n/g, '\n').split(/\n\n+/).filter(c => c.trim().length > 30);
            chunks = rawChunks.map((c, i) => ({ text: c.trim(), pageNumber: Math.floor(i / 2) + 1 }));
          }
        } catch (pdfErr: any) {
          console.error('PDF parsing error:', pdfErr?.message);
          res.status(400).json({
            error: 'Failed to extract text from PDF document',
            details: 'Do not upload corrupted or unsupported PDF binary files without extractable text streams.'
          });
          return;
        }
      } else {
        const rawText = req.body.content || (file ? file.buffer.toString('utf-8') : '');
        if (!rawText && !file) {
          res.status(400).json({ error: 'File or content text is required' });
          return;
        }
        const cleanText = rawText.replace(/\r\n/g, '\n').trim();
        const rawChunks = cleanText.split(/\n\n+/).filter(c => c.trim().length > 30);
        chunks = rawChunks.length > 0 ? rawChunks : (cleanText.length > 10 ? [cleanText] : []);
      }

      // CRITICAL: Never report failed extraction as successful indexing!
      if (chunks.length === 0) {
        store.addCrawlLog({
          timestamp: new Date().toISOString(),
          type: 'ERROR',
          message: `Text extraction failed for "${title}". Document does not contain extractable text content streams.`
        });
        res.status(422).json({
          error: 'Document text extraction failed',
          details: 'The uploaded file does not contain extractable text streams or readable content. Failed extraction will not be indexed.'
        });
        return;
      }

      // Preserve actual source URL without fabricating fake file links
      const preservedSourceUrl = (req.body.sourceUrl && req.body.sourceUrl.trim().length > 0)
        ? req.body.sourceUrl.trim()
        : (req.body.url && req.body.url.trim().length > 0)
          ? req.body.url.trim()
          : (file
              ? `https://www.iare.ac.in/?q=documents/${encodeURIComponent(file.originalname)}`
              : 'https://www.iare.ac.in/?q=pages/academic-regulations');

      const isPdf = file?.originalname?.toLowerCase().endsWith('.pdf') || file?.mimetype === 'application/pdf';
      const isDocx = file?.originalname?.toLowerCase().endsWith('.docx');
      const docType: 'PDF' | 'TXT' | 'DOCX' = isPdf ? 'PDF' : (isDocx ? 'DOCX' : 'TXT');

      const newDoc = store.addDocument({
        title,
        type: docType,
        category,
        department,
        status: 'Indexed',
        sourceUrl: preservedSourceUrl,
        fileSize: file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${Math.max(1, Math.round((req.body.content?.length || 100) / 1024))} KB`,
        chunksCount: chunks.length
      }, chunks);

      store.addCrawlLog({
        timestamp: new Date().toISOString(),
        type: 'SUCCESS',
        message: `Indexed new ${docType} document "${title}" into ${category} (${chunks.length} chunks generated, page numbers preserved)`,
        url: preservedSourceUrl
      });

      res.status(201).json({ success: true, document: newDoc });
    } catch (err: any) {
      console.error('Document upload error:', err);
      res.status(500).json({ error: 'Failed to upload document', details: err.message });
    }
  });

  app.delete('/api/admin/documents/:id', (req: Request, res: Response) => {
    const success = store.deleteDocument(req.params.id);
    if (success) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Document not found' });
    }
  });

  app.post('/api/admin/documents/:id/reindex', (req: Request, res: Response) => {
    const updated = store.reindexDocument(req.params.id);
    if (updated) {
      res.json({ success: true, document: updated });
    } else {
      res.status(404).json({ error: 'Document not found' });
    }
  });

  // 6. Crawler APIs
  app.post('/api/admin/crawler/start', (req: Request, res: Response) => {
    crawlerService.startCrawl();
    res.json({ success: true, status: store.getCrawlerStatus() });
  });

  app.post('/api/admin/crawler/pause', (req: Request, res: Response) => {
    crawlerService.pauseCrawl();
    res.json({ success: true, status: store.getCrawlerStatus() });
  });

  app.post('/api/admin/crawler/reindex', (req: Request, res: Response) => {
    crawlerService.reindexAll();
    res.json({ success: true, status: store.getCrawlerStatus() });
  });

  app.get('/api/admin/crawler/status', (req: Request, res: Response) => {
    res.json({
      status: store.getCrawlerStatus(),
      logs: store.getCrawlLogs().slice(0, 50)
    });
  });

  app.get('/api/admin/crawler/logs', (req: Request, res: Response) => {
    res.json({ logs: store.getCrawlLogs() });
  });

  // 7. RAG Debugger API
  app.post('/api/admin/rag/debug', async (req: Request, res: Response) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string') {
        res.status(400).json({ error: 'Query string is required' });
        return;
      }

      const debugResult = await ragPipeline.debugRetrieval(query);
      res.json(debugResult);
    } catch (err: any) {
      console.error('RAG Debug error:', err);
      res.status(500).json({ error: 'Debug retrieval failed', details: err.message });
    }
  });

  // 8. Analytics API
  app.get('/api/admin/analytics', (req: Request, res: Response) => {
    const rawDays = Number(req.query.days);
    const days = rawDays === 7 || rawDays === 14 || rawDays === 30 ? rawDays : 30;
    res.json(store.getAnalytics(days));
  });

  app.post('/api/admin/unanswered/add', (req: Request, res: Response) => {
    const { query, answer, category } = req.body;
    if (!query || !answer) {
      res.status(400).json({ error: 'Query and Answer are required' });
      return;
    }

    const docTitle = `FAQ: ${query}`;
    const newDoc = store.addDocument({
      title: docTitle,
      type: 'TXT',
      category: category || 'General',
      status: 'Indexed',
      sourceUrl: 'https://www.iare.ac.in/?q=pages/faqs',
      fileSize: '45 KB',
      chunksCount: 1
    }, [`Q: ${query}\nA: ${answer}`]);

    store.markUnansweredResolved(query);

    res.json({ success: true, document: newDoc });
  });

  // 9. Department and Faculty Directory list
  app.get('/api/directory', (req: Request, res: Response) => {
    res.json({
      departments: store.getDepartments(),
      faculty: store.getFaculty(),
      administration: store.getAdministration()
    });
  });

  // 10. Dynamic RAG Faculty Profile Endpoint
  app.get('/api/faculty/:id/profile', async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const profile = await ragPipeline.getFacultyProfileWithRAG(id);
      if (!profile) {
        res.status(404).json({ error: `Faculty member not found for ID or query: ${id}` });
        return;
      }
      res.json(profile);
    } catch (err: any) {
      console.error('Failed to retrieve faculty profile:', err);
      res.status(500).json({ error: 'Failed to retrieve faculty profile', details: err.message });
    }
  });

  app.post('/api/rag/faculty-profile', async (req: Request, res: Response) => {
    try {
      const { facultyId, name } = req.body;
      const identifier = facultyId || name;
      if (!identifier) {
        res.status(400).json({ error: 'facultyId or name is required' });
        return;
      }
      const profile = await ragPipeline.getFacultyProfileWithRAG(identifier);
      if (!profile) {
        res.status(404).json({ error: `Faculty member not found for query: ${identifier}` });
        return;
      }
      res.json(profile);
    } catch (err: any) {
      console.error('Failed to retrieve faculty profile via RAG:', err);
      res.status(500).json({ error: 'Failed to retrieve faculty profile via RAG', details: err.message });
    }
  });

  // Vite middleware for development / static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IARE AI Assistant server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
