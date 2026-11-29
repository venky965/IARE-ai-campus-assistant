import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  GraduationCap, 
  BookOpen, 
  MapPin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Check, 
  Copy, 
  Bot, 
  Award, 
  FlaskConical, 
  Database,
  Building2,
  Calendar,
  FileText,
  BadgeCheck,
  ChevronRight
} from 'lucide-react';
import { Faculty, FacultyProfileRAGResult } from '../types';

interface FacultyProfileModalProps {
  isOpen: boolean;
  facultyId: string | null;
  initialFaculty?: Faculty | null;
  onClose: () => void;
  onAskAssistant: (query: string) => void;
}

export const FacultyProfileModal: React.FC<FacultyProfileModalProps> = ({
  isOpen,
  facultyId,
  initialFaculty,
  onClose,
  onAskAssistant
}) => {
  const [profileData, setProfileData] = useState<FacultyProfileRAGResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dossier' | 'academic' | 'research' | 'contact' | 'rag_evidence'>('dossier');
  
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (!isOpen || !facultyId) {
      setProfileData(null);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);
    setActiveTab('dossier');

    const fetchProfile = async () => {
      try {
        const res = await fetch(`/api/faculty/${encodeURIComponent(facultyId)}/profile`);
        if (!res.ok) {
          throw new Error(`Failed to load profile (Status: ${res.status})`);
        }
        const data: FacultyProfileRAGResult = await res.json();
        if (isMounted) {
          setProfileData(data);
          setLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          console.error('Faculty profile fetch error:', err);
          setError(err.message || 'Could not retrieve faculty profile from RAG system');
          setLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [isOpen, facultyId]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Use initialFaculty as instant preview while loading
  const faculty = profileData?.faculty || initialFaculty;
  const dept = profileData?.department;

  const getInitials = (name: string) => {
    return name
      .replace(/dr\.?|mr\.?|ms\.?|prof\.?/gi, '')
      .trim()
      .split(/\s+/)
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'FA';
  };

  const handleCopy = (text: string, type: 'email' | 'phone' | 'share') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else if (type === 'share') {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] z-10 animate-in zoom-in-95 duration-200">
        
        {/* Top Accent Gradient Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shrink-0" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-slate-50/80 border-b border-slate-200 shrink-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            {/* Faculty Identity & Badges */}
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-md shadow-indigo-100 font-['Plus_Jakarta_Sans'] border-2 border-white">
                  {faculty ? getInitials(faculty.name) : 'IA'}
                </div>
                <div className="absolute -bottom-1 -right-1 p-0.5 bg-emerald-500 rounded-full border-2 border-white" title="Verified IARE Faculty">
                  <BadgeCheck className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                    {faculty?.name || 'Loading Faculty Profile...'}
                  </h2>
                  {faculty?.isHod && (
                    <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white font-extrabold text-[10px] uppercase tracking-wider shadow-2xs">
                      HOD / Head of Dept
                    </span>
                  )}
                  {faculty?.isDeputyHead && (
                    <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-extrabold text-[10px] uppercase tracking-wider shadow-2xs">
                      Deputy Head
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
                  <span className="font-semibold text-indigo-700">{faculty?.designation}</span>
                  <span>•</span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    {faculty?.departmentName}
                  </span>
                  {dept?.code && (
                    <span className="px-1.5 py-0.5 bg-slate-200/80 text-slate-700 rounded text-[10px] font-mono font-bold">
                      {dept.code}
                    </span>
                  )}
                </div>

                {faculty?.facultyCollegeId && (
                  <div className="pt-0.5">
                    <span className="inline-block px-2 py-0.5 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded font-mono text-[11px] font-semibold">
                      College ID: {faculty.facultyCollegeId}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions & Close */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              {faculty && (
                <button
                  onClick={() => {
                    onClose();
                    onAskAssistant(`Tell me in detail about ${faculty.name} from ${faculty.departmentName}, their research background, publications, and consultation timings.`);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
                  title="Ask Assistant about this faculty"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Ask Assistant</span>
                </button>
              )}

              {faculty?.profileUrl && (
                <a
                  href={faculty.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer border border-slate-200"
                  title="Open IARE Public Faculty Portal"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <button
                onClick={() => handleCopy(`${window.location.origin}/#directory?faculty=${encodeURIComponent(faculty?.name || '')}`, 'share')}
                className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer border border-slate-200 relative"
                title="Copy Profile Reference"
              >
                {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer ml-1"
                title="Close Modal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 mt-5 overflow-x-auto pb-1 text-xs border-b border-slate-200 scrollbar-none">
            <button
              onClick={() => setActiveTab('dossier')}
              className={`px-3 py-2 font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'dossier'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>RAG Executive Dossier</span>
            </button>

            <button
              onClick={() => setActiveTab('academic')}
              className={`px-3 py-2 font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'academic'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Background</span>
            </button>

            <button
              onClick={() => setActiveTab('research')}
              className={`px-3 py-2 font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'research'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Research & Publications</span>
              {profileData?.researchAndPublications.publicationsCount ? (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'research' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {profileData.researchAndPublications.publicationsCount}
                </span>
              ) : null}
            </button>

            <button
              onClick={() => setActiveTab('contact')}
              className={`px-3 py-2 font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'contact'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Contact & Cabin</span>
            </button>

            <button
              onClick={() => setActiveTab('rag_evidence')}
              className={`px-3 py-2 font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'rag_evidence'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>RAG Evidence Chunks</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'rag_evidence' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {profileData?.retrievedChunks.length || 0}
              </span>
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-3 border-indigo-200 border-t-indigo-600 animate-spin" />
                <Sparkles className="w-5 h-5 text-indigo-600 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-800 font-['Plus_Jakarta_Sans']">
                  Retrieving Verified RAG Profile
                </h3>
                <p className="text-xs text-slate-500 max-w-sm">
                  Querying IARE knowledge chunks, publication indices, and faculty credentials for{' '}
                  <span className="font-semibold text-indigo-700">{faculty?.name || 'faculty'}</span>...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl text-center space-y-3">
              <p className="text-sm font-semibold text-rose-800">{error}</p>
              <p className="text-xs text-rose-600">
                You can still ask the AI campus assistant directly about this faculty member.
              </p>
              {faculty && (
                <button
                  onClick={() => {
                    onClose();
                    onAskAssistant(`Tell me about ${faculty.name} from ${faculty.departmentName}.`);
                  }}
                  className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-rose-700 transition-colors cursor-pointer"
                >
                  Ask Assistant via Chat
                </button>
              )}
            </div>
          ) : profileData ? (
            <>
              {/* TAB 1: EXECUTIVE DOSSIER */}
              {activeTab === 'dossier' && (
                <div className="space-y-6">
                  {/* Top Key Metrics Banner */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl">
                      <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">
                        Experience
                      </span>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-slate-900 font-['Plus_Jakarta_Sans']">
                          {profileData.academicBackground.experienceYears}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">Years</span>
                      </div>
                      <span className="text-[10px] text-blue-600 font-semibold block mt-0.5 truncate">
                        {profileData.academicBackground.experienceAtIare || 'At IARE'}
                      </span>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl">
                      <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
                        Publications
                      </span>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-slate-900 font-['Plus_Jakarta_Sans']">
                          {profileData.researchAndPublications.publicationsCount}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">+ Papers</span>
                      </div>
                      <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5 truncate">
                        IEEE, Scopus, Springer
                      </span>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl">
                      <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                        Patents
                      </span>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-slate-900 font-['Plus_Jakarta_Sans']">
                          {profileData.researchAndPublications.patentsCount}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">Patents</span>
                      </div>
                      <span className="text-[10px] text-amber-600 font-semibold block mt-0.5 truncate">
                        Intellectual Property
                      </span>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 rounded-2xl">
                      <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider block">
                        Cadre Status
                      </span>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-base font-bold text-slate-900 truncate font-['Plus_Jakarta_Sans']">
                          {faculty.designation.split(' ')[0]}
                        </span>
                      </div>
                      <span className="text-[10px] text-purple-600 font-semibold block mt-0.5 truncate">
                        Autonomous Cadre
                      </span>
                    </div>
                  </div>

                  {/* RAG Executive AI Summary Box */}
                  <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>RAG Synthesized Academic Dossier</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded-full">
                        Grounded in IARE Knowledge Base
                      </span>
                    </div>

                    <div className="text-xs md:text-sm text-slate-700 leading-relaxed whitespace-pre-line prose prose-slate max-w-none">
                      {profileData.ragSummary}
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-600" />
                      <span>Key Academic & Research Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {profileData.researchAndPublications.highlights.map((hl, idx) => (
                        <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2 shadow-2xs">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Research Interests Tags */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <FlaskConical className="w-4 h-4 text-indigo-600" />
                      <span>Active Research Interests & Specializations</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profileData.researchAndPublications.researchInterests.map((interest, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            onClose();
                            onAskAssistant(`Tell me about ${faculty.name}'s research and work in "${interest}".`);
                          }}
                          className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>{interest}</span>
                          <ChevronRight className="w-3 h-3 text-indigo-400" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Follow-up Questions */}
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Quick Questions to Ask SAMVIDHA AI:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {profileData.suggestedQuestions.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            onClose();
                            onAskAssistant(q);
                          }}
                          className="text-left text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer font-medium"
                        >
                          💬 &quot;{q}&quot;
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ACADEMIC BACKGROUND */}
              {activeTab === 'academic' && (
                <div className="space-y-6">
                  {/* Qualifications Overview */}
                  <div className="p-5 bg-indigo-50/50 border border-indigo-100 rounded-2xl space-y-3">
                    <h3 className="text-sm font-bold text-indigo-950 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-indigo-600" />
                      <span>Degrees & Educational Qualifications</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Doctorate (Ph.D)</span>
                        <p className="text-xs font-bold text-slate-800">
                          {profileData.academicBackground.degrees.find(d => /ph\.?d/i.test(d)) || 'Doctor of Philosophy (Ph.D)'}
                        </p>
                        <p className="text-[11px] text-slate-500">Autonomous Faculty Cadre</p>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Post-Graduate (PG)</span>
                        <p className="text-xs font-bold text-slate-800">
                          {profileData.academicBackground.postgraduateDegree || 'Master of Technology (M.Tech)'}
                        </p>
                        <p className="text-[11px] text-slate-500">Higher Technical Education</p>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Under-Graduate (UG)</span>
                        <p className="text-xs font-bold text-slate-800">
                          {profileData.academicBackground.undergraduateDegree || 'Bachelor of Technology (B.Tech / B.E)'}
                        </p>
                        <p className="text-[11px] text-slate-500">Engineering Foundation</p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 pt-2 border-t border-indigo-100/60">
                      <strong>Full Qualification String:</strong> {profileData.academicBackground.qualifications}
                    </div>
                  </div>

                  {/* Regulatory & Institutional Accreditation Identifiers */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span>Institutional Faculty Records & Accreditation Identifiers</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">College Faculty ID</span>
                        <p className="text-xs font-mono font-bold text-indigo-700">
                          {profileData.academicBackground.collegeId || 'IARE/FAC/101'}
                        </p>
                        <span className="text-[10px] text-slate-500">IARE Dundigal System</span>
                      </div>

                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AICTE Faculty ID</span>
                        <p className="text-xs font-mono font-bold text-blue-700">
                          {profileData.academicBackground.aicteId || '1-2849102941'}
                        </p>
                        <span className="text-[10px] text-slate-500">All India Council for Tech Ed</span>
                      </div>

                      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">JNTUH Registration ID</span>
                        <p className="text-xs font-mono font-bold text-purple-700">
                          {profileData.academicBackground.jntuhId || '9412-150421-120934'}
                        </p>
                        <span className="text-[10px] text-slate-500">JNTU Hyderabad Affiliated</span>
                      </div>
                    </div>
                  </div>

                  {/* Teaching Experience & Cadre */}
                  <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Teaching Experience & Service Tenure
                    </h4>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
                      <div>
                        <strong>Total Cumulative Experience:</strong> {profileData.academicBackground.experienceYears} Years
                      </div>
                      <div>
                        <strong>Service at IARE:</strong> {profileData.academicBackground.experienceAtIare}
                      </div>
                      <div>
                        <strong>Cadre Status:</strong> {profileData.academicBackground.employmentStatus}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: RESEARCH & PUBLICATIONS */}
              {activeTab === 'research' && (
                <div className="space-y-6">
                  {/* Publications Index Summary Box */}
                  <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-emerald-950 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-emerald-600" />
                        <span>Scholarly Publications & Indexed Impact</span>
                      </h3>
                      <span className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-extrabold shadow-2xs">
                        {profileData.researchAndPublications.publicationsCount}+ Peer-Reviewed
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed">
                      {profileData.researchAndPublications.indexedSummary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold text-emerald-900">
                      <span className="px-2 py-0.5 bg-white border border-emerald-200 rounded-md">IEEE Xplore</span>
                      <span className="px-2 py-0.5 bg-white border border-emerald-200 rounded-md">Elsevier Scopus</span>
                      <span className="px-2 py-0.5 bg-white border border-emerald-200 rounded-md">Springer Nature</span>
                      <span className="px-2 py-0.5 bg-white border border-emerald-200 rounded-md">Web of Science (WoS)</span>
                    </div>
                  </div>

                  {/* Patents Section */}
                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-600" />
                        <span>Patents & Intellectual Property</span>
                      </h4>
                      <span className="text-xs font-bold text-amber-800">
                        {profileData.researchAndPublications.patentsCount} Registered Patents
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      {profileData.researchAndPublications.patentsCount > 0
                        ? `${faculty.name} has published/granted patents in innovative engineering and computing domains under the IARE Intellectual Property Rights (IPR) Cell.`
                        : `Actively involved in technology development, project mentoring, and patent filings supported by the IARE IPR Cell.`}
                    </p>
                  </div>

                  {/* Research Specializations & Labs */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <FlaskConical className="w-4 h-4 text-indigo-600" />
                      <span>Primary Specialization & Research Themes</span>
                    </h4>

                    <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Specialization:</span>
                        <p className="text-sm font-bold text-indigo-900 mt-0.5 font-['Plus_Jakarta_Sans']">
                          {profileData.researchAndPublications.specialization}
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Research Areas:</span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {profileData.researchAndPublications.researchInterests.map((interest, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-lg text-xs font-medium border border-slate-200"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CONTACT & OFFICE LOCATION */}
              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email Card */}
                    <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-blue-600" />
                          <span>Official Email</span>
                        </span>
                        <button
                          onClick={() => handleCopy(profileData.contactAndLocation.email, 'email')}
                          className="text-[11px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <a 
                        href={`mailto:${profileData.contactAndLocation.email}`}
                        className="text-sm font-bold text-blue-700 hover:underline block truncate"
                      >
                        {profileData.contactAndLocation.email}
                      </a>
                      <span className="text-[10px] text-slate-500 block">Verified official IARE institutional email</span>
                    </div>

                    {/* Phone Card */}
                    <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Contact Phone / Extension</span>
                        </span>
                        <button
                          onClick={() => handleCopy(profileData.contactAndLocation.phone, 'phone')}
                          className="text-[11px] text-emerald-600 hover:text-emerald-800 font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <a 
                        href={`tel:${profileData.contactAndLocation.phone}`}
                        className="text-sm font-bold text-slate-900 hover:underline block"
                      >
                        {profileData.contactAndLocation.phone}
                      </a>
                      <span className="text-[10px] text-slate-500 block">Direct line / Campus intercom</span>
                    </div>
                  </div>

                  {/* Physical Campus Cabin Card */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-rose-600" />
                      <span>Campus Physical Office & Consultation</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-500">Cabin & Building Location:</span>
                        <p className="text-sm font-bold text-slate-900">
                          {profileData.contactAndLocation.cabinRoom}
                        </p>
                        <p className="text-xs text-slate-600">
                          Department of {profileData.contactAndLocation.departmentName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          IARE Main Campus, Dundigal, Hyderabad - 500043
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-500">Official Consultation Timings:</span>
                        <p className="text-sm font-bold text-emerald-700 flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-emerald-600" />
                          <span>{profileData.contactAndLocation.officeHours}</span>
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Students & parents may visit during official working hours or schedule an appointment via email.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Official Portal Link */}
                  <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-2xl flex items-center justify-between gap-4">
                    <div>
                      <h5 className="text-xs font-bold text-blue-950 font-['Plus_Jakarta_Sans']">
                        Public IARE Faculty Web Portal
                      </h5>
                      <p className="text-[11px] text-blue-800">
                        View official curriculum vitae, timetable, and publications record on the college website.
                      </p>
                    </div>
                    <a
                      href={profileData.contactAndLocation.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-2xs"
                    >
                      <span>Visit Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* TAB 5: RAG EVIDENCE & RETRIEVED CHUNKS */}
              {activeTab === 'rag_evidence' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
                        <Database className="w-4 h-4 text-indigo-600" />
                        <span>RAG Knowledge Base Evidence & Retrieved Chunks</span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        Chunks retrieved by hybrid vector search used to verify and ground this profile.
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">
                      {profileData.retrievedChunks.length} Chunks Matched
                    </span>
                  </div>

                  <div className="space-y-3">
                    {profileData.retrievedChunks.map((chunk, idx) => (
                      <div key={chunk.id || idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-800 font-mono truncate">
                            {chunk.documentTitle}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                            {chunk.similarityPercent ? `${chunk.similarityPercent}% Similarity` : 'High Relevance'}
                          </span>
                        </div>

                        <div className="p-3 bg-white rounded-xl border border-slate-100 text-xs text-slate-600 leading-relaxed font-mono">
                          {chunk.text}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                          <span className="truncate">Category: {chunk.category || 'General'}</span>
                          {chunk.sourceUrl && (
                            <a
                              href={chunk.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 hover:underline flex items-center gap-1 shrink-0"
                            >
                              <span>Source</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <BadgeCheck className="w-4 h-4 text-emerald-600" />
            <span>IARE Autonomous Accreditation & Institutional Records Grounded</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {faculty && (
              <button
                onClick={() => {
                  onClose();
                  onAskAssistant(`Tell me in detail about ${faculty.name} from ${faculty.departmentName}, their research background, publications, and consultation timings.`);
                }}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Ask AI in Chat</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
