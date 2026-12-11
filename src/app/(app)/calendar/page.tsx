import { loadPortalData } from "@/lib/graph";
import { CalendarView } from "./CalendarView";

export default function CalendarPage() {
  const d = loadPortalData();
  return <CalendarView today={d.today} events={d.events} exams={d.exams} assignments={d.assignments} />;
}
