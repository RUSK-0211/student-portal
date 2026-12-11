// ===== ドメインモデル(画面で使う形) =====

export type Me = {
  id: string;
  name: string;
  studentNo: string;
  school: string;
  department: string;
};

export type Weekday = "月" | "火" | "水" | "木" | "金" | "土" | "日";

export type Course = {
  id: string;
  name: string;
  teacher: string;
  credits: number;
  totalClasses: number;
  absences: number;
  grade: string | null;
  day: Weekday;
  periods: number[];
  room: string;
};

export type AttendanceStatus = "present" | "late" | "absent";

export type AttendanceRecord = {
  courseId: string;
  date: string; // YYYY-MM-DD
  period: number;
  status: AttendanceStatus;
};

export type AssignmentSource = "school" | "self";

export type Assignment = {
  id: string;
  title: string;
  subject: string;
  due: string; // YYYY-MM-DD
  source: AssignmentSource;
  submitted: boolean;
  comment: string;
};

export type Notice = {
  id: string;
  title: string;
  category: string;
  important: boolean;
  date: string; // YYYY-MM-DD
  body: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string; // 開始日 YYYY-MM-DD
  endDate: string;
  startTime: string;
  endTime: string;
  place: string;
  kind: "personal" | "school";
};

export type Exam = {
  id: string;
  courseName: string;
  date: string;
  period: number;
  room: string;
  allowed: string;
  note: string;
};

export type Classroom = {
  id: string;
  name: string;
  slots: ("class" | "free")[];
};

export type Survey = {
  id: string;
  courseName: string;
  teacher: string;
  due: string;
};

export type ApplicationStatus = "approved" | "pending" | "rejected" | "canceled";

export type Application = {
  id: string;
  title: string;
  date: string;
  status: ApplicationStatus;
  reason: string;
};

export type PortalData = {
  me: Me;
  courses: Course[];
  attendance: AttendanceRecord[];
  assignments: Assignment[];
  notices: Notice[];
  events: CalendarEvent[];
  exams: Exam[];
  classrooms: Classroom[];
  surveys: Survey[];
  applications: Application[];
  today: string;
};
