import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  BookOpen, 
  ExternalLink, 
  ThumbsUp, 
  ThumbsDown, 
  Copy, 
  Check, 
  School, 
  Bot, 
  User, 
  Clock, 
  Terminal, 
  ArrowRight,
  GraduationCap,
  Briefcase,
  Calendar,
  Building,
  RotateCcw,
  HelpCircle,
  Mic,
  MicOff,
  AlertCircle,
  Volume2,
  X
} from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChatMessage, SourceCitation } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  onFeedback: (messageId: string, feedback: 'positive' | 'negative') => void;
  onInspectInDebugger: (query: string) => void;
  onClearChat: () => void;
  activeSessionTitle?: string;
  onNewChat?: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  isLoading,
  onSendMessage,
  onFeedback,
  onInspectInDebugger,
  onClearChat,
  activeSessionTitle,
  onNewChat
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [interimTranscript, setInterimTranscript] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  const isSpeechSupported = typeof window !== 'undefined' && 
    (Boolean((window as any).SpeechRecognition) || Boolean((window as any).webkitSpeechRecognition));

  const startRecording = () => {
    setSpeechError(null);
    if (!isSpeechSupported) {
      setSpeechError('Web Speech API is not supported in this browser. Please use Chrome, Edge, or Safari for voice input.');
      return;
    }

    try {
      const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN'; // Default to Indian English, also recognizes en-US

      recognition.onstart = () => {
        setIsRecording(true);
        setSpeechError(null);
      };

      recognition.onresult = (event: any) => {
        let finalTrans = '';
        let currentInterim = '';

        for (let i = 0; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            finalTrans += item[0].transcript + ' ';
          } else {
            currentInterim += item[0].transcript;
          }
        }

        if (finalTrans) {
          setInputText(finalTrans.trim());
        }
        setInterimTranscript(currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error event:', event.error);
        if (event.error === 'not-allowed') {
          setSpeechError('Microphone access was denied. Please allow microphone access in your browser settings.');
        } else if (event.error === 'no-speech') {
          setSpeechError('No speech was detected. Please speak clearly into your microphone.');
        } else if (event.error === 'network') {
          setSpeechError('Network error during speech recognition. Please check your internet connection.');
        } else if (event.error === 'audio-capture') {
          setSpeechError('No microphone was found or audio capture failed.');
        } else {
          setSpeechError(`Speech recognition notice: ${event.error}`);
        }
        setIsRecording(false);
        setInterimTranscript('');
      };

      recognition.onend = () => {
        setIsRecording(false);
        setInterimTranscript('');
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (err: any) {
      console.error('Failed to initialize speech recognition:', err);
      setSpeechError('Could not start speech recognition: ' + (err?.message || 'Unknown error'));
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error('Error stopping speech recognition:', err);
      }
      recognitionRef.current = null;
    }
    // If there is an interim transcript lingering, commit it
    if (interimTranscript.trim()) {
      setInputText(prev => (prev.trim() ? prev.trim() + ' ' : '') + interimTranscript.trim());
    }
    setIsRecording(false);
    setInterimTranscript('');
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // Clean up recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const samplePrompts = [
    {
      icon: GraduationCap,
      category: 'Faculty & HOD',
      title: 'Who is the HOD of CSE department?',
      query: 'Who is the Head of Department (HOD) of Computer Science and Engineering (CSE) and what is their official contact email?'
    },
    {
      icon: BookOpen,
      category: 'Academic Regulations',
      title: 'Attendance & condonation in R20',
      query: 'What is the attendance condonation criteria under IARE Autonomous R20 regulations?'
    },
    {
      icon: Briefcase,
      category: 'Placements & Careers',
      title: 'Placement statistics & highest package',
      query: 'What is the highest package and top recruiting companies in IARE placements?'
    },
    {
      icon: Calendar,
      category: 'Academic Schedule',
      title: 'Exam dates & Central Library hours',
      query: 'When are the CIAT exam dates and what are the working hours of the Central Library?'
    }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRecording) {
      stopRecording();
    }
    const textToSend = (inputText + (interimTranscript ? ' ' + interimTranscript : '')).trim();
    if (!textToSend || isLoading) return;
    onSendMessage(textToSend);
    setInputText('');
    setInterimTranscript('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getSuggestedQuestions = (msg: ChatMessage): string[] => {
    // 1. Direct server RAG-computed suggested questions from retrieved context
    if (msg.suggestedQuestions && msg.suggestedQuestions.length > 0) {
      return msg.suggestedQuestions;
    }

    // 2. Questions based on Prompt Enhancer organizational context
    const org = msg.promptEnhancement?.organizationalContext;
    if (org?.matchedPersonnel && org.matchedPersonnel.length > 0) {
      const p = org.matchedPersonnel[0];
      return [
        `What are ${p.name}'s research publications?`,
        `Where is ${p.name}'s cabin located on campus?`,
        `How do I contact ${p.name} via official email?`,
        `Who is the Head of Department for ${p.officeOrDepartment}?`
      ];
    }

    if (org?.departmentName) {
      return [
        `Who is the HOD of ${org.departmentName}?`,
        `How many professors and assistant professors are in ${org.departmentCode || org.departmentName}?`,
        `What are the specialized laboratories in ${org.departmentName}?`,
        `What are the placement statistics for ${org.departmentCode || 'this branch'}?`
      ];
    }

    // 3. Fallback based on message content & citations
    const text = msg.text || '';
    const tLower = text.toLowerCase();
    if (tLower.includes('computer science') || tLower.includes('cse') || tLower.includes('ai&ml') || tLower.includes('aiml') || tLower.includes('data science')) {
      return [
        'Who is the HOD of CSE (AI & ML)?',
        'What are the specialized AI lab facilities?',
        'Tell me about CSE placement statistics',
        'How many faculty members are in the department?'
      ];
    }
    if (tLower.includes('attendance') || tLower.includes('condonation') || tLower.includes('regulation') || tLower.includes('r20') || tLower.includes('r22')) {
      return [
        'What is the minimum attendance required under R22?',
        'How does medical condonation work on SAMVIDHA?',
        'How are internal (CIAT) exams evaluated?',
        'What are the promotion and detention rules?'
      ];
    }
    if (tLower.includes('placement') || tLower.includes('package') || tLower.includes('pat') || tLower.includes('recruiter')) {
      return [
        'What was the highest placement package at IARE?',
        'Which top companies visit IARE campus drives?',
        'Who is the Placement Officer (PAT)?',
        'What is the average package for CSE branches?'
      ];
    }
    if (tLower.includes('hostel') || tLower.includes('bus') || tLower.includes('library') || tLower.includes('transport')) {
      return [
        'What are the Central Library working hours?',
        'Tell me about college bus transport routes',
        'What are the hostel room and mess facilities?',
        'How do I log in to the SAMVIDHA student portal?'
      ];
    }
    return [
      'Who is the Principal of IARE?',
      'What are the Autonomous R22 regulations?',
      'Tell me about placements at IARE',
      'What are the 11 engineering departments?'
    ];
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9ff] overflow-hidden">
      {/* Top action bar */}
      <div className="px-4 md:px-6 py-2.5 bg-white/80 backdrop-blur-sm border-b border-slate-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium truncate max-w-[60%]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
          <span className="font-semibold text-slate-800 truncate">
            {activeSessionTitle || 'Campus Assistant Consultation'}
          </span>
          <span className="hidden sm:inline-block text-slate-400">•</span>
          <span className="hidden sm:inline-block text-slate-500 font-normal truncate">
            10 Official Handbooks & 5,380 Verified Chunks
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onNewChat && (
            <button
              onClick={onNewChat}
              id="btn-chatview-new-chat"
              className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>+ New Chat</span>
            </button>
          )}

          {messages.length > 0 && (
            <button
              onClick={onClearChat}
              id="btn-chatview-clear-thread"
              title="Clear this conversation thread"
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear Thread</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6">
        {messages.length === 0 ? (
          /* Welcome State */
          <div className="max-w-3xl mx-auto py-8 text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#003366] to-[#0066cc] text-white shadow-lg shadow-blue-900/20 border border-blue-400/30">
              <School className="w-9 h-9 text-blue-100" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 border border-blue-200 text-xs font-bold text-blue-800 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Official Campus AI Intelligence</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-['Plus_Jakarta_Sans']">
                Hi! I am the IARE Campus AI Chatbot
              </h2>
              <p className="text-sm md:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                Your official 24/7 digital assistant for Institute of Aeronautical Engineering (Autonomous), Hyderabad. Ask about academic regulations, 11 departments, HODs, faculty, placements, SAMVIDHA exam schedules, or campus facilities.
              </p>
            </div>

            {/* Prompt Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left pt-2">
              {samplePrompts.map((p, idx) => {
                const IconComponent = p.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onSendMessage(p.query);
                    }}
                    className="group p-4 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md transition-all cursor-pointer text-left flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-blue-50 group-hover:bg-blue-600 group-hover:text-white text-blue-600 transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        {p.category}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors font-['Plus_Jakarta_Sans']">
                        {p.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {p.query}
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                      <span>Ask Assistant</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Chat Thread */
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#003366] to-[#0055aa] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                      <Bot className="w-4 h-4 text-blue-200" />
                    </div>
                  )}

                  <div className={`min-w-0 max-w-[85%] md:max-w-[78%] ${isUser ? 'order-1' : 'order-2'}`}>
                    {/* Message Bubble */}
                    <div
                      className={`p-4 md:p-5 rounded-2xl shadow-xs leading-relaxed overflow-hidden break-words ${
                        isUser
                          ? 'bg-[#002d5c] text-white rounded-br-xs font-medium'
                          : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs'
                      }`}
                    >
                      {isUser ? (
                        <p className="text-sm whitespace-pre-wrap break-words">{msg.text}</p>
                      ) : (
                        <div className="prose prose-sm max-w-none text-slate-800 space-y-2 break-words [overflow-wrap:anywhere]">
                          {(() => {
                            const cleanMarkdownForDisplay = (raw: string): string => {
                              if (!raw) return '';
                              let text = raw.replace(/\r\n/g, '\n');

                              // Fix ==**bold**== nesting to **==bold==**
                              text = text.replace(/==\*\*([^*\n]+?)\*\*==/g, '**==$1==**');

                              // Ensure space after heading hashes (#Heading -> # Heading)
                              text = text.replace(/^(#{1,4})([^\s#])/gm, '$1 $2');

                              // Ensure blank line before Markdown table blocks so GFM parses every table
                              text = text.replace(/([^\n])\n(\|[^\n]+\|\s*\n\|\s*:?-{2,})/g, '$1\n\n$2');

                              // Ensure blank line after Markdown table blocks
                              text = text.replace(/(\|[^\n]+\|)\n([^\n|])/g, '$1\n\n$2');

                              return text.trim();
                            };

                            const renderHighlightedAndLinkedNode = (node: React.ReactNode, keyPrefix = 'hl'): React.ReactNode => {
                              if (typeof node === 'string') {
                                // Split on ==highlighted text== or bare https:// URLs
                                const parts = node.split(/(==[^=\n]+==|https?:\/\/[^\s)<>\]"]+)/g);
                                return parts.map((part, idx) => {
                                  if (!part) return null;
                                  if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
                                    return (
                                      <mark
                                        key={`${keyPrefix}-${idx}`}
                                        className="bg-amber-100/90 text-[#0b1c30] font-semibold px-1.5 py-0.5 rounded border border-amber-300/70"
                                      >
                                        {part.slice(2, -2)}
                                      </mark>
                                    );
                                  }
                                  if (/^https?:\/\/[^\s]+$/.test(part)) {
                                    // Strip trailing punctuation if accidentally captured
                                    const cleanUrl = part.replace(/[.,;:!?]+$/, '');
                                    const trailing = part.slice(cleanUrl.length);
                                    const shortLabel = cleanUrl.includes('/sites/default/files/')
                                      ? decodeURIComponent(cleanUrl.split('/').pop() || 'Open Document').replace(/[_-]+/g, ' ')
                                      : cleanUrl.replace(/^https?:\/\/(www\.)?/, '');
                                    return (
                                      <React.Fragment key={`${keyPrefix}-${idx}`}>
                                        <a
                                          href={cleanUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 underline decoration-blue-400 underline-offset-2 font-semibold break-words"
                                        >
                                          <span className="break-words">{shortLabel}</span>
                                          <ExternalLink className="w-3 h-3 shrink-0 inline" />
                                        </a>
                                        {trailing}
                                      </React.Fragment>
                                    );
                                  }
                                  // Remove any stray unmatched == markers so raw symbols never render
                                  return part.includes('==') ? part.replace(/==/g, '') : part;
                                });
                              }
                              if (Array.isArray(node)) {
                                return node.map((child, idx) =>
                                  renderHighlightedAndLinkedNode(child, `${keyPrefix}-${idx}`)
                                );
                              }
                              return node;
                            };

                            return (
                              <Markdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                  h1: ({ node, children, ...props }) => (
                                    <h1 className="text-lg font-extrabold text-[#0b1c30] mt-3 mb-2.5 font-['Plus_Jakarta_Sans'] border-b border-slate-200 pb-1.5" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'h1')}
                                    </h1>
                                  ),
                                  h2: ({ node, children, ...props }) => (
                                    <h2 className="text-base md:text-[17px] font-bold text-[#0b1c30] mt-4 mb-2 font-['Plus_Jakarta_Sans'] border-b border-slate-200/80 pb-1.5" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'h2')}
                                    </h2>
                                  ),
                                  h3: ({ node, children, ...props }) => (
                                    <h3 className="text-[15px] font-bold text-[#0b1c30] mt-3.5 mb-1.5 font-['Plus_Jakarta_Sans'] border-b border-slate-100 pb-1" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'h3')}
                                    </h3>
                                  ),
                                  h4: ({ node, children, ...props }) => (
                                    <h4 className="text-sm font-bold text-[#003366] mt-2.5 mb-1 font-['Plus_Jakarta_Sans']" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'h4')}
                                    </h4>
                                  ),
                                  p: ({ node, children, ...props }) => (
                                    <p className="text-sm text-slate-700 my-1.5 leading-relaxed break-words" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'p')}
                                    </p>
                                  ),
                                  ul: ({ node, ...props }) => (
                                    <ul className="list-disc pl-5 my-2 space-y-1.5 text-sm text-slate-700 marker:text-blue-600" {...props} />
                                  ),
                                  ol: ({ node, ...props }) => (
                                    <ol className="list-decimal pl-5 my-2 space-y-1.5 text-sm text-slate-700 marker:font-semibold marker:text-blue-700" {...props} />
                                  ),
                                  li: ({ node, children, ...props }) => (
                                    <li className="my-0.5 leading-relaxed break-words" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'li')}
                                    </li>
                                  ),
                                  strong: ({ node, children, ...props }) => (
                                    <strong className="font-bold text-[#0b1c30]" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'strong')}
                                    </strong>
                                  ),
                                  em: ({ node, children, ...props }) => (
                                    <em className="italic text-slate-600" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'em')}
                                    </em>
                                  ),
                                  code: ({ node, className, children, ...props }) => {
                                    const isBlock = Boolean(className);
                                    if (isBlock) {
                                      return (
                                        <code className="font-mono text-xs text-slate-100" {...props}>
                                          {children}
                                        </code>
                                      );
                                    }
                                    return (
                                      <code className="bg-slate-100 text-[#003366] px-1.5 py-0.5 rounded font-mono text-xs font-semibold border border-slate-200/80" {...props}>
                                        {children}
                                      </code>
                                    );
                                  },
                                  pre: ({ node, ...props }) => (
                                    <pre className="bg-slate-900 text-slate-100 p-3.5 rounded-xl overflow-x-auto text-xs my-2.5 shadow-xs" {...props} />
                                  ),
                                  blockquote: ({ node, children, ...props }) => (
                                    <blockquote className="border-l-4 border-blue-500 bg-blue-50/50 px-3.5 py-2 rounded-r-lg my-2.5 text-sm text-slate-700" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'bq')}
                                    </blockquote>
                                  ),
                                  hr: ({ node, ...props }) => (
                                    <hr className="my-3 border-slate-200" {...props} />
                                  ),
                                  a: ({ node, href, children, ...props }) => (
                                    <a
                                      href={href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 underline decoration-blue-400/80 underline-offset-2 font-semibold break-words"
                                      {...props}
                                    >
                                      <span>{children}</span>
                                      <ExternalLink className="w-3 h-3 shrink-0 inline opacity-85" />
                                    </a>
                                  ),
                                  table: ({ node, ...props }) => (
                                    <div className="overflow-x-auto my-3 rounded-xl border border-slate-200 shadow-2xs">
                                      <table className="min-w-full divide-y divide-slate-200 text-xs border-collapse" {...props} />
                                    </div>
                                  ),
                                  thead: ({ node, ...props }) => (
                                    <thead className="bg-slate-100/90 text-slate-800 border-b border-slate-200" {...props} />
                                  ),
                                  tbody: ({ node, ...props }) => (
                                    <tbody className="divide-y divide-slate-100 bg-white" {...props} />
                                  ),
                                  tr: ({ node, ...props }) => (
                                    <tr className="even:bg-slate-50/60 hover:bg-blue-50/40 transition-colors" {...props} />
                                  ),
                                  th: ({ node, children, ...props }) => (
                                    <th className="px-3 py-2.5 text-left font-bold text-[#0b1c30] whitespace-nowrap" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'th')}
                                    </th>
                                  ),
                                  td: ({ node, children, ...props }) => (
                                    <td className="px-3 py-2 text-slate-700 align-top leading-relaxed" {...props}>
                                      {renderHighlightedAndLinkedNode(children, 'td')}
                                    </td>
                                  )
                                }}
                              >
                                {cleanMarkdownForDisplay(msg.text)}
                              </Markdown>
                            );
                          })()}
                        </div>
                      )}
                    </div>

                    {/* Citations and metadata for Assistant messages */}
                    {!isUser && (
                      <div className="mt-2 space-y-2">
                        {/* Prompt Enhancer: Detected Organizational Context Badge */}
                        {msg.promptEnhancement?.organizationalContext && (
                          <div className="p-2.5 bg-gradient-to-r from-indigo-50/80 via-blue-50/60 to-slate-50 border border-indigo-100 rounded-xl text-xs space-y-1.5 shadow-2xs">
                            <div className="flex items-center justify-between text-[11px] font-bold text-indigo-900 tracking-wide">
                              <span className="flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                                <span>Prompt Enhancer • Organizational Context</span>
                              </span>
                              {msg.promptEnhancement.organizationalContext.hierarchyLevel && (
                                <span className="text-[10px] text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200/80 font-medium">
                                  {msg.promptEnhancement.organizationalContext.hierarchyLevel}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              {msg.promptEnhancement.organizationalContext.departmentName && (
                                <span className="bg-white px-2 py-0.5 rounded-md border border-indigo-200/60 text-indigo-800 font-medium flex items-center gap-1">
                                  <Building className="w-3 h-3 text-indigo-500" />
                                  <span>{msg.promptEnhancement.organizationalContext.departmentName}</span>
                                </span>
                              )}
                              {msg.promptEnhancement.organizationalContext.targetCadre && (
                                <span className="bg-white px-2 py-0.5 rounded-md border border-indigo-200/60 text-indigo-800 font-medium flex items-center gap-1">
                                  <GraduationCap className="w-3 h-3 text-indigo-500" />
                                  <span>Cadre: {msg.promptEnhancement.organizationalContext.targetCadre}</span>
                                </span>
                              )}
                              {msg.promptEnhancement.organizationalContext.cadreCounts && (
                                <span className="bg-white px-2 py-0.5 rounded-md border border-indigo-200/60 text-indigo-800 font-mono text-[10px] font-semibold">
                                  📊 {msg.promptEnhancement.organizationalContext.cadreCounts.professorsCount} Profs • {msg.promptEnhancement.organizationalContext.cadreCounts.associateProfessorsCount} Assoc • {msg.promptEnhancement.organizationalContext.cadreCounts.assistantProfessorsCount} Asst
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Verified Source Badges */}
                        {msg.citations && msg.citations.length > 0 && (
                          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                              <span>Verified IARE Sources ({msg.citations.length})</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {msg.citations.map((cit, cIdx) => (
                                <a
                                  key={cIdx}
                                  href={cit.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-[11px] font-medium text-slate-700 hover:text-blue-700 transition-colors shadow-2xs group"
                                >
                                  <span className="truncate max-w-[200px]">{cit.title}</span>
                                  {cit.pageNumber && (
                                    <span className="text-[10px] bg-slate-100 text-slate-500 px-1 rounded">p.{cit.pageNumber}</span>
                                  )}
                                  <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-600 shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Toolbar */}
                        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                          <div className="flex items-center gap-3">
                            {msg.latencyMs && (
                              <span className="flex items-center gap-1 text-[11px] text-slate-500">
                                <Clock className="w-3 h-3" />
                                <span>{msg.latencyMs}ms</span>
                              </span>
                            )}

                            {msg.debugInfo && (
                              <button
                                onClick={() => {
                                  const userMsg = messages[messages.findIndex(m => m.id === msg.id) - 1];
                                  onInspectInDebugger(userMsg ? userMsg.text : 'IARE Information');
                                }}
                                className="flex items-center gap-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium hover:underline cursor-pointer"
                              >
                                <Terminal className="w-3 h-3" />
                                <span>Inspect Retrieval</span>
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleCopy(msg.id, msg.text)}
                              className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                              title="Copy Answer"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              onClick={() => onFeedback(msg.id, 'positive')}
                              className={`p-1.5 rounded hover:bg-slate-100 transition-colors cursor-pointer ${
                                msg.feedback === 'positive' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-700'
                              }`}
                              title="Helpful Answer"
                            >
                              <ThumbsUp className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => onFeedback(msg.id, 'negative')}
                              className={`p-1.5 rounded hover:bg-slate-100 transition-colors cursor-pointer ${
                                msg.feedback === 'negative' ? 'text-red-600 bg-red-50' : 'text-slate-400 hover:text-slate-700'
                              }`}
                              title="Needs Improvement"
                            >
                              <ThumbsDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Suggested Questions Section based on retrieved context (shown on latest assistant response) */}
                        {messages[messages.length - 1]?.id === msg.id && !isLoading && (
                          <div className="pt-2.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 mb-2 tracking-wide uppercase">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                              <span>Suggested Questions</span>
                              <span className="text-[10px] text-slate-400 font-normal lowercase">• click to ask follow-up</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {getSuggestedQuestions(msg).map((question, sIdx) => (
                                <button
                                  key={sIdx}
                                  onClick={() => onSendMessage(question)}
                                  className="text-xs text-left px-3.5 py-2 bg-gradient-to-r from-blue-50/90 to-indigo-50/80 hover:from-blue-100 hover:to-indigo-100 text-slate-800 hover:text-blue-900 border border-blue-200/80 hover:border-blue-300 rounded-xl font-medium transition-all shadow-2xs hover:shadow-xs active:scale-98 cursor-pointer flex items-center gap-2 group"
                                >
                                  <span>{question}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-1 group-hover:text-blue-700 transition-all shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-8 h-8 rounded-xl bg-[#0b1c30] text-slate-200 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Loading / Searching Shimmer */}
            {isLoading && (
              <div className="flex gap-3.5 justify-start animate-fade-in">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#003366] to-[#0055aa] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="w-4 h-4 text-blue-200 animate-pulse" />
                </div>
                <div className="max-w-[80%] p-4 bg-white rounded-2xl rounded-tl-xs border border-blue-200/80 shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Searching IARE Institutional Archives & Regulations...</span>
                  </div>
                  <div className="h-3 w-48 rounded bg-blue-100 skeleton-shimmer"></div>
                  <div className="h-3 w-64 rounded bg-slate-100 skeleton-shimmer"></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Query Input Area */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        <div className="max-w-4xl mx-auto">
          {/* Speech Error Banner */}
          {speechError && (
            <div className="mb-2.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center justify-between animate-fade-in shadow-2xs">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{speechError}</span>
              </div>
              <button
                type="button"
                onClick={() => setSpeechError(null)}
                className="text-amber-500 hover:text-amber-700 p-1 rounded-md hover:bg-amber-100/50 cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Active Audio Recording Bar */}
          {isRecording && (
            <div className="mb-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-50 via-rose-50 to-indigo-50 border border-red-200 flex items-center justify-between animate-fade-in shadow-2xs">
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <div className="truncate">
                  <div className="text-xs font-semibold text-red-700 flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                    <span>Listening... Speak your question</span>
                  </div>
                  {interimTranscript && (
                    <p className="text-xs text-slate-700 italic truncate mt-0.5">
                      "{interimTranscript}"
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={stopRecording}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-all shadow-2xs cursor-pointer active:scale-95"
                >
                  Done Speaking
                </button>
                {(inputText.trim() || interimTranscript.trim()) && (
                  <button
                    type="button"
                    onClick={(e) => handleSubmit(e as any)}
                    className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-[#003366] hover:bg-[#002244] text-white transition-all shadow-2xs cursor-pointer active:scale-95"
                  >
                    Send Now
                  </button>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="relative flex items-center">
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isRecording
                  ? "Listening to your voice... Speak your question now..."
                  : "Ask anything about IARE (e.g. HOD CSE, attendance condonation, placements, fees, exams)..."
              }
              rows={1}
              className={`w-full pl-4 pr-28 py-3.5 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-sm text-slate-800 placeholder-slate-400 rounded-xl border ${
                isRecording ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-300'
              } focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none resize-none max-h-32 shadow-inner`}
            />
            <div className="absolute right-2 flex items-center gap-1.5">
              {/* Voice Input Button */}
              <button
                type="button"
                id="btn-voice-speech"
                onClick={toggleRecording}
                title={
                  !isSpeechSupported
                    ? 'Web Speech API not supported in this browser'
                    : isRecording
                    ? 'Stop listening (Voice Recording active)'
                    : 'Voice Input: Speak your question via microphone'
                }
                className={`p-2.5 rounded-lg transition-all active:scale-95 cursor-pointer shadow-xs ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse ring-2 ring-red-300'
                    : 'bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 border border-slate-200'
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-4 h-4 animate-bounce" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>

              {/* Submit Button */}
              <button
                type="submit"
                id="btn-submit-message"
                disabled={(!inputText.trim() && !interimTranscript.trim()) || isLoading}
                className="p-2.5 bg-[#003366] hover:bg-[#002244] disabled:bg-slate-300 text-white rounded-lg transition-all active:scale-95 cursor-pointer shadow-xs disabled:cursor-not-allowed"
                title="Send Question"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span>
              Press <kbd className="px-1 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">Enter</kbd> to send, <kbd className="px-1 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">Shift+Enter</kbd> for new line, or click <kbd className="px-1 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">🎙️ Mic</kbd> to speak
            </span>
            <span className="text-emerald-700 font-medium">Grounded in verified IARE records</span>
          </div>
        </div>
      </div>
    </div>
  );
};
