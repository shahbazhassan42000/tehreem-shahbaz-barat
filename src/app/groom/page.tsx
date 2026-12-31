import { Invitation } from "@/components/Invitation";
import { editions } from "@/lib/invite";

export default function GroomPage() {
  return <Invitation edition={editions.groom} />;
}
