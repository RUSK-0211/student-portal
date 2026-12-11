import { notFound } from "next/navigation";
import { loadPortalData } from "@/lib/graph";
import { CourseDetailView } from "./CourseDetailView";

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const d = loadPortalData();
  const course = d.courses.find((c) => c.id === id);
  if (!course) notFound();
  const records = d.attendance
    .filter((r) => r.courseId === id)
    .sort((a, b) => b.date.localeCompare(a.date) || b.period - a.period);
  return <CourseDetailView course={course} records={records} />;
}
