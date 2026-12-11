import { loadMe } from "@/lib/graph";
import { MyPageView } from "./MyPageView";

export default function MyPagePage() {
  return <MyPageView me={loadMe()} />;
}
