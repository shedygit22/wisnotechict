/**
 * University of Lagos — Student Registration Portal
 * Shared mock data + types used across the portal frontend.
 * Everything here is illustrative demo content.
 */

export const PORTAL = {
  university: "University of Lagos",
  shortName: "UNILAG",
  portalName: "Student Registration Portal",
  address: "Akoka, Yaba, Lagos, Nigeria",
  session: "2025/2026",
  currentSemester: "Second" as const,
  currentLevel: "400",
  email: "info@unilag.edu.ng",
  phone: "+234 1 236 0790",
  supportEmail: "ict-support@unilag.edu.ng",
} as const;

export type Gender = "Male" | "Female";
export type Semester = "First" | "Second";

export interface Student {
  matricNumber: string;
  firstName: string;
  lastName: string;
  middleName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  nationality: string;
  stateOfOrigin: string;
  address: string;
  faculty: string;
  department: string;
  programme: string;
  level: string;
  mode: "Full-Time" | "Part-Time" | "Sandwich";
  admissionYear: string;
  session: string;
  semester: Semester;
  cgpa: number;
  nextOfKinName: string;
  nextOfKinPhone: string;
  nextOfKinRelation: string;
  profilePhoto?: string;
}

export const FACULTIES: { faculty: string; departments: string[] }[] = [
  {
    faculty: "Faculty of Engineering",
    departments: [
      "Computer Engineering",
      "Electrical / Electronic Engineering",
      "Mechanical Engineering",
      "Civil & Environmental Engineering",
      "Systems Engineering",
      "Metallurgical & Materials Engineering",
      "Surveying & Geoinformatics",
    ],
  },
  {
    faculty: "Faculty of Science",
    departments: [
      "Computer Science",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biological Sciences",
      "Geology",
    ],
  },
  {
    faculty: "Faculty of Arts",
    departments: ["English", "History", "Philosophy", "Creative Arts", "European Languages"],
  },
  {
    faculty: "Faculty of Social Sciences",
    departments: ["Economics", "Political Science", "Sociology", "Psychology", "Geography"],
  },
  {
    faculty: "Faculty of Education",
    departments: ["Science & Technical Education", "Arts & Social Science Education", "Educational Administration"],
  },
  {
    faculty: "Faculty of Law",
    departments: ["Law"],
  },
  {
    faculty: "Faculty of Management Sciences",
    departments: ["Accounting", "Business Administration", "Actuarial Science", "Industrial Relations"],
  },
  {
    faculty: "College of Medicine",
    departments: ["Medicine & Surgery", "Nursing", "Physiology", "Anatomy", "Medical Laboratory Science"],
  },
];

/** Demo student used for the dashboard once logged in. */
export const DEMO_STUDENT: Student = {
  matricNumber: "180405012",
  firstName: "Adaeze",
  lastName: "Okonkwo",
  middleName: "Chidinma",
  email: "adaeze.okonkwo@live.com",
  phone: "+234 803 555 0182",
  gender: "Female",
  dateOfBirth: "2001-04-14",
  nationality: "Nigerian",
  stateOfOrigin: "Anambra",
  address: "14 Bode Thomas Street, Surulere, Lagos",
  faculty: "Faculty of Engineering",
  department: "Computer Engineering",
  programme: "B.Eng. Computer Engineering",
  level: "400",
  mode: "Full-Time",
  admissionYear: "2021",
  session: "2025/2026",
  semester: "Second",
  cgpa: 4.42,
  nextOfKinName: "Emeka Okonkwo",
  nextOfKinPhone: "+234 805 222 9137",
  nextOfKinRelation: "Father",
};

export interface Course {
  code: string;
  title: string;
  units: number;
  semester: Semester;
  lecturer: string;
  status: "Core" | "Elective";
}

export const AVAILABLE_COURSES: Course[] = [
  { code: "CVE 401", title: "Structural Analysis III", units: 3, semester: "Second", lecturer: "Dr. A. Balogun", status: "Core" },
  { code: "CVE 403", title: "Geotechnical Engineering II", units: 3, semester: "Second", lecturer: "Prof. N. Eze", status: "Core" },
  { code: "CVE 405", title: "Hydraulics II", units: 2, semester: "Second", lecturer: "Dr. K. Adeyemi", status: "Core" },
  { code: "CVE 407", title: "Highway Engineering", units: 2, semester: "Second", lecturer: "Engr. T. Bello", status: "Core" },
  { code: "CVE 409", title: "Engineering Economics", units: 2, semester: "Second", lecturer: "Dr. F. Okafor", status: "Core" },
  { code: "CVE 411", title: "Environmental Engineering", units: 2, semester: "Second", lecturer: "Prof. S. Danjuma", status: "Core" },
  { code: "CVE 499", title: "Final Year Project I", units: 4, semester: "Second", lecturer: "Dr. A. Balogun", status: "Core" },
  { code: "CVE 413", title: "Water Resources Engineering", units: 2, semester: "Second", lecturer: "Dr. K. Adeyemi", status: "Elective" },
  { code: "CVE 415", title: "Transportation Planning", units: 2, semester: "Second", lecturer: "Engr. T. Bello", status: "Elective" },
  { code: "CVE 417", title: "Foundation Engineering", units: 2, semester: "Second", lecturer: "Prof. N. Eze", status: "Elective" },
];

export interface ResultRow {
  code: string;
  title: string;
  units: number;
  score: number;
  grade: string;
  points: number;
}

export interface SemesterResult {
  id: string;
  semester: Semester;
  level: string;
  session: string;
  rows: ResultRow[];
  gpa: number;
}

export const RESULTS: SemesterResult[] = [
  {
    id: "2024-first",
    semester: "First",
    level: "300",
    session: "2023/2024",
    gpa: 4.25,
    rows: [
      { code: "CVE 301", title: "Structural Analysis II", units: 3, score: 78, grade: "A", points: 5 },
      { code: "CVE 303", title: "Soil Mechanics I", units: 3, score: 71, grade: "B", points: 4 },
      { code: "CVE 305", title: "Fluid Mechanics", units: 3, score: 66, grade: "C", points: 3 },
      { code: "CVE 307", title: "Engineering Mathematics IV", units: 3, score: 82, grade: "A", points: 5 },
      { code: "CVE 309", title: "Surveying II", units: 2, score: 74, grade: "B", points: 4 },
      { code: "CVE 311", title: "Materials Science", units: 2, score: 69, grade: "C", points: 3 },
    ],
  },
  {
    id: "2024-second",
    semester: "Second",
    level: "300",
    session: "2023/2024",
    gpa: 4.06,
    rows: [
      { code: "CVE 302", title: "Structural Analysis III", units: 3, score: 75, grade: "B", points: 4 },
      { code: "CVE 304", title: "Geotechnical Engineering I", units: 3, score: 70, grade: "B", points: 4 },
      { code: "CVE 306", title: "Hydraulics I", units: 2, score: 61, grade: "C", points: 3 },
      { code: "CVE 308", title: "Engineering Mathematics V", units: 3, score: 80, grade: "A", points: 5 },
      { code: "CVE 310", title: "Theory of Structures", units: 2, score: 66, grade: "C", points: 3 },
      { code: "CVE 312", title: "Computer Programming", units: 2, score: 85, grade: "A", points: 5 },
    ],
  },
  {
    id: "2025-first",
    semester: "First",
    level: "400",
    session: "2024/2025",
    gpa: 4.42,
    rows: [
      { code: "CVE 401", title: "Structural Analysis IV", units: 3, score: 84, grade: "A", points: 5 },
      { code: "CVE 403", title: "Geotechnical Engineering II", units: 3, score: 72, grade: "B", points: 4 },
      { code: "CVE 405", title: "Hydraulics II", units: 2, score: 68, grade: "C", points: 3 },
      { code: "CVE 407", title: "Highway Engineering", units: 2, score: 76, grade: "B", points: 4 },
      { code: "CVE 409", title: "Engineering Economics", units: 2, score: 81, grade: "A", points: 5 },
      { code: "CVE 411", title: "Environmental Engineering", units: 2, score: 79, grade: "B", points: 4 },
    ],
  },
];

export const GRADE_LEGEND = [
  { grade: "A", range: "70 – 100", points: 5, meaning: "Excellent" },
  { grade: "B", range: "60 – 69", points: 4, meaning: "Very Good" },
  { grade: "C", range: "50 – 59", points: 3, meaning: "Good" },
  { grade: "D", range: "45 – 49", points: 2, meaning: "Fair" },
  { grade: "E", range: "40 – 44", points: 1, meaning: "Pass" },
  { grade: "F", range: "0 – 39", points: 0, meaning: "Fail" },
];

export interface FeeItem {
  title: string;
  amount: number;
  category: "Tuition" | "Acceptance" | "Other";
}

export const FEE_ITEMS: FeeItem[] = [
  { title: "Tuition Fee", amount: 84500, category: "Tuition" },
  { title: "Departmental & Faculty Levy", amount: 15000, category: "Tuition" },
  { title: "Library & ICT Charges", amount: 12000, category: "Other" },
  { title: "Examination Fee", amount: 8500, category: "Other" },
  { title: "Sports & Recreation", amount: 5000, category: "Other" },
  { title: "Student Union Dues", amount: 3000, category: "Other" },
];

export interface Payment {
  id: string;
  date: string;
  reference: string;
  amount: number;
  status: "Successful" | "Pending" | "Failed";
  method: "Card" | "Bank Transfer" | "POS";
}

export const PAYMENTS: Payment[] = [
  {
    id: "pay-001",
    date: "2025-09-18",
    reference: "UNILAG/2025/1180245",
    amount: 100000,
    status: "Successful",
    method: "Card",
  },
  {
    id: "pay-002",
    date: "2024-02-06",
    reference: "UNILAG/2024/0925517",
    amount: 100000,
    status: "Successful",
    method: "Bank Transfer",
  },
];

export interface TimetableEntry {
  day: string;
  start: string;
  end: string;
  course: string;
  venue: string;
}

export const TIMETABLE: TimetableEntry[] = [
  { day: "Monday", start: "08:00", end: "10:00", course: "CVE 401 — Structural Analysis III", venue: "ELT 204" },
  { day: "Monday", start: "12:00", end: "13:00", course: "CVE 407 — Highway Engineering", venue: "ENG 118" },
  { day: "Tuesday", start: "10:00", end: "12:00", course: "CVE 403 — Geotechnical Eng. II", venue: "ELT 210" },
  { day: "Tuesday", start: "14:00", end: "16:00", course: "CVE 405 — Hydraulics II (Lab)", venue: "Fluid Lab" },
  { day: "Wednesday", start: "09:00", end: "11:00", course: "CVE 409 — Engineering Economics", venue: "ENG 205" },
  { day: "Wednesday", start: "13:00", end: "15:00", course: "CVE 499 — Final Year Project I", venue: "Project Lab" },
  { day: "Thursday", start: "08:00", end: "10:00", course: "CVE 411 — Environmental Eng.", venue: "ENG 112" },
  { day: "Thursday", start: "11:00", end: "13:00", course: "CVE 413 — Water Resources Eng.", venue: "ELT 204" },
  { day: "Friday", start: "10:00", end: "12:00", course: "CVE 415 — Transportation Planning", venue: "ENG 119" },
];

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  tag: "Academic" | "Finance" | "ICT" | "Examination";
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "Second Semester Course Registration Now Open",
    body: "Registration for the 2025/2026 second semester runs from 10th to 28th November. Complete your course registration before the deadline to avoid late registration penalties.",
    date: "2025-11-10",
    tag: "Academic",
  },
  {
    id: "ann-2",
    title: "School Fees Payment Deadline Approaching",
    body: "All returning students must settle outstanding fees by 30th November 2025. Payments can be made via the portal, bank transfer or POS.",
    date: "2025-11-08",
    tag: "Finance",
  },
  {
    id: "ann-3",
    title: "Scheduled ICT Maintenance",
    body: "The portal will be unavailable on 22nd November from 11:00 PM to 2:00 AM for scheduled system maintenance. We apologise for any inconvenience.",
    date: "2025-11-05",
    tag: "ICT",
  },
];

export interface PortalDocument {
  id: string;
  title: string;
  type: "PDF" | "Image";
  size: string;
  date: string;
  category: "Admission" | "Academic" | "Finance";
}

export const DOCUMENTS: PortalDocument[] = [
  { id: "doc-1", title: "Admission Letter", type: "PDF", size: "248 KB", date: "2021-10-12", category: "Admission" },
  { id: "doc-2", title: "Student ID Card", type: "Image", size: "1.2 MB", date: "2021-10-20", category: "Academic" },
  { id: "doc-3", title: "Fee Payment Receipt — Session 2024/2025", type: "PDF", size: "96 KB", date: "2024-02-06", category: "Finance" },
  { id: "doc-4", title: "Course Registration Slip — 300 Level", type: "PDF", size: "134 KB", date: "2024-03-02", category: "Academic" },
  { id: "doc-5", title: "Result Slip — First Semester 2024/2025", type: "PDF", size: "178 KB", date: "2025-04-18", category: "Academic" },
];

export function getStudentByMatric(matricNumber: string): Student {
  return { ...DEMO_STUDENT, matricNumber: matricNumber || DEMO_STUDENT.matricNumber };
}

export function totalFee(): number {
  return FEE_ITEMS.reduce((sum, item) => sum + item.amount, 0);
}

export function totalPaid(): number {
  return PAYMENTS.filter((p) => p.status === "Successful").reduce((sum, p) => sum + p.amount, 0);
}

export function outstandingFee(): number {
  return Math.max(totalFee() - totalPaid(), 0);
}

export function formatNaira(value: number): string {
  return `₦${value.toLocaleString("en-NG")}`;
}

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}