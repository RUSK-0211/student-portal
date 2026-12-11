import { loadPortalData } from "@/lib/graph";
import { SurveysView } from "./SurveysView";

export default function SurveysPage() {
  const d = loadPortalData();
  return <SurveysView surveys={d.surveys} />;
}
