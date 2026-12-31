import { Invitation } from "@/components/Invitation";
import { editions } from "@/lib/invite";

export default function Page() {
  return <Invitation edition={editions.bride} />;
}
