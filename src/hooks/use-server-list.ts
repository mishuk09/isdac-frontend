import { useEffect, useState } from "react";
import { api } from "@/services/api";

export type ListItem = { id: string; name: string; note?: string };

/** Gets a list to choose from. Call `reload` to try again after an error. */
export function useServerList(name: "zones" | "countries") {
  const [items, setItems] = useState<ListItem[]>([]);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // GET /zones answers { zones: [...] } and GET /countries answers { countries: [...] }
    api<Record<string, ListItem[]>>(`/${name}`)
      .then((data) => {
        setItems(data[name]);
        setHasError(false);
      })
      .catch(() => setHasError(true));
  }, [name, attempt]);

  return { items, hasError, reload: () => setAttempt((count) => count + 1) };
}
