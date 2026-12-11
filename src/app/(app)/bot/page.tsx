import { loadPortalData } from "@/lib/graph";
import { BotView } from "./BotView";

export default function BotPage() {
  const d = loadPortalData();
  return (
    <BotView
      today={d.today}
      courses={d.courses}
      assignments={d.assignments}
      exams={d.exams}
      notices={d.notices}
      events={d.events}
    />
  );
}
