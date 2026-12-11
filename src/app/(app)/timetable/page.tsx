import { loadPortalData } from "@/lib/graph";
import { TimetableView } from "./TimetableView";

export default function TimetablePage() {
  const d = loadPortalData();
  return <TimetableView courses={d.courses} today={d.today} />;
}
