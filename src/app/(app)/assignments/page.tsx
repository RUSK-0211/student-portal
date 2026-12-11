import { loadPortalData } from "@/lib/graph";
import { AssignmentsView } from "./AssignmentsView";

export default function AssignmentsPage() {
  const d = loadPortalData();
  return <AssignmentsView base={d.assignments} today={d.today} />;
}
