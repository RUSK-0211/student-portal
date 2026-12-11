import { loadPortalData } from "@/lib/graph";
import { HomeView } from "./HomeView";

export default function HomePage() {
  const d = loadPortalData();
  return <HomeView today={d.today} courses={d.courses} notices={d.notices} assignments={d.assignments} />;
}
