import { Shell } from "@/components/Shell";
import { loadMe } from "@/lib/graph";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const me = loadMe();
  return (
    <Shell school={me.school} name={me.name}>
      {children}
    </Shell>
  );
}
