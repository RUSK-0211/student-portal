import { Suspense } from "react";
import { loadPortalData } from "@/lib/graph";
import { InfoDetailView } from "./InfoDetailView";

export default function InfoDetailPage() {
  const d = loadPortalData();
  return (
    <Suspense>
      <InfoDetailView notices={d.notices} exams={d.exams} classrooms={d.classrooms} today={d.today} />
    </Suspense>
  );
}
