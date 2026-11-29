import { Department, Faculty, AdministrationStaff, DocumentItem, KnowledgeChunk } from '../../src/types';

export const IARE_INSTITUTION_INFO = {
  name: "Institute of Aeronautical Engineering (Autonomous)",
  shortName: "IARE",
  affiliation: "Affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH), Approved by AICTE, Accredited by NAAC with 'A+' Grade, NBA Accredited Programs",
  address: "Dundigal, Gandimaisamma Mandal, Medchal-Malkajgiri District, Hyderabad - 500043, Telangana, India",
  campusArea: "15+ Acres eco-friendly Wi-Fi enabled campus with state-of-the-art aero labs, coding arenas, central library, and hostel complexes",
  eamcetCode: "IARE",
  icetCode: "IARE",
  ecetCode: "IARE",
  websiteUrl: "https://www.iare.ac.in",
  phone: "+91 99858 21446, 08418-257181 / 257182",
  email: "principal@iare.ac.in",
  establishedYear: 2000
};

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: "dept-cse",
    name: "Computer Science and Engineering",
    code: "CSE",
    shortName: "CSE",
    description: "The Department of Computer Science and Engineering offers cutting-edge education in algorithms, software engineering, cloud computing, and advanced computing paradigms.",
    hodName: "Dr. Ambati Rama Mohan Reddy",
    hodEmail: "hod-cse@iare.ac.in",
    hodDesignation: "Professor & Head of Department",
    deputyHead: "Dr. M. Lakshmi Prasad",
    establishedYear: 2000,
    intake: 240,
    programsOffered: ["B.Tech Computer Science and Engineering", "M.Tech Computer Science and Engineering"],
    officeLocation: "Room 201, C-Block, Academic Complex",
    contactEmail: "hod-cse@iare.ac.in",
    contactPhone: "+91 98490 45025",
    websiteUrl: "https://www.iare.ac.in/?q=departments/cse",
    totalFaculty: 42,
    professorsCount: 6,
    associateProfessorsCount: 12,
    assistantProfessorsCount: 24,
    labsCount: 8
  },
  {
    id: "dept-cse-aiml",
    name: "Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
    code: "CSE-AIML",
    shortName: "CSE (AI & ML)",
    description: "Specialized computer science program focused on Deep Learning, Natural Language Processing, Neural Networks, Computer Vision, and Autonomous AI Systems.",
    hodName: "Dr. M. Nagaraju",
    hodEmail: "m.nagaraju@iare.ac.in",
    hodDesignation: "Associate Professor & Head",
    deputyHead: "Dr. P. Naga Lakshmi Devi",
    establishedYear: 2020,
    intake: 180,
    programsOffered: ["B.Tech CSE (AI & ML)"],
    officeLocation: "Room 304, D-Block, AI Excellence Centre",
    contactEmail: "hod-aiml@iare.ac.in",
    contactPhone: "+91 94411 68122",
    websiteUrl: "https://www.iare.ac.in/?q=departments/aiml",
    totalFaculty: 28,
    professorsCount: 3,
    associateProfessorsCount: 7,
    assistantProfessorsCount: 18,
    labsCount: 6
  },
  {
    id: "dept-cse-ds",
    name: "Computer Science & Engineering (Data Science)",
    code: "CSE-DS",
    shortName: "CSE (Data Science)",
    description: "Department dedicated to Big Data Analytics, Statistical Modeling, Data Mining, Predictive Analytics, and High-Performance Cloud Data Engineering.",
    hodName: "Dr. Sajja Suneel",
    hodEmail: "hod-cseds@iare.ac.in",
    hodDesignation: "Head of Department",
    deputyHead: "Dr. V. Rajesh",
    establishedYear: 2020,
    intake: 180,
    programsOffered: ["B.Tech CSE (Data Science)"],
    officeLocation: "Room 302, D-Block, Innovation Wing",
    contactEmail: "hod-cseds@iare.ac.in",
    contactPhone: "+91 97039 62233",
    websiteUrl: "https://www.iare.ac.in/?q=departments/ds",
    totalFaculty: 26,
    professorsCount: 3,
    associateProfessorsCount: 6,
    assistantProfessorsCount: 17,
    labsCount: 5
  },
  {
    id: "dept-it",
    name: "Information Technology",
    code: "IT",
    shortName: "IT",
    description: "Focusing on enterprise information systems, cyber security, full-stack web applications, networking protocols, and modern DevOps pipelines.",
    hodName: "Dr. M. Purushotham Reddy",
    hodEmail: "hod-it@iare.ac.in",
    hodDesignation: "Head of Department",
    deputyHead: "Ms. C. S. L. Vijaya Durga",
    establishedYear: 2001,
    intake: 120,
    programsOffered: ["B.Tech Information Technology"],
    officeLocation: "Room 210, C-Block, Academic Complex",
    contactEmail: "hod-it@iare.ac.in",
    contactPhone: "+91 98854 23370",
    websiteUrl: "https://www.iare.ac.in/?q=departments/it",
    totalFaculty: 22,
    professorsCount: 3,
    associateProfessorsCount: 5,
    assistantProfessorsCount: 14,
    labsCount: 5
  },
  {
    id: "dept-ece",
    name: "Electronics and Communication Engineering",
    code: "ECE",
    shortName: "ECE",
    description: "Comprehensive education in VLSI design, Embedded Systems, Signal & Image Processing, Wireless Communications, Microwave Engineering, and IoT.",
    hodName: "Dr. Prashant Bachanna",
    hodEmail: "b.prashant@iare.ac.in",
    hodDesignation: "Assistant Professor & Head",
    deputyHead: "Dr. V. Siva Nagaraju",
    establishedYear: 2004,
    intake: 240,
    programsOffered: ["B.Tech Electronics and Communication Engineering", "M.Tech Embedded Systems"],
    officeLocation: "Room 105, B-Block, Electronics Wing",
    contactEmail: "hod-ece@iare.ac.in",
    contactPhone: "+91 99858 21455",
    websiteUrl: "https://www.iare.ac.in/?q=departments/ece",
    totalFaculty: 38,
    professorsCount: 5,
    associateProfessorsCount: 10,
    assistantProfessorsCount: 23,
    labsCount: 8
  },
  {
    id: "dept-eee",
    name: "Electrical and Electronics Engineering",
    code: "EEE",
    shortName: "EEE",
    description: "Focuses on Smart Grids, Electric Vehicles (EV) powertrain design, Renewable Energy Systems, Power Electronics drives, and Industrial Automation.",
    hodName: "Dr. K. Lingaswamy",
    hodEmail: "hod-eee@iare.ac.in",
    hodDesignation: "Head of Department",
    deputyHead: "Dr. B. Navothna",
    establishedYear: 2004,
    intake: 120,
    programsOffered: ["B.Tech Electrical and Electronics Engineering", "M.Tech Power Electronics & Electrical Drives"],
    officeLocation: "Room 102, B-Block, Power Systems Lab Area",
    contactEmail: "hod-eee@iare.ac.in",
    contactPhone: "+91 99858 21456",
    websiteUrl: "https://www.iare.ac.in/?q=departments/eee",
    totalFaculty: 24,
    professorsCount: 3,
    associateProfessorsCount: 6,
    assistantProfessorsCount: 15,
    labsCount: 6
  },
  {
    id: "dept-me",
    name: "Mechanical Engineering",
    code: "ME",
    shortName: "Mechanical",
    description: "Education and research in CAD/CAM/CAE, Robotics & Mechatronics, Thermal Systems, CFD analysis, Additive Manufacturing, and CNC machining.",
    hodName: "Dr. G. Hima Bindu",
    hodEmail: "hod-me@iare.ac.in",
    hodDesignation: "Head of Department",
    deputyHead: "Dr. C. Labesh Kumar",
    establishedYear: 2004,
    intake: 120,
    programsOffered: ["B.Tech Mechanical Engineering", "M.Tech CAD/CAM"],
    officeLocation: "Room 004, Ground Floor, Mechanical Workshop Block",
    contactEmail: "hod-me@iare.ac.in",
    contactPhone: "+91 97041 51312",
    websiteUrl: "https://www.iare.ac.in/?q=departments/mechanical",
    totalFaculty: 25,
    professorsCount: 3,
    associateProfessorsCount: 6,
    assistantProfessorsCount: 16,
    labsCount: 7
  },
  {
    id: "dept-ce",
    name: "Civil Engineering",
    code: "CE",
    shortName: "Civil",
    description: "Specialized training in Structural Dynamics, Earthquake Engineering, Environmental Engineering, GIS & Remote Sensing, and Smart Infrastructure Design.",
    hodName: "Dr. N Sri Ramya",
    hodEmail: "n.sriramya@iare.ac.in",
    hodDesignation: "Assistant Professor & Head",
    deputyHead: "Mr. K Anand Goud",
    establishedYear: 2009,
    intake: 60,
    programsOffered: ["B.Tech Civil Engineering", "M.Tech Structural Engineering"],
    officeLocation: "Room 112, A-Block, Civil Block",
    contactEmail: "hod-ce@iare.ac.in",
    contactPhone: "+91 99893 38686",
    websiteUrl: "https://www.iare.ac.in/?q=departmentlist/32",
    totalFaculty: 18,
    professorsCount: 2,
    associateProfessorsCount: 4,
    assistantProfessorsCount: 12,
    labsCount: 6
  },
  {
    id: "dept-ae",
    name: "Aeronautical Engineering",
    code: "AE",
    shortName: "Aeronautical",
    description: "Flagship department offering Flight Dynamics, Aerodynamics testing, Subsonic & Supersonic Wind Tunnels, Avionics Systems, Drone Flight Control, and Rocket Propulsion.",
    hodName: "Dr. Ch. Sandeep",
    hodEmail: "hod-ae@iare.ac.in",
    hodDesignation: "Professor & Head of Department",
    deputyHead: "Dr. G. Sravanthi",
    establishedYear: 2004,
    intake: 120,
    programsOffered: ["B.Tech Aeronautical Engineering", "M.Tech Aerospace Engineering"],
    officeLocation: "Room 205, Aerospace Hangar Complex",
    contactEmail: "hod-ae@iare.ac.in",
    contactPhone: "+91 78936 45222",
    websiteUrl: "https://www.iare.ac.in/?q=departments/aero",
    totalFaculty: 22,
    professorsCount: 3,
    associateProfessorsCount: 5,
    assistantProfessorsCount: 14,
    labsCount: 8
  },
  {
    id: "dept-mba",
    name: "Master of Business Administration",
    code: "MBA",
    shortName: "MBA",
    description: "Management program offering dual specializations in Finance, Marketing, Human Resources, Business Analytics, and Operations Management.",
    hodName: "Dr. Vara Lakshmi Thavva",
    hodEmail: "hod-mba@iare.ac.in",
    hodDesignation: "Professor & Head of Department",
    deputyHead: "Dr. K. Madhusudhan",
    establishedYear: 2006,
    intake: 60,
    programsOffered: ["MBA (Dual Specialization)"],
    officeLocation: "Room 401, Management Wing, C-Block",
    contactEmail: "hod-mba@iare.ac.in",
    contactPhone: "+91 99858 21460",
    websiteUrl: "https://www.iare.ac.in/?q=departments/mba",
    totalFaculty: 12,
    professorsCount: 2,
    associateProfessorsCount: 3,
    assistantProfessorsCount: 7,
    labsCount: 2
  },
  {
    id: "dept-hs",
    name: "Humanities and Sciences",
    code: "H&S",
    shortName: "H&S",
    description: "Foundation department encompassing Engineering Mathematics, Physics, Chemistry, Professional English, and Environmental Science.",
    hodName: "Dr. M. Anita",
    hodEmail: "hod-hs@iare.ac.in",
    hodDesignation: "Professor & Head of Department",
    deputyHead: "Dr. B. Venkateswara Rao",
    establishedYear: 2000,
    intake: 1500,
    programsOffered: ["First Year Basic Sciences & Humanities Core"],
    officeLocation: "Room 101, A-Block, Ground Floor",
    contactEmail: "hod-hs@iare.ac.in",
    contactPhone: "+91 99858 21461",
    websiteUrl: "https://www.iare.ac.in/?q=departments/freshman-engineering",
    totalFaculty: 45,
    professorsCount: 6,
    associateProfessorsCount: 12,
    assistantProfessorsCount: 27,
    labsCount: 6
  }
];

export { INITIAL_FACULTY, DEPARTMENT_CADRE_SUMMARY } from './facultyRoster';

export const INITIAL_ADMINISTRATION: AdministrationStaff[] = [
  {
    id: "admin-1",
    name: "Dr. L. V. Narasimha Prasad",
    office: "Principal's Office",
    designation: "Principal",
    role: "Chief Academic & Administrative Executive",
    departmentUnit: "Principal's Secretariat",
    email: "principal@iare.ac.in",
    phone: "+91 99858 21446",
    extension: "101",
    location: "Administrative Block, First Floor, Room 101",
    profileUrl: "https://www.iare.ac.in/?q=administration/principal",
    sourceUrl: "https://www.iare.ac.in/?q=pages/governance-administration"
  },
  {
    id: "admin-2",
    name: "Dr. G. Chandra Sekhar",
    office: "Office of the Dean (Academics) & Vice Principal",
    designation: "Dean - Academic Affairs & Vice Principal",
    role: "Curriculum Planning, Academic Regulations, Quality Assurance & Course Administration",
    departmentUnit: "Academic Administration",
    email: "deancourses@iare.ac.in",
    phone: "+91 99858 21447",
    extension: "104",
    location: "Academic Complex, Room 104",
    profileUrl: "https://www.iare.ac.in/?q=administration/dean-academics",
    sourceUrl: "https://www.iare.ac.in/?q=pages/governance-administration"
  },
  {
    id: "admin-3",
    name: "Dr. D. Shobha Rani",
    office: "Examination Branch (Autonomous)",
    designation: "Controller of Examinations (COE)",
    role: "Semester End Examinations, Evaluation, Result Publications, Grade Cards, Revaluation & Degrees",
    departmentUnit: "Examination Branch",
    email: "coe@iare.ac.in",
    phone: "+91 95500 80044",
    extension: "108",
    location: "Exam Cell, Ground Floor, Admin Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/coe",
    sourceUrl: "https://www.iare.ac.in/?q=pages/examination-cell"
  },
  {
    id: "admin-4a",
    name: "Ms. I. Sireesha",
    office: "Examination Branch (Autonomous)",
    designation: "Additional Controller of Examinations – I (ACOE-I)",
    role: "Continuous Internal Assessment Tests (CIAT), Timetable Scheduling, Hall Tickets",
    departmentUnit: "Examination Branch",
    email: "acoe1@iare.ac.in",
    phone: "+91 98855 65674",
    extension: "109",
    location: "Exam Cell, Ground Floor, Admin Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/acoe",
    sourceUrl: "https://www.iare.ac.in/?q=pages/examination-cell"
  },
  {
    id: "admin-4b",
    name: "Mr. A. Krishna Chaitanya",
    office: "Examination Branch (Autonomous)",
    designation: "Additional Controller of Examinations – II (ACOE-II)",
    role: "Autonomous Exam Portal, Result Processing, Grade Sheets Verification",
    departmentUnit: "Examination Branch",
    email: "acoe2@iare.ac.in",
    phone: "+91 99491 22135",
    extension: "110",
    location: "Exam Cell, Ground Floor, Admin Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/acoe",
    sourceUrl: "https://www.iare.ac.in/?q=pages/examination-cell"
  },
  {
    id: "admin-5",
    name: "Dr. B. Dhanalaxmi",
    office: "Research & Development Centre",
    designation: "Dean - Research & Development (R&D)",
    role: "Funded Research Projects, Patents, AICTE/DST Grants, Innovation & Incubation Cells",
    departmentUnit: "Research & Development Wing",
    email: "dean-rnd@iare.ac.in",
    phone: "+91 99858 21450",
    extension: "112",
    location: "R&D Wing, D-Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/dean-rnd",
    sourceUrl: "https://www.iare.ac.in/?q=pages/research-development"
  },
  {
    id: "admin-6a",
    name: "Dr. M. Pala Prasad Reddy",
    office: "Placement & Training Centre (PAT Office)",
    designation: "Placement and Training Officer",
    role: "Campus Placements, Corporate Relations, Industry MoUs, Campus Recruitment Drives",
    departmentUnit: "Training & Placement",
    email: "placements@iare.ac.in",
    phone: "+91 99858 21465",
    extension: "201",
    location: "Placement Center, 2nd Floor, C-Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/training-placement",
    sourceUrl: "https://www.iare.ac.in/?q=pages/placements-overview"
  },
  {
    id: "admin-6b",
    name: "Dr. B. Padmaja",
    office: "Career Development Centre (CDC)",
    designation: "Dean - Career Development Centre",
    role: "Career Guidance, Higher Studies Counselling, Skill-Building Programs, Technical Bootcamps",
    departmentUnit: "Career Development Centre",
    email: "b.padmaja@iare.ac.in",
    phone: "+91 99858 21465",
    extension: "202",
    location: "Career Development Wing, 2nd Floor, C-Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/career-development",
    sourceUrl: "https://www.iare.ac.in/?q=pages/placements-overview"
  },
  {
    id: "admin-6c",
    name: "Prof. Ayyappa Praveen",
    office: "Industry Institution Interaction Cell",
    designation: "Dean - Industry Institution Interaction",
    role: "Corporate Alliances, Industry-sponsored Labs, Internship Tie-ups",
    departmentUnit: "Industry Collaboration",
    email: "dean-iii@iare.ac.in",
    phone: "+91 99858 21465",
    extension: "203",
    location: "Placement Center, 2nd Floor, C-Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/industry-interaction",
    sourceUrl: "https://www.iare.ac.in/?q=pages/placements-overview"
  },
  {
    id: "admin-7a",
    name: "Dr. V. Padmanabha Reddy",
    office: "Planning, Monitoring & Continuing Education (PMCE)",
    designation: "Dean - Planning, Monitoring & Continuing Education",
    role: "Institutional Planning, Academic Governance, Accreditation Oversight, Student Welfare",
    departmentUnit: "Institutional Planning",
    email: "dean-pmce@iare.ac.in",
    phone: "+91 99858 21466",
    extension: "115",
    location: "Administrative Block, Room 108",
    profileUrl: "https://www.iare.ac.in/?q=administration/planning-monitoring",
    sourceUrl: "https://www.iare.ac.in/?q=pages/governance-administration"
  },
  {
    id: "admin-7b",
    name: "Dr. P. Ashok Babu",
    office: "Internal Quality Assurance Centre (IQAC)",
    designation: "Dean - IQAC",
    role: "Quality Benchmarking, NAAC/NBA Compliance, Academic Audits",
    departmentUnit: "Quality Assurance",
    email: "dean-iqac@iare.ac.in",
    phone: "+91 99858 21466",
    extension: "116",
    location: "IQAC Cell, First Floor, Admin Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/iqac",
    sourceUrl: "https://www.iare.ac.in/?q=pages/iqac"
  },
  {
    id: "admin-8",
    name: "Dr. G. Srinivas",
    office: "Central Library & Information Centre",
    designation: "Librarian",
    role: "Central Library Management, IEEE Digital Access, Book Bank, NPTEL",
    departmentUnit: "Library Services",
    email: "library@iare.ac.in",
    phone: "+91 99858 21467",
    extension: "301",
    location: "Central Library Complex, 3rd Floor, C-Block",
    profileUrl: "https://www.iare.ac.in/?q=administration/library",
    sourceUrl: "https://www.iare.ac.in/?q=pages/library-facilities"
  },
  {
    id: "admin-9",
    name: "Mr. M. Praveen",
    office: "Transport Office",
    designation: "Transport Incharge",
    role: "College Bus Routes, Fleet Management across Twin Cities, Passes",
    departmentUnit: "Transport Operations",
    email: "transport@iare.ac.in",
    phone: "+91 99858 21468",
    extension: "401",
    location: "Transport Desk, Ground Floor, Gate 1",
    profileUrl: "https://www.iare.ac.in/?q=administration/transport",
    sourceUrl: "https://www.iare.ac.in/?q=pages/transportation"
  },
  {
    id: "admin-10",
    name: "Dr. K. Suresh",
    office: "Hostel Warden Office",
    designation: "Chief Warden",
    role: "Boy's & Girl's Hostels, Mess Quality, Room Allotments, Security",
    departmentUnit: "Hostel Administration",
    email: "hostel@iare.ac.in",
    phone: "+91 99858 21469",
    extension: "501",
    location: "Hostel Block A, Campus Entrance",
    profileUrl: "https://www.iare.ac.in/?q=administration/hostels",
    sourceUrl: "https://www.iare.ac.in/?q=pages/hostel-facilities"
  }
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: "doc-reg-r20",
    title: "Academic Regulations R20 (Autonomous)",
    type: "PDF",
    category: "Regulations",
    department: "Institution-Wide",
    chunksCount: 452,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_regulations_R20.pdf",
    fileSize: "4.8 MB",
    createdAt: "2024-01-10",
    updatedAt: "2024-08-15"
  },
  {
    id: "doc-reg-r22",
    title: "Academic Regulations R22 & CBCS Framework",
    type: "PDF",
    category: "Regulations",
    department: "Institution-Wide",
    chunksCount: 520,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_regulations_R22.pdf",
    fileSize: "5.2 MB",
    createdAt: "2024-02-14",
    updatedAt: "2024-09-01"
  },
  {
    id: "doc-acad-cal-2024-25",
    title: "Academic Calendar 2024-2025",
    type: "PDF",
    category: "Curriculum",
    department: "Institution-Wide",
    chunksCount: 88,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_calendar_2024_2025.pdf",
    fileSize: "1.2 MB",
    createdAt: "2024-07-01",
    updatedAt: "2024-07-01"
  },
  {
    id: "doc-placement-brochure",
    title: "Placement Brochure & Corporate Relations 2024-25",
    type: "PDF",
    category: "Placements",
    department: "Training & Placement",
    chunksCount: 310,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/placement_brochure_2024.pdf",
    fileSize: "6.4 MB",
    createdAt: "2024-06-15",
    updatedAt: "2024-08-10"
  },
  {
    id: "doc-admissions-guidelines",
    title: "Admissions Procedure, Eligibility & Fee Structure",
    type: "Web",
    category: "Admissions",
    department: "Admissions Office",
    chunksCount: 160,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/?q=pages/admissions-procedure",
    fileSize: "850 KB",
    createdAt: "2024-05-10",
    updatedAt: "2024-08-01"
  },
  {
    id: "doc-cse-scrape",
    title: "CSE Department Official Portal Scrape",
    type: "Web",
    category: "Department Info",
    department: "Computer Science and Engineering",
    chunksCount: 1204,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/?q=departments/cse",
    fileSize: "2.1 MB",
    createdAt: "2024-08-10",
    updatedAt: "2024-08-18"
  },
  {
    id: "doc-ece-scrape",
    title: "ECE Department Portal & Lab Facilities Scrape",
    type: "Web",
    category: "Department Info",
    department: "Electronics and Communication Engineering",
    chunksCount: 940,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/?q=departments/ece",
    fileSize: "1.8 MB",
    createdAt: "2024-08-10",
    updatedAt: "2024-08-18"
  },
  {
    id: "doc-aero-scrape",
    title: "Aeronautical Engineering Aerospace Labs Scrape",
    type: "Web",
    category: "Department Info",
    department: "Aeronautical Engineering",
    chunksCount: 780,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/?q=departments/aero",
    fileSize: "1.5 MB",
    createdAt: "2024-08-10",
    updatedAt: "2024-08-18"
  },
  {
    id: "doc-hostel-transport",
    title: "Hostel Facilities and Campus Transport Guide",
    type: "PDF",
    category: "Hostel",
    department: "Student Welfare",
    chunksCount: 220,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/hostel_transport_handbook.pdf",
    fileSize: "2.4 MB",
    createdAt: "2024-04-20",
    updatedAt: "2024-08-05"
  },
  {
    id: "doc-exam-evaluation",
    title: "Examination Manual & Evaluation Rules (SAMVIDHA)",
    type: "PDF",
    category: "Examination",
    department: "Examination Branch",
    chunksCount: 280,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/examination_manual_evaluation.pdf",
    fileSize: "3.1 MB",
    createdAt: "2024-03-12",
    updatedAt: "2024-08-01"
  },
  {
    id: "doc-inst-contact",
    title: "Official Campus Directory, Contact Information & Institutional Address",
    type: "Web",
    category: "General",
    department: "Institution-Wide",
    chunksCount: 1,
    status: "Indexed",
    sourceUrl: "https://www.iare.ac.in/?q=pages/contact-us",
    fileSize: "180 KB",
    createdAt: "2024-08-01",
    updatedAt: "2024-09-01"
  }
];

export const INITIAL_KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  // Academic Calendar
  {
    id: "chunk-acad-1",
    documentId: "doc-acad-cal-2024-25",
    documentTitle: "Academic Calendar 2024-2025",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_calendar_2024_2025.pdf",
    category: "Curriculum",
    pageNumber: 1,
    text: `IARE Academic Calendar for B.Tech Fall/Odd Semester 2024-25:
- August 26, 2024: Commencement of Classwork and Instruction for B.Tech III, V, and VII semesters.
- September 2, 2024: Labor Day / Institutional Holiday.
- October 14 - October 19, 2024: Continuous Internal Assessment Test - 1 (CIAT-1) for all undergraduate programs.
- October 21 - October 26, 2024: Dussehra / Autumn Vacation Break.
- November 27 - November 29, 2024: Mid-term review for major and minor projects.
- December 09 - December 14, 2024: Continuous Internal Assessment Test - 2 (CIAT-2) and Lab Internal Exams.
- December 16, 2024: Last day of instruction.
- December 18 - December 24, 2024: Practical Semester End Examinations (SEE).
- December 26, 2024 - January 10, 2025: Theory Semester End Examinations (SEE) conducted by Examination Cell.`
  },
  {
    id: "chunk-acad-2",
    documentId: "doc-acad-cal-2024-25",
    documentTitle: "Academic Calendar 2024-2025",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_calendar_2024_2025.pdf",
    category: "Curriculum",
    pageNumber: 2,
    text: `IARE Academic Calendar for B.Tech Even Semester 2024-25:
- January 13, 2025: Commencement of Classwork for Even Semesters (IV, VI, VIII).
- January 14 - January 16, 2025: Sankranti Vacation.
- March 10 - March 15, 2025: CIAT-1 Examinations.
- May 05 - May 10, 2025: CIAT-2 Examinations and Lab Viva.
- May 12, 2025: Last working day for instruction.
- May 14 - May 21, 2025: Semester End Practical Examinations.
- May 23 - June 07, 2025: Semester End Theory Regular & Supplementary Examinations.`
  },

  // Placements
  {
    id: "chunk-placement-1",
    documentId: "doc-placement-brochure",
    documentTitle: "Placement Brochure & Corporate Relations 2024-25",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/placement_brochure_2024.pdf",
    category: "Placements",
    department: "Training & Placement",
    pageNumber: 3,
    text: `IARE Training & Placement Cell (PAT Office) Overview:
- Head of Training and Placements: Mr. K. Ramu (placements@iare.ac.in).
- Placement Track Record: Over 85% eligible students placed across leading Tier-1 IT, Aerospace, Core Engineering, and Consulting companies.
- Highest Compensation Package: ₹36.00 LPA (Amazon & Palo Alto Networks).
- Average Compensation Package: ₹5.80 LPA.
- Total Offers in recent academic year: 1540+ placement offers.
- Top Recruiting Companies: Amazon, Microsoft, TCS Digital, Cognizant, Infosys, Wipro, Capgemini, Virtusa, Tech Mahindra, L&T Technology Services, Cyient, Hyundai Mobis, Collins Aerospace, Tata Advanced Systems (TASL), Hexaware, Accenture.`
  },
  {
    id: "chunk-placement-2",
    documentId: "doc-placement-brochure",
    documentTitle: "Placement Brochure & Corporate Relations 2024-25",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/placement_brochure_2024.pdf",
    category: "Placements",
    department: "Training & Placement",
    pageNumber: 5,
    text: `Pre-Placement Training & Eligibility Criteria:
- Minimum Academic Eligibility: Typically 60% or 6.5 CGPA throughout 10th, Intermediate, and B.Tech with no active backlogs for product companies.
- Specialized Training Modules: Competitive Coding in Python/Java/C++, Data Structures & Algorithms (DSA), System Design, Quantitative Aptitude, Technical Mock Interviews, Soft Skills & Group Discussion drills in language labs.`
  },

  // Admissions
  {
    id: "chunk-adm-1",
    documentId: "doc-admissions-guidelines",
    documentTitle: "Admissions Procedure, Eligibility & Fee Structure",
    sourceUrl: "https://www.iare.ac.in/?q=pages/admissions-procedure",
    category: "Admissions",
    pageNumber: 1,
    text: `IARE B.Tech Admission Procedure & Eligibility Criteria:
1. Category-A (Convenor Quota - 70% of total seats):
   - Candidates must qualify in TG EAMCET (Telangana State Engineering, Agriculture & Medical Common Entrance Test).
   - Minimum 45% aggregate in 10+2 (Intermediate) with Mathematics, Physics, and Chemistry (40% for reserved categories).
   - Seats allocated through TG EAMCET Centralized Web Counseling.
   - College Counseling Code: IARE.

2. Category-B (Management / NRI Quota - 30% of total seats):
   - Based on merit in JEE Main rank, TG EAMCET rank, or 10+2 PCM marks.
   - Notification issued on college portal (www.iare.ac.in) and registered online.

3. Lateral Entry (ECET):
   - Diploma / B.Sc Mathematics holders admitted directly into 2nd year (3rd semester) B.Tech under 10% supernumerary quota via TG ECET.`
  },
  {
    id: "chunk-adm-2",
    documentId: "doc-admissions-guidelines",
    documentTitle: "Admissions Procedure, Eligibility & Fee Structure",
    sourceUrl: "https://www.iare.ac.in/?q=pages/admissions-procedure",
    category: "Admissions",
    pageNumber: 2,
    text: `IARE Tuition Fees and Structure:
- B.Tech Tuition Fee: ₹1,05,000 to ₹1,15,000 per annum (subject to Telangana Admission and Fee Regulatory Committee - TAFRC guidelines).
- M.Tech Tuition Fee: ₹65,000 per annum.
- MBA Tuition Fee: ₹55,000 per annum.
- Special scholarship fee concessions are available for top EAMCET rankers (<5000 rank) and merit students.`
  },

  // Regulations & Attendance
  {
    id: "chunk-reg-1",
    documentId: "doc-reg-r20",
    documentTitle: "Academic Regulations R20 (Autonomous)",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_regulations_R20.pdf",
    category: "Regulations",
    pageNumber: 12,
    text: `Attendance Policy and Condonation Rules under Autonomous Regulations (R20/R22):
- Minimum Aggregate Attendance Required: A student must acquire a minimum of 75% aggregate attendance in all subjects registered for the semester to be eligible to appear for Semester End Examinations (SEE).
- Condonation of Shortage of Attendance: Condonation of attendance shortage between 65% and 75% on genuine medical grounds may be approved by the Principal upon recommendation of the HOD and production of valid medical certificate.
- Condonation Fee: A prescribed condonation fee must be remitted.
- Detention: Students having less than 65% aggregate attendance shall be detained in that semester and are NOT permitted to write the Semester End Examinations. They must repeat the semester in the subsequent academic year.`
  },
  {
    id: "chunk-reg-2",
    documentId: "doc-reg-r20",
    documentTitle: "Academic Regulations R20 (Autonomous)",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/academic_regulations_R20.pdf",
    category: "Regulations",
    pageNumber: 18,
    text: `Grading System, Credit Structure and Award of Degree:
- 10-Point Letter Grading Scale: O (Outstanding, 10), A+ (Excellent, 9), A (Very Good, 8), B+ (Good, 7), B (Above Average, 6), C (Average, 5), P (Pass, 4), F (Fail, 0), Ab (Absent, 0).
- Total B.Tech Credits: 160 Credits for 4-year degree; 120 Credits for Lateral Entry students.
- Cumulative Grade Point Average (CGPA) is calculated across all completed semesters.
- Award of Class:
  - First Class with Distinction: CGPA >= 7.5 (in first attempt with no backlogs).
  - First Class: 6.5 <= CGPA < 7.5.
  - Second Class: 5.5 <= CGPA < 6.5.
  - Pass Class: 5.0 <= CGPA < 5.5.`
  },

  // Central Library
  {
    id: "chunk-lib-1",
    documentId: "doc-hostel-transport",
    documentTitle: "Central Library & Information Centre",
    sourceUrl: "https://www.iare.ac.in/?q=pages/library-facilities",
    category: "General",
    pageNumber: 1,
    text: `IARE Central Library Details & Working Hours:
- Head Librarian: Dr. G. Srinivas (library@iare.ac.in).
- Location: 3rd Floor, C-Block (Spacious fully air-conditioned 1,200 sq. meter facility).
- Collection: Over 42,000+ volumes, 7,500+ titles, 150+ print national & international journals.
- Digital Library: 40 dedicated multimedia high-speed computer terminals with access to IEEE Xplore, ASME, ASCE, SpringerLink, Elsevier ScienceDirect, DELNET, and NPTEL video lecture repositories.
- Regular Working Hours: 8:00 AM to 7:00 PM on all working days.
- Examination / Finals Week Hours: Extended hours from 8:00 AM to 9:00 PM (Monday to Saturday) to facilitate student exam preparation.
- Borrowing Privileges: 4 books for UG students, 6 books for PG students for a loan period of 15 days with online renewal facility via SAMVIDHA.`
  },

  // Hostel & Transportation
  {
    id: "chunk-hostel-1",
    documentId: "doc-hostel-transport",
    documentTitle: "Hostel Facilities and Campus Transport Guide",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/hostel_transport_handbook.pdf",
    category: "Hostel",
    pageNumber: 2,
    text: `Hostel Accommodation and Facilities:
- Chief Warden: Dr. K. Suresh (hostel@iare.ac.in).
- Separate on-campus and near-campus hostels for Boys and Girls.
- Room Types: 2-sharing and 3-sharing spacious rooms with attached / shared restrooms, study desks, cupboards, and high-speed Wi-Fi.
- Mess: Hygienic south Indian & north Indian vegetarian and non-vegetarian food served under strict student mess committee supervision.
- Amenities: 24x7 power backup, RO purified drinking water, solar water heaters, indoor games room (Table Tennis, Carrom, Chess), gymnasium, and 24x7 security with CCTV surveillance and resident doctor visits.
- Annual Hostel Fee: Approximately ₹85,000 to ₹95,000 per year (including mess, accommodation, and electricity).`
  },
  {
    id: "chunk-trans-1",
    documentId: "doc-hostel-transport",
    documentTitle: "Hostel Facilities and Campus Transport Guide",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/hostel_transport_handbook.pdf",
    category: "General",
    pageNumber: 4,
    text: `Transportation & Bus Services:
- Transport Incharge: Mr. M. Praveen (transport@iare.ac.in).
- Fleet: Over 65+ college-owned deluxe buses operating across Hyderabad and Secunderabad.
- Routes Covered: Kukatpally, Miyapur, Secunderabad, KPHB, Dilsukhnagar, ECIL, Uppal, Mehdipatnam, Lingampally, Gachibowli, Ameerpet, Balanagar, Tarnaka, BHEL, and Medchal.
- Safety: GPS tracking enabled on all buses, monitored by transport cell, speed governors installed.
- Annual Bus Pass Fee: ₹28,000 to ₹34,000 depending upon the boarding distance and route.`
  },

  // Examination Cell & SAMVIDHA
  {
    id: "chunk-exam-1",
    documentId: "doc-exam-evaluation",
    documentTitle: "Examination Manual & Evaluation Rules (SAMVIDHA)",
    sourceUrl: "https://www.iare.ac.in/sites/default/files/examination_manual_evaluation.pdf",
    category: "Examination",
    pageNumber: 2,
    text: `Autonomous Examination System (SAMVIDHA Portal):
- Controller of Examinations (COE): Dr. Y. Mohana Roopa (coe@iare.ac.in).
- Additional Controller of Examinations (ACOE): Dr. K. Srinivas (acoe@iare.ac.in).
- Student Portal: SAMVIDHA (https://samvidha.iare.ac.in) for internal marks checking, timetable access, attendance tracking, fee payment, hall ticket download, and semester result verification.
- Password Reset: Students can reset SAMVIDHA portal password using registered mobile OTP or contacting the IT Support Helpdesk (Room 106, C-Block / itsupport@iare.ac.in).
- Revaluation Procedure: Application for recounting/revaluation must be submitted through SAMVIDHA portal within 10 days of result announcement on payment of prescribed revaluation fee per subject.`
  },

  // Aeronautical Wind Tunnels & Research Labs
  {
    id: "chunk-aero-lab-1",
    documentId: "doc-aero-scrape",
    documentTitle: "Aeronautical Engineering Aerospace Labs Scrape",
    sourceUrl: "https://www.iare.ac.in/?q=departments/aero",
    category: "Department Info",
    department: "Aeronautical Engineering",
    pageNumber: 1,
    text: `Aeronautical Engineering Department Facilities and Research Labs:
- Head of Department: Dr. P. K. Dash (hod-ae@iare.ac.in).
- Aerospace Labs:
  1. Low Speed Wind Tunnel (Subsonic Aerodynamics Lab with 6-component balance).
  2. Supersonic Wind Tunnel (Mach 2.0 blowdown test facility).
  3. Aircraft Structures & Structural Testing Lab.
  4. Propulsion & Rocket Combustion Testing Rig.
  5. Avionics & Flight Simulator Lab with Cessna 172 Glass Cockpit simulator.
  6. Drone and UAV Flight Control Development Lab (Aeromodelling Club).
  7. Center for Composite Materials research.`
  },

  // CSE & AI Labs
  {
    id: "chunk-cse-lab-1",
    documentId: "doc-cse-scrape",
    documentTitle: "CSE Department Official Portal Scrape",
    sourceUrl: "https://www.iare.ac.in/?q=departments/cse",
    category: "Department Info",
    department: "Computer Science and Engineering",
    pageNumber: 1,
    text: `Computer Science and Engineering Laboratories:
- HOD: Dr. P. Ravindra (hod-cse@iare.ac.in), Deputy Head: Dr. C. Raghavendra.
- Computing Infrastructure: 1500+ Intel Core i7 / Xeon high-end workstations connected on 10 Gbps fiber backbone.
- Center of Excellence in Artificial Intelligence & Deep Learning (NVIDIA DGX GPU Workstation).
- Cloud Computing & Virtualization Lab (VMware & AWS Academy).
- Mobile Application Development & IoT Innovation Lab.
- Open Source & Cyber Security Research Laboratory.
- 24x7 Competitive Coding Arena.`
  },

  // Faculty Cadres & Department-wise Breakdown
  {
    id: "chunk-faculty-cadre-summary",
    documentId: "doc-faculty-directory",
    documentTitle: "IARE Faculty Cadres, Strength & Designation Breakdown",
    sourceUrl: "https://www.iare.ac.in/?q=departments",
    category: "Department Info",
    pageNumber: 1,
    text: `IARE Institutional Faculty Cadres & Department Roster Overview:
Total Academic Faculty: 302 across 11 Academic Departments.
Cadre Composition:
- Professors: 39 (Senior Chairs, HODs, Division Heads, Research Coordinators)
- Associate Professors: 76 (Senior Faculty, Deputy Heads, PG Mentors)
- Assistant Professors: 187 (Core Undergraduate Faculty, Lab Mentors, Project Guides)

Department-wise Cadre Breakdown:
1. Computer Science & Engineering (CSE): 42 Faculty (6 Professors, 12 Associate Professors, 24 Assistant Professors)
   - HOD: Dr. Ambati Rama Mohan Reddy (Prof & Head), Deputy Head: Dr. M. Lakshmi Prasad (Assoc Prof)
   - Professors: Dr. Ambati Rama Mohan Reddy, Dr. P. Ravindra, Dr. N. Chandrashekar Reddy, Dr. M. Madhu Bala
   - Associate Professors: Dr. M. Lakshmi Prasad, Dr. K. Suresh Babu, Dr. P. Dileep Kumar
   - Assistant Professors: Dr. K. Laxminarayanamma, Mr. Ch. Suresh Kumar, Ms. B. Padmavathi
2. CSE (AI & ML): 28 Faculty (3 Professors, 7 Associate Professors, 18 Assistant Professors)
   - HOD: Dr. M. Nagaraju (Assoc Prof & Head), Deputy Head: Dr. P. Naga Lakshmi Devi (Asst Prof)
   - Professors: Dr. K. Viswanath, Dr. G. S. Rao, Dr. B. Polaiah
   - Associate Professors: Dr. M. Nagaraju, Dr. B. Kiran Kumar
   - Assistant Professors: Dr. P. Naga Lakshmi Devi, Mr. K. Praveen Kumar, Ms. T. Sirisha, Ms. Shilpa
3. CSE (Data Science): 26 Faculty (3 Professors, 6 Associate Professors, 17 Assistant Professors)
   - HOD: Dr. Sajja Suneel (Prof & Head), Deputy Head: Dr. V. Rajesh (Assoc Prof)
   - Professors: Dr. Sajja Suneel, Dr. Ramu G
   - Associate Professors: Dr. V. Rajesh, Dr. M. Sravan Kumar
   - Assistant Professors: Ms. D. Anusha, Mr. K. Sai Prasad
4. Information Technology (IT): 22 Faculty (3 Professors, 5 Associate Professors, 14 Assistant Professors)
   - HOD: Dr. M. Purushotham Reddy (Prof & Head), Deputy Head: Ms. C. S. L. Vijaya Durga (Asst Prof)
   - Professors: Dr. M. Purushotham Reddy, Dr. K. Srinivas Rao
   - Associate Professors: Dr. G. Anil Kumar
   - Assistant Professors: Ms. C. S. L. Vijaya Durga, Mr. P. Ravi Kiran
5. Electronics & Communication Engineering (ECE): 38 Faculty (5 Professors, 10 Associate Professors, 23 Assistant Professors)
   - HOD: Dr. Prashant Bachanna (Assoc Prof & Head), Deputy Head: Dr. V. Siva Nagaraju (Prof)
   - Professors: Dr. S. China Venkateswarlu, Dr. V. Siva Nagaraju, Dr. G. Ramana Murthy
   - Associate Professors: Dr. Prashant Bachanna, Dr. P. Ashok Kumar
   - Assistant Professors: Mr. G. Nagendra Kumar, Ms. L. Shruthi
6. Electrical & Electronics Engineering (EEE): 24 Faculty (3 Professors, 6 Associate Professors, 15 Assistant Professors)
   - HOD: Dr. K. Lingaswamy (Prof & Head), Deputy Head: Dr. B. Navothna (Assoc Prof)
   - Professors: Dr. K. Lingaswamy, Dr. P. Sridhar
   - Associate Professors: Dr. B. Navothna
   - Assistant Professors: Mr. P. Shiva Kumar, Ms. K. Aruna
7. Mechanical Engineering (ME): 25 Faculty (3 Professors, 6 Associate Professors, 16 Assistant Professors)
   - HOD: Dr. G. Hima Bindu (Prof & Head), Deputy Head: Dr. C. Labesh Kumar (Prof)
   - Professors: Dr. G. Hima Bindu, Dr. C. Labesh Kumar
   - Associate Professors: Dr. G. V. R. Seshagiri Rao
   - Assistant Professors: Mr. M. Sunil Kumar, Mr. B. Praveen
8. Civil Engineering (CE): 18 Faculty (2 Professors, 4 Associate Professors, 12 Assistant Professors)
   - HOD: Dr. N Sri Ramya (Asst Prof & Head), Deputy Head: Mr. K Anand Goud (Asst Prof & Deputy Head)
   - Professors: Dr. Venu Malagavelli, Dr. J. S. R. Prasad
   - Associate Professors: Dr. R Ramya Swetha, Dr. Vemula Anand Reddy
   - Assistant Professors: Dr. N Sri Ramya, Mr. K Anand Goud, Mr. G. Gopala Krishna, Ms. K. Swathi
9. Aeronautical Engineering (AE): 22 Faculty (3 Professors, 5 Associate Professors, 14 Assistant Professors)
   - HOD: Dr. Ch. Sandeep (Prof & Head), Deputy Head: Dr. G. Sravanthi (Assoc Prof)
   - Professors: Dr. Ch. Sandeep, Dr. P. K. Dash
   - Associate Professors: Dr. G. Sravanthi
   - Assistant Professors: Mr. G. Satyanarayana, Ms. P. Divya
10. Master of Business Administration (MBA): 12 Faculty (2 Professors, 3 Associate Professors, 7 Assistant Professors)
    - HOD: Dr. Vara Lakshmi Thavva (Prof & Head), Deputy Head: Dr. K. Madhusudhan (Assoc Prof)
    - Professors: Dr. Vara Lakshmi Thavva, Dr. K. Srinivasa Rao
    - Associate Professors: Dr. K. Madhusudhan
    - Assistant Professors: Ms. P. Bindu Madhavi
11. Humanities and Sciences (H&S): 45 Faculty (6 Professors, 12 Associate Professors, 27 Assistant Professors)
    - HOD: Dr. M. Anita (Prof & Head), Deputy Head: Dr. B. Venkateswara Rao (Prof)
    - Professors: Dr. M. Anita (Maths), Dr. B. Venkateswara Rao (Physics), Dr. K. Hari Prasad (Chemistry)
    - Associate Professors: Dr. P. S. S. N. Sarma
    - Assistant Professors: Mr. M. Ramesh, Ms. P. Swapna`
  },
  {
    id: "chunk-fac-shilpa",
    documentId: "doc-faculty-directory",
    documentTitle: "Faculty Profile: Ms. Shilpa (Assistant Professor, CSE AI&ML)",
    sourceUrl: "https://www.iare.ac.in/?q=departments/aiml/faculty",
    category: "Faculty Profile",
    department: "Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
    pageNumber: 1,
    text: `IARE Verified Academic Faculty Profile: Ms. Shilpa
- Name: Ms. Shilpa
- Designation: Assistant Professor
- Department: Department of Computer Science & Engineering (Artificial Intelligence and Machine Learning) (CSE-AIML)
- Email: shilpa@iare.ac.in
- Phone: +91 98488 55667
- Campus Cabin: Room 309, D-Block, AI Excellence Centre
- Academic Qualifications: M.Tech in Computer Science and Engineering (Visvesvaraya Technological University - VTU, 2022), B.Tech in CSE (VTU, 2020), Pursuing Ph.D. in Computer Science and Engineering from Visvesvaraya Technological University (VTU)
- Cumulative Experience: 3+ years teaching and research experience (1 Year 2 Months at IARE)
- Core Specialization: Machine Learning, 5G mmWave Network RF-EMF Exposure Modeling, Soft Computing, Deep Learning
- Active Research Interests: Machine Learning Algorithms, mmWave 5G Network Modeling, RF-EMF Exposure Prediction, Soft Computing & AI Systems
- Scholarly Publications: "ML-Based Modeling and Prediction of RF-EMF Exposure in mmWave 5G Networks for Enhanced Urban Deployment" (2025), and 3+ indexed conference/journal research papers
- Departmental & Institutional Roles: Member of Department Level Committees for AIML, Member of Games & Sports Committee (AIML)
- Official Faculty Webpage: https://www.iare.ac.in/?q=departments/aiml/faculty`
  },
  {
    id: "chunk-fac-polaiah",
    documentId: "doc-faculty-directory",
    documentTitle: "Faculty Profile: Dr. B. Polaiah (Professor, CSE AI&ML)",
    sourceUrl: "https://www.iare.ac.in/?q=departments/aiml/faculty",
    category: "Faculty Profile",
    department: "Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
    pageNumber: 1,
    text: `IARE Verified Academic Faculty Profile: Dr. B. Polaiah
- Name: Dr. B. Polaiah
- Designation: Professor
- Department: Department of Computer Science & Engineering (Artificial Intelligence and Machine Learning) (CSE-AIML)
- Faculty ID: IARE10963 | AICTE ID: 1-9457812904 | JNTUH ID: 7615-160218-124508
- Email: b.polaiah@iare.ac.in
- Phone: +91 94402 78822
- Campus Cabin: Room 303-B, D-Block, AI Excellence Centre, IARE Campus
- Academic Qualifications: Ph.D in Computer Science & Engineering (JNTU Anantapur, 2011), M.Tech in CSE (Annamalai University, 2005), B.Tech in CSE (JNTU Hyderabad, 2002)
- Teaching & Research Experience: 21+ Years cumulative experience (4 Years 4 Months at IARE)
- Core Specialization: Digital Image Processing, Morphological Image Processing, Deep Learning, Computer Vision
- Research Interests: Morphological Image Processing, Deep Learning Architectures, Pattern Recognition & Medical Imaging, Computer Vision Applications
- Scholarly Publications: 35+ peer-reviewed papers in IEEE, Scopus, and Springer indexed journals | 3 published patents
- Official Profile Link: https://www.iare.ac.in/?q=departments/aiml/faculty`
  },
  {
    id: "chunk-dept-civil-hod",
    documentId: "doc-departments",
    documentTitle: "Department of Civil Engineering (CE) - HOD & Department Overview",
    sourceUrl: "https://www.iare.ac.in/?q=departmentlist/32",
    category: "Department & HOD",
    department: "Civil Engineering",
    pageNumber: 1,
    text: `Department of Civil Engineering (CE) at IARE - Head of Department (HOD) & Administration:
- Head of Department (HOD): Dr. N. Sri Ramya
- HOD Designation: Assistant Professor & Head
- Official Email: n.sriramya@iare.ac.in (Department Email: hod-ce@iare.ac.in) | Phone: +91 99893 38686
- Office Location: Room 112, A-Block, Civil Block, IARE Campus
- Deputy Head of Department: Mr. K. Anand Goud (Assistant Professor & Deputy Head)
- Academic Degrees: B.Tech Civil Engineering (Intake: 60 seats), M.Tech Structural Engineering
- Faculty Cadre Strength: 18 Total Faculty (2 Professors, 4 Associate Professors, 12 Assistant Professors)
- Key Faculty Members:
  * Professors: Dr. Venu Malagavelli (Ph.D, 22 yrs exp, High-Performance Concrete), Dr. J. S. R. Prasad (Ph.D, 23 yrs exp, Structural Engineering)
  * Associate Professors: Dr. R. Ramya Swetha (Ph.D, 18 yrs exp, Earthquake Engineering & Smart Concrete), Dr. Vemula Anand Reddy (Ph.D, 16 yrs exp, Seismic Analysis)
  * Assistant Professor & Head: Dr. N. Sri Ramya (Ph.D, 12 yrs exp, Fluid Mechanics & Hydraulics)
  * Assistant Professor & Deputy Head: Mr. K. Anand Goud (M.Tech, 14 yrs exp, Concrete Technology)
  * Assistant Professors: Mr. G. Gopala Krishna, Ms. K. Swathi
- Specialized Laboratories: Concrete Technology Lab, Strength of Materials Lab, Surveying & Geomatics Lab, Geotechnical Engineering Lab, Fluid Mechanics & Hydraulics Lab, Computer-Aided Civil Design (CAD) Lab.
- Official Department Webpage: https://www.iare.ac.in/?q=departmentlist/32`
  },
  {
    id: "chunk-fac-sriramya",
    documentId: "doc-faculty-directory",
    documentTitle: "Faculty Profile: Dr. N. Sri Ramya (Assistant Professor & Head, Civil Engineering)",
    sourceUrl: "https://www.iare.ac.in/?q=departmentlist/32",
    category: "Faculty Profile",
    department: "Civil Engineering",
    pageNumber: 1,
    text: `IARE Verified Academic Faculty Profile: Dr. N. Sri Ramya
- Name: Dr. N Sri Ramya
- Designation: Assistant Professor & Head
- Role: Head of Department (Civil Engineering)
- Department: Department of Civil Engineering (CE)
- Email: n.sriramya@iare.ac.in
- Phone: +91 99893 38686
- Office / Cabin: Room 112, A-Block, Civil Block, IARE Campus
- Academic Qualifications: Ph.D in Civil Engineering, M.Tech, B.Tech (JNTUH, 2012)
- Total Experience: 12+ Years teaching and research experience (8+ Years at IARE)
- Core Specialization: Fluid Mechanics, Hydraulics, Spillways, CFD Water Resource Analysis, Mechanics of Advanced Materials
- Research Interests: CFD Analysis of Flow Over Stepped Spillways, Dam Break Risk Analysis, Optimizing Hydraulic Performance in Irrigation, Mechanics of Advanced Construction Materials
- Publications & Patents: 16+ research publications in peer-reviewed journals and conferences | 1 patent
- Official Portal: https://www.iare.ac.in/?q=departmentlist/32`
  },
  {
    id: "chunk-fac-anandgoud",
    documentId: "doc-faculty-directory",
    documentTitle: "Faculty Profile: Mr. K. Anand Goud (Assistant Professor & Deputy Head, Civil Engineering)",
    sourceUrl: "https://www.iare.ac.in/?q=departmentlist/32",
    category: "Faculty Profile",
    department: "Civil Engineering",
    pageNumber: 1,
    text: `IARE Verified Academic Faculty Profile: Mr. K. Anand Goud
- Name: Mr. K Anand Goud
- Designation: Assistant Professor & Deputy Head
- Role: Deputy Head of Department (Civil Engineering)
- Department: Department of Civil Engineering (CE)
- Email: k.anandgoud@iare.ac.in
- Phone: +91 99893 38686
- Office / Cabin: Room 114, A-Block, Civil Block, IARE Campus
- Academic Qualifications: M.Tech in Structural Engineering (JNTUH, 2016), B.Tech (JNTUH, 2014), Pursuing Ph.D (NIT Warangal)
- Experience: 13 Years 6 Months total experience (9 Years 8 Months at IARE)
- Core Specialization: Structural Engineering, Concrete Technology, Finite Element Analysis
- Research Interests: Concrete Technology, Seismic Structural Design, Non-Destructive Testing of Concrete Structures
- Publications & Patents: 12+ research papers | 1 patent
- Official Portal: https://www.iare.ac.in/?q=departmentlist/32`
  },
  {
    id: "chunk-fac-venumalagavelli",
    documentId: "doc-faculty-directory",
    documentTitle: "Faculty Profile: Dr. Venu Malagavelli (Professor, Civil Engineering)",
    sourceUrl: "https://www.iare.ac.in/?q=departmentlist/32",
    category: "Faculty Profile",
    department: "Civil Engineering",
    pageNumber: 1,
    text: `IARE Verified Academic Faculty Profile: Dr. Venu Malagavelli
- Name: Dr. Venu Malagavelli
- Designation: Professor & Dean (Center for Innovation and Sustainable Development)
- Department: Department of Civil Engineering (CE)
- Email: venu@iare.ac.in
- Phone: +91 99858 21458
- Office / Cabin: Room 111, A-Block, Civil Engineering Wing, IARE Campus
- Academic Qualifications: Ph.D (BITS Pilani, 2014), M.E. in Structural Engineering (BITS Pilani, 2004), B.Tech (JNTUH, 2001)
- Total Experience: 22+ Years of teaching, research, and administrative leadership (7+ Years at IARE)
- Core Specialization: High-Performance Concrete, Geopolymer Concrete, Fiber-Reinforced Concrete, Sustainable Materials
- Research & Publications: 42+ refereed research papers in international journals (cited over 230 times) | 3 published patents
- Memberships: Life Member of IEI, ISTE, IIBE, ICI, IAENG
- Official Portal: https://www.iare.ac.in/?q=departmentlist/32`
  },
  {
    id: "chunk-inst-contact",
    documentId: "doc-inst-contact",
    documentTitle: "Official Campus Directory, Contact Information & Institutional Address",
    sourceUrl: "https://www.iare.ac.in/?q=pages/contact-us",
    category: "General",
    department: "Institution-Wide",
    pageNumber: 1,
    text: `Institute of Aeronautical Engineering (IARE Autonomous) Campus & Contact Directory:
- Official College Name: Institute of Aeronautical Engineering (Autonomous)
- Affiliation & Approvals: Affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH), Approved by AICTE, Accredited by NAAC with 'A+' Grade, NBA Accredited.
- Campus Address: Dundigal, Gandimaisamma Mandal, Medchal-Malkajgiri District, Hyderabad - 500043, Telangana, India.
- Official Website: https://www.iare.ac.in
- Central Telephone: +91 99858 21446, 08418-257181 / 257182
- Central Email: principal@iare.ac.in
- TS EAMCET / ECET / ICET Code: IARE
- Principal: Dr. L. V. Narasimha Prasad (principal@iare.ac.in, +91 99858 21446, Principal Office, Main Block)
- Dean of Academic Affairs & Vice Principal: Dr. G. Chandra Sekhar (deancourses@iare.ac.in, Academic Section)
- Controller of Examinations (COE): Dr. D. Shobha Rani (coe@iare.ac.in, Examination Branch)
- Admissions Cell: admissions@iare.ac.in | +91 99858 21446 / +91 99858 21460 (Ground Floor, Administrative Block)
- Placement & Training (PAT Cell): Dr. M. Pala Prasad Reddy (placements@iare.ac.in, 2nd Floor, C-Block)
- Central Library: Dr. G. Srinivas (library@iare.ac.in | Ext: 301, 3rd Floor, C-Block)
- Hostel Office: Dr. K. Suresh, Chief Warden (hostel@iare.ac.in, Residential Wing)
- Transport Section: Mr. M. Praveen, Transport Incharge (transport@iare.ac.in | +91 99858 21468)`
  }
];
