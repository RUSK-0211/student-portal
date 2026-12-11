import { Suspense } from "react";
import { loadPortalData } from "@/lib/graph";
import { AssignmentForm } from "./AssignmentForm";

export default function AssignmentEditPage() {
  const d = loadPortalData();
  return (
    <Suspense>
      <AssignmentForm base={d.assignments} today={d.today} />
    </Suspense>
  );
}
