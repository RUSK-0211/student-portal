import { loadPortalData } from "@/lib/graph";
import { InfoView } from "./InfoView";

export default function InfoPage() {
  const d = loadPortalData();
  return <InfoView notices={d.notices} assignments={d.assignments} />;
}
