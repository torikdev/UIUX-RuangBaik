import { ForbiddenView } from "@/ruangbaik-ui";

// Dipakai otomatis oleh forbidden() bila experimental.authInterrupts aktif.
export default function Forbidden() {
  return <ForbiddenView />;
}
