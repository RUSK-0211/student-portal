import { loadPortalData } from "@/lib/graph";
import { GradesView } from "./GradesView";

export default function GradesPage() {
  const d = loadPortalData();
  return <GradesView courses={d.courses} />;
}
