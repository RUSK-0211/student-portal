/**
 * データ取得層。
 * Phase 1: Microsoft Graph の返却形式({ "@odata.context", value: [...] })に似せた
 *          モックJSONを読み、画面用のドメインモデルへ変換する。
 * Phase 2: このファイルの loadXxx を Graph API (fetch) / DB に差し替えれば、画面側は無改修で動く。
 */
import meJson from "@/mock/graph/me.json";
import coursesJson from "@/mock/graph/courses.json";
import eventsJson from "@/mock/graph/events.json";
import tasksJson from "@/mock/graph/tasks.json";
import messagesJson from "@/mock/graph/messages.json";
import attendanceJson from "@/mock/attendance.json";
import examsJson from "@/mock/exams.json";
import classroomsJson from "@/mock/classrooms.json";
import surveysJson from "@/mock/surveys.json";
import applicationsJson from "@/mock/applications.json";
import { getToday } from "./date";
import type {
  Application,
  ApplicationStatus,
  Assignment,
  AttendanceRecord,
  CalendarEvent,
  Classroom,
  Course,
  Exam,
  Me,
  Notice,
  PortalData,
  Survey,
  Weekday,
} from "./types";

const DAY_MAP: Record<string, Weekday> = {
  sunday: "日",
  monday: "月",
  tuesday: "火",
  wednesday: "水",
  thursday: "木",
  friday: "金",
  saturday: "土",
};

const ymd = (dateTime: string) => dateTime.slice(0, 10);
const hm = (dateTime: string) => dateTime.slice(11, 16);

/** Graph の dateTime は UTC で来ることがあるため JST(+9) に直して日付を出す */
const utcToJstYmd = (iso: string) => {
  const d = new Date(iso);
  const jst = new Date(d.getTime() + 9 * 3600 * 1000);
  return jst.toISOString().slice(0, 10);
};

export function loadMe(): Me {
  return {
    id: meJson.id,
    name: meJson.displayName,
    studentNo: meJson.employeeId,
    school: meJson.companyName,
    department: meJson.department,
  };
}

export function loadCourses(): Course[] {
  return coursesJson.value.map((c) => ({
    id: c.id,
    name: c.displayName,
    teacher: c.teachers[0]?.displayName ?? "",
    credits: c.credits,
    totalClasses: c.totalClasses,
    absences: c.absences,
    grade: c.grade,
    day: DAY_MAP[c.schedule.dayOfWeek],
    periods: c.schedule.periods,
    room: c.schedule.room,
  }));
}

export function loadAttendance(): AttendanceRecord[] {
  return attendanceJson.value.flatMap((c) =>
    c.records.map((r) => ({
      courseId: c.courseId,
      date: r.date,
      period: r.period,
      status: r.status as AttendanceRecord["status"],
    })),
  );
}

export function loadAssignments(): Assignment[] {
  return tasksJson.value.map((t) => ({
    id: t.id,
    title: t.title,
    subject: t.subjectName,
    due: ymd(t.dueDateTime.dateTime),
    source: t.categories.includes("self") ? "self" : "school",
    submitted: t.status === "completed",
    comment: t.body.content,
  }));
}

export function loadNotices(): Notice[] {
  return messagesJson.value
    .map((m) => ({
      id: m.id,
      title: m.subject,
      category: m.category,
      important: m.importance === "high",
      date: utcToJstYmd(m.createdDateTime),
      body: m.body.content,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function loadEvents(): CalendarEvent[] {
  return eventsJson.value.map((e) => ({
    id: e.id,
    title: e.subject,
    date: ymd(e.start.dateTime),
    endDate: ymd(e.end.dateTime),
    startTime: hm(e.start.dateTime),
    endTime: hm(e.end.dateTime),
    place: e.location.displayName,
    kind: e.categories.includes("personal") ? "personal" : "school",
  }));
}

export const loadExams = (): Exam[] => examsJson.value as Exam[];
export const loadClassrooms = (): Classroom[] => classroomsJson.value as Classroom[];
export const loadSurveys = (): Survey[] => surveysJson.value as Survey[];
export const loadApplications = (): Application[] =>
  applicationsJson.value.map((a) => ({ ...a, status: a.status as ApplicationStatus }));

export function loadPortalData(): PortalData {
  return {
    me: loadMe(),
    courses: loadCourses(),
    attendance: loadAttendance(),
    assignments: loadAssignments(),
    notices: loadNotices(),
    events: loadEvents(),
    exams: loadExams(),
    classrooms: loadClassrooms(),
    surveys: loadSurveys(),
    applications: loadApplications(),
    today: getToday(),
  };
}

/** /api/graph/[resource] 用: 生のGraph形式JSONをそのまま返す */
export const RAW_RESOURCES: Record<string, unknown> = {
  me: meJson,
  classes: coursesJson,
  events: eventsJson,
  tasks: tasksJson,
  messages: messagesJson,
};
