import { loadPortalData } from "@/lib/graph";
import { AttendanceLogView } from "./AttendanceLogView";

export default function AttendanceLogPage() {
  const d = loadPortalData();
  return <AttendanceLogView today={d.today} courses={d.courses} records={d.attendance} />;
}
