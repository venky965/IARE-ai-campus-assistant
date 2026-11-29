import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Search, 
  Filter, 
  Trash2, 
  RefreshCw, 
  Layers, 
  ExternalLink, 
  CheckCircle2, 
  Plus, 
  X, 
  FileCode,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { DocumentItem, KnowledgeChunk } from '../../types';

interface KnowledgeBaseViewProps {
  documents: DocumentItem[];
  chunks: KnowledgeChunk[];
  onUploadDocument: (formData: FormData) => Promise<boolean>;
  onDeleteDocument: (id: string) => Promise<boolean>;
  onReindexDocument: (id: string) => Promise<boolean>;
  isLoading?: boolean;
}

export const KnowledgeBaseView: React.FC<KnowledgeBaseViewProps> = ({
  documents,
  chunks,
  onUploadDocument,
  onDeleteDocument,
  onReindexDocument,
  isLoading = false
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [inspectingDoc, setInspectingDoc] = useState<DocumentItem | null>(null);

  // Upload Form State
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('Curriculum');
  const [uploadDepartment, setUploadDepartment] = useState('Computer Science and Engineering');
  const [uploadContent, setUploadContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'All',
    ...Array.from(new Set(documents.map(d => d.category))).filter(c => c && c !== 'All')
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.department && doc.department.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!uploadTitle) {
        setUploadTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim() && !selectedFile) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('title', uploadTitle || selectedFile?.name || 'Document');
    formData.append('category', uploadCategory);
    formData.append('department', uploadDepartment);
    if (uploadContent) {
      formData.append('content', uploadContent);
    }
    if (selectedFile) {
      formData.append('file', selectedFile);
    }

    const success = await onUploadDocument(formData);
    setIsSubmitting(false);

    if (success) {
      setShowUploadModal(false);
      setUploadTitle('');
      setUploadContent('');
      setSelectedFile(null);
    }
  };

  const docChunks = inspectingDoc
    ? chunks.filter((c) => c.documentId === inspectingDoc.id)
    : [];

  return (
    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl mx-auto">
      {/* Header & Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
            Institutional Knowledge Base & Repository
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Official academic handbooks, Autonomous regulations, syllabus PDFs, and department archives
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#003366] hover:bg-[#002244] text-white rounded-xl text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Handbook / Document</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents by title, department, or keyword..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs md:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Showing <strong>{filteredDocs.length}</strong> documents</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider">
                <th className="py-3.5 px-4">Document Title & Source</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Chunks</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Size</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-700 mt-0.5 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-semibold text-slate-900 text-xs md:text-sm truncate">
                          {doc.title}
                        </p>
                        <a
                          href={doc.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-blue-600 hover:underline flex items-center gap-1 mt-0.5 truncate"
                        >
                          <span className="truncate max-w-xs">{doc.sourceUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      {doc.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600 font-medium">
                    {doc.department || 'Institution-Wide'}
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => setInspectingDoc(doc)}
                      className="px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>{doc.chunksCount} Chunks</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{doc.status}</span>
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                    {doc.fileSize || 'N/A'}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onReindexDocument(doc.id)}
                        disabled={isLoading}
                        title="Re-index Document"
                        className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onDeleteDocument(doc.id)}
                        disabled={isLoading}
                        title="Delete Document"
                        className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
                    Ingest Institutional Document
                  </h3>
                  <p className="text-xs text-slate-500">Upload PDF regulations or paste handbook content</p>
                </div>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Document Title *
                </label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. B.Tech Academic Regulations R24"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Category *
                  </label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none"
                  >
                    <option value="Curriculum">Curriculum</option>
                    <option value="Regulations">Regulations</option>
                    <option value="Department Info">Department Info</option>
                    <option value="Placements">Placements</option>
                    <option value="Admissions">Admissions</option>
                    <option value="Hostel">Hostel & Transport</option>
                    <option value="Examination">Examination Cell</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Target Department
                  </label>
                  <select
                    value={uploadDepartment}
                    onChange={(e) => setUploadDepartment(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none"
                  >
                    <option value="Institution-Wide">Institution-Wide</option>
                    <option value="Computer Science and Engineering">CSE</option>
                    <option value="CSE (AI & ML)">CSE (AI & ML)</option>
                    <option value="CSE (Data Science)">CSE (Data Science)</option>
                    <option value="Information Technology">IT</option>
                    <option value="Electronics and Communication">ECE</option>
                    <option value="Electrical and Electronics">EEE</option>
                    <option value="Mechanical Engineering">Mechanical</option>
                    <option value="Civil Engineering">Civil</option>
                    <option value="Aeronautical Engineering">Aeronautical</option>
                    <option value="Master of Business Administration">MBA</option>
                  </select>
                </div>
              </div>

              {/* File Dropzone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Upload PDF / TXT Document
                </label>
                <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-4 text-center bg-slate-50 transition-colors">
                  <input
                    type="file"
                    id="doc-file"
                    accept=".pdf,.txt,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="doc-file" className="cursor-pointer block">
                    <FileCode className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-700">
                      {selectedFile ? selectedFile.name : 'Click to browse or drag PDF here'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">Supports PDF, DOCX, TXT up to 15MB</p>
                  </label>
                </div>
              </div>

              {/* Direct Text input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Or Paste Document Content / Regulations Text
                </label>
                <textarea
                  rows={4}
                  value={uploadContent}
                  onChange={(e) => setUploadContent(e.target.value)}
                  placeholder="Paste regulations, syllabus description, or guidelines here..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-100 focus:border-blue-600 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-lg bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Chunking & Embedding...' : 'Ingest & Chunk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Chunks Inspector Drawer */}
      {inspectingDoc && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-end z-50 animate-fade-in">
          <div className="bg-white h-full max-w-2xl w-full p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-800">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] truncate max-w-md">
                    {inspectingDoc.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {docChunks.length} Semantic Chunks Generated
                  </p>
                </div>
              </div>
              <button
                onClick={() => setInspectingDoc(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chunks List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {docChunks.map((chunk, idx) => (
                <div key={chunk.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between font-semibold text-slate-600 border-b border-slate-200 pb-1.5">
                    <span className="text-blue-700 font-mono">Chunk #{idx + 1}</span>
                    <span className="text-slate-400">Page {chunk.pageNumber || 1}</span>
                  </div>
                  <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {chunk.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-3 flex justify-end shrink-0">
              <button
                onClick={() => setInspectingDoc(null)}
                className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
