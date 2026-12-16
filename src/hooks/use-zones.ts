import { useEffect, useState } from "react";
import { api } from "@/services/api";
import type { Zone } from "@/store/auth-store";

/** Gets the zone list from the server. Call `reload` to try again after an error. */
export function useZones() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    api<{ zones: Zone[] }>("/zones")
      .then((data) => {
        setZones(data.zones);
        setHasError(false);
      })
      .catch(() => setHasError(true));
  }, [attempt]);

  return { zones, hasError, reload: () => setAttempt((count) => count + 1) };
}
