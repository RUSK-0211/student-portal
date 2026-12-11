import { loadPortalData } from "@/lib/graph";
import { ApplicationsView } from "./ApplicationsView";

export default function ApplicationsPage() {
  const d = loadPortalData();
  return <ApplicationsView base={d.applications} today={d.today} />;
}
