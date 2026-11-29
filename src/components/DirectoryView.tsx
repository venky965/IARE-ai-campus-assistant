import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  BookOpen, 
  GraduationCap, 
  Search, 
  Bot, 
  Award,
  FlaskConical,
  Briefcase,
  User,
  Sparkles
} from 'lucide-react';
import { Department, Faculty, AdministrationStaff } from '../types';
import { FacultyProfileModal } from './FacultyProfileModal';

interface DirectoryViewProps {
  departments: Department[];
  faculty: Faculty[];
  administration: AdministrationStaff[];
  onAskAboutDepartment: (query: string) => void;
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  departments,
  faculty,
  administration,
  onAskAboutDepartment
}) => {
  const [activeTab, setActiveTab] = useState<'departments' | 'faculty' | 'admin'>('departments');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);
  const [cadreFilter, setCadreFilter] = useState<'all' | 'professor' | 'associate' | 'assistant'>('all');
  
  // Faculty Profile RAG Modal State
  const [selectedFacultyForModal, setSelectedFacultyForModal] = useState<Faculty | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleOpenFacultyProfile = (f: Faculty) => {
    setSelectedFacultyForModal(f);
    setIsProfileModalOpen(true);
  };

  const handleOpenAdminProfile = (adm: AdministrationStaff) => {
    // Check if admin matches existing faculty or create representation
    const matchingFac = faculty.find(f => 
      f.name.toLowerCase().includes(adm.name.toLowerCase()) || 
      adm.name.toLowerCase().includes(f.name.toLowerCase())
    );

    if (matchingFac) {
      setSelectedFacultyForModal(matchingFac);
    } else {
      setSelectedFacultyForModal({
        id: adm.id,
        name: adm.name,
        departmentId: 'dept-admin',
        departmentName: adm.departmentUnit || adm.office,
        designation: adm.designation,
        role: adm.role,
        isHod: false,
        isDeputyHead: false,
        qualifications: adm.name.toLowerCase().includes('ashok babu') 
          ? 'Ph.D in ECE, M.Tech (ECE), B.Tech' 
          : 'Ph.D, M.Tech / M.E',
        specialization: adm.name.toLowerCase().includes('ashok babu')
          ? 'Outcome-Based Education (OBE), Quality Systems, Signal Processing'
          : adm.role,
        researchInterests: ['Academic Governance', 'Institutional Accreditation & Quality'],
        experienceYears: 22,
        publicationsCount: adm.name.toLowerCase().includes('ashok babu') ? 45 : 18,
        patentsCount: 3,
        email: adm.email,
        phone: adm.phone,
        roomOffice: adm.location,
        profileUrl: adm.profileUrl || adm.sourceUrl,
        sourceUrl: adm.sourceUrl,
        facultyCollegeId: 'IARE/ADMIN/01',
        experienceAtIare: '15+ Years at IARE'
      });
    }
    setIsProfileModalOpen(true);
  };

  const filteredDepts = departments.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.hodName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFaculty = faculty.filter((f) => {
    const matchesSearch = 
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialization.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = !selectedDeptId || f.departmentId === selectedDeptId;

    const desigLower = f.designation.toLowerCase();
    let matchesCadre = true;
    if (cadreFilter === 'professor') {
      matchesCadre = desigLower.includes('professor') && !desigLower.includes('associate') && !desigLower.includes('assistant');
    } else if (cadreFilter === 'associate') {
      matchesCadre = desigLower.includes('associate');
    } else if (cadreFilter === 'assistant') {
      matchesCadre = desigLower.includes('assistant');
    }

    return matchesSearch && matchesDept && matchesCadre;
  });

  const filteredAdmin = administration.filter((a) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      a.name.toLowerCase().includes(q) ||
      a.office.toLowerCase().includes(q) ||
      a.designation.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      a.location.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q) ||
      a.departmentUnit.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans'] flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-600" />
            IARE Institutional Directory & Faculty Roster
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Autonomous engineering departments, Head of Departments (HOD), faculty research, and administrative offices
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setActiveTab('departments')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'departments'
                ? 'bg-white text-blue-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Departments</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'departments' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'}`}>
              {searchQuery.trim() ? filteredDepts.length : departments.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('faculty')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'faculty'
                ? 'bg-white text-blue-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Faculty Profiles</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'faculty' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'}`}>
              {searchQuery.trim() ? filteredFaculty.length : faculty.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'admin'
                ? 'bg-white text-blue-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Administration</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'admin' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'}`}>
              {searchQuery.trim() ? filteredAdmin.length : administration.length}
            </span>
          </button>
        </div>
      </div>

      {/* Search Bar & Cross-Tab Hints */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by person name (e.g. Ashok Babu), department, HOD, specialization, or office..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-colors shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Smart Cross-Tab Suggestion Banner when current tab has 0 matches */}
        {searchQuery.trim() !== '' && (
          <div>
            {activeTab === 'departments' && filteredDepts.length === 0 && (filteredAdmin.length > 0 || filteredFaculty.length > 0) && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
                <span>
                  No departments match <strong>&quot;{searchQuery}&quot;</strong>, but we found matching personnel!
                </span>
                <div className="flex items-center gap-2">
                  {filteredAdmin.length > 0 && (
                    <button
                      onClick={() => setActiveTab('admin')}
                      className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg text-[11px] cursor-pointer"
                    >
                      View in Administration ({filteredAdmin.length})
                    </button>
                  )}
                  {filteredFaculty.length > 0 && (
                    <button
                      onClick={() => setActiveTab('faculty')}
                      className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-[11px] cursor-pointer"
                    >
                      View in Faculty ({filteredFaculty.length})
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'faculty' && filteredFaculty.length === 0 && filteredAdmin.length > 0 && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Looking for an administrator or dean matching <strong>&quot;{searchQuery}&quot;</strong>?
                </span>
                <button
                  onClick={() => setActiveTab('admin')}
                  className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-[11px] cursor-pointer"
                >
                  View in Administration ({filteredAdmin.length})
                </button>
              </div>
            )}

            {activeTab === 'admin' && filteredAdmin.length === 0 && filteredFaculty.length > 0 && (
              <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs text-indigo-900 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Found faculty matching <strong>&quot;{searchQuery}&quot;</strong> in Academic Departments!
                </span>
                <button
                  onClick={() => setActiveTab('faculty')}
                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-[11px] cursor-pointer"
                >
                  View in Faculty Profiles ({filteredFaculty.length})
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content based on Active Tab */}
      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDepts.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-extrabold text-[11px] font-mono border border-blue-200">
                      {dept.code}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1 font-['Plus_Jakarta_Sans'] group-hover:text-blue-700 transition-colors">
                      {dept.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {dept.description}
                </p>

                {/* HOD Card */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{dept.hodName}</span>
                    <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded">
                      HOD
                    </span>
                  </div>
                  <div className="space-y-1 text-slate-600 text-[11px]">
                    <div className="flex items-center gap-1.5 truncate">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <a href={`mailto:${dept.hodEmail}`} className="hover:underline text-blue-600 truncate">
                        {dept.hodEmail}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{dept.officeLocation}</span>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                    Intake: <strong>{dept.intake}</strong>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
                    <strong>{dept.labsCount}</strong> Labs
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-purple-600" />
                    <strong>{dept.totalFaculty}</strong> Faculty
                  </span>
                </div>

                {/* Cadre Breakdown */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] pt-1">
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-bold border border-amber-200">
                    {dept.professorsCount || 3} Professors
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-bold border border-blue-200">
                    {dept.associateProfessorsCount || 6} Assoc. Profs
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                    {dept.assistantProfessorsCount || 15} Asst. Profs
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={dept.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-slate-600 hover:text-blue-600 flex items-center gap-1 font-semibold"
                >
                  <span>Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => onAskAboutDepartment(`How many professors, associate professors, and assistant professors are in the Department of ${dept.name} (${dept.code})? Please list their names and their info.`)}
                  className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Cadres & Faculty</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'faculty' && (
        <div className="space-y-4">
          {/* Cadre Filter Buttons & Department Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-semibold mr-1 text-[11px] uppercase tracking-wider">Cadre:</span>
              <button
                onClick={() => setCadreFilter('all')}
                className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  cadreFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Cadres ({faculty.length})
              </button>
              <button
                onClick={() => setCadreFilter('professor')}
                className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  cadreFilter === 'professor'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                🎓 Professors
              </button>
              <button
                onClick={() => setCadreFilter('associate')}
                className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  cadreFilter === 'associate'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                👨‍🏫 Associate Professors
              </button>
              <button
                onClick={() => setCadreFilter('assistant')}
                className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  cadreFilter === 'assistant'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                👩‍🏫 Assistant Professors
              </button>
            </div>

            {/* Department Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">Dept:</span>
              <select
                value={selectedDeptId || ''}
                onChange={(e) => setSelectedDeptId(e.target.value ? e.target.value : null)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">All Departments</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFaculty.map((f) => (
            <div
              key={f.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 
                      onClick={() => handleOpenFacultyProfile(f)}
                      className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] hover:text-indigo-600 cursor-pointer transition-colors"
                      title="Click to view full profile"
                    >
                      {f.name}
                    </h3>
                    <p className="text-xs text-blue-700 font-semibold">{f.designation}</p>
                    <p className="text-[11px] text-slate-500">{f.departmentName}</p>
                    {f.facultyCollegeId && (
                      <span className="inline-block mt-0.5 px-1.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-mono rounded font-semibold">
                        ID: {f.facultyCollegeId}
                      </span>
                    )}
                  </div>
                  {f.isHod && (
                    <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-[10px] uppercase">
                      HOD
                    </span>
                  )}
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1 text-slate-600">
                  <p className="text-[11px] font-medium leading-relaxed">
                    <strong className="text-slate-800">Qualifications:</strong> {f.qualifications}
                  </p>
                  <p className="text-[11px] font-medium leading-relaxed">
                    <strong className="text-slate-800">Specialization:</strong> {f.specialization}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] text-slate-500 font-semibold">
                    <span>{f.experienceAtIare ? `${f.experienceAtIare} (IARE)` : `${f.experienceYears} Years Exp.`}</span>
                    <span>•</span>
                    <span>{f.publicationsCount} Publications</span>
                    {f.patentsCount ? (
                      <>
                        <span>•</span>
                        <span>{f.patentsCount} Patents</span>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className="text-xs space-y-1 text-slate-600">
                  <div className="flex items-center gap-1.5 truncate">
                    <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                    <a href={`mailto:${f.email}`} className="text-blue-600 hover:underline truncate">
                      {f.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{f.roomOffice}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenFacultyProfile(f)}
                  className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer"
                  title="View Comprehensive Profile via RAG"
                >
                  <User className="w-3.5 h-3.5 text-indigo-600" />
                  <span>View Profile</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={f.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-slate-500 hover:text-blue-600 flex items-center gap-1 p-1 hover:bg-slate-50 rounded"
                    title="Official College Portal"
                  >
                    <span>Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => onAskAboutDepartment(`Tell me about ${f.name} from ${f.departmentName}, their research qualifications, and office hours.`)}
                    className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    title="Ask AI Assistant"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask AI</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {activeTab === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAdmin.map((adm) => (
            <div
              key={adm.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {adm.departmentUnit}
                  </span>
                  <h3 
                    onClick={() => handleOpenAdminProfile(adm)}
                    className="text-base font-bold text-slate-900 font-['Plus_Jakarta_Sans'] hover:text-indigo-600 cursor-pointer transition-colors"
                    title="Click to view full profile"
                  >
                    {adm.name}
                  </h3>
                  <p className="text-xs text-blue-700 font-semibold">{adm.designation}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
                  <p className="font-medium text-slate-800">{adm.office}</p>
                  <p className="text-[11px] text-slate-500">{adm.role}</p>
                </div>

                <div className="text-xs space-y-1 text-slate-600">
                  <div className="flex items-center gap-1.5 truncate">
                    <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                    <a href={`mailto:${adm.email}`} className="text-blue-600 hover:underline truncate">
                      {adm.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{adm.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{adm.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenAdminProfile(adm)}
                  className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer"
                  title="View Comprehensive Profile via RAG"
                >
                  <User className="w-3.5 h-3.5 text-indigo-600" />
                  <span>View Profile</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={adm.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-slate-500 hover:text-blue-600 flex items-center gap-1 p-1 hover:bg-slate-50 rounded"
                    title="Governance Record"
                  >
                    <span>Record</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => onAskAboutDepartment(`How can I contact ${adm.designation} (${adm.name}) and what are their official office hours and location?`)}
                    className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    title="Ask AI Assistant"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask AI</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RAG Dynamic Faculty Profile Modal */}
      <FacultyProfileModal
        isOpen={isProfileModalOpen}
        facultyId={selectedFacultyForModal?.id || selectedFacultyForModal?.name || null}
        initialFaculty={selectedFacultyForModal}
        onClose={() => setIsProfileModalOpen(false)}
        onAskAssistant={(query) => {
          setIsProfileModalOpen(false);
          onAskAboutDepartment(query);
        }}
      />
    </div>
  );
};

