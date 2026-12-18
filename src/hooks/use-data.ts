import { useCallback, useRef, useState } from "react";
import { useRefresh } from "@/hooks/use-refresh";
import { api } from "@/services/api";

/** Gets the answer of one server address and keeps it fresh. A new `path` loads again. */
export function useData<T extends object>(path: string) {
  const [saved, setSaved] = useState<{ path: string; data: T }>();
  const [hasError, setHasError] = useState(false);
  // Only the newest request may change the screen, also when an older one is slower
  const latestRequest = useRef(0);

  const reload = useCallback(async () => {
    const request = ++latestRequest.current;
    try {
      const data = await api<T>(path);
      if (request !== latestRequest.current) return;
      setSaved({ path, data });
      setHasError(false);
    } catch {
      if (request === latestRequest.current) setHasError(true);
    }
  }, [path]);

  useRefresh(reload);

  /** Changes a part of the data on the screen, after it was saved on the server. */
  function update(changes: Partial<T>) {
    setSaved((old) => (old?.path === path ? { path, data: { ...old.data, ...changes } } : old));
  }

  // While another path is loading, do not show the old data under the new title
  return { data: saved?.path === path ? saved.data : undefined, hasError, reload, update };
}
