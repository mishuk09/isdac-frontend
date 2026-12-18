import { useCallback, useRef, useState } from "react";
import { useRefresh } from "@/hooks/use-refresh";
import { api } from "@/services/api";

type Page<T> = { items: T[]; total: number; hasMore: boolean };

/**
 * Gets a long list from the server, one page at a time.
 * `path` includes the filters, such as "/users/contacts?search=ali". A new path starts again.
 */
export function usePagedList<T extends { id: string }>(path: string) {
  const [items, setItems] = useState<T[]>([]);
  // undefined until the first page has arrived
  const [total, setTotal] = useState<number>();
  const [hasMore, setHasMore] = useState(true);
  const [hasError, setHasError] = useState(false);
  // The path and the number of pages that are on the screen
  const loaded = useRef({ path: "", pages: 0 });
  const isLoading = useRef(false);
  // Only the newest request may change the list, also when an older one is slower
  const latestRequest = useRef(0);

  const loadPages = useCallback(
    async (first: number, last: number) => {
      const request = ++latestRequest.current;
      const isOld = () => request !== latestRequest.current;
      isLoading.current = true;

      try {
        const found: T[] = [];
        for (let page = first; page <= last; page++) {
          const data = await api<Page<T>>(`${path}&page=${page}`);
          if (isOld()) return;

          found.push(...data.items);
          loaded.current = { path, pages: page };
          setTotal(data.total);
          setHasMore(data.hasMore);
          if (!data.hasMore) break;
        }
        setItems((old) => removeRepeated(first === 1 ? found : [...old, ...found]));
        setHasError(false);
      } catch {
        if (isOld()) return;
        // Do not show the results of the previous search under the new one
        if (loaded.current.path !== path) {
          setItems([]);
          setTotal(undefined);
        }
        setHasError(true);
      }
      isLoading.current = false;
    },
    [path],
  );

  // Runs for a new path and when the screen opens again. The second one loads the
  // same number of pages as before, so the list does not jump to the top.
  const refresh = useCallback(() => {
    const pages = loaded.current.path === path ? loaded.current.pages : 1;
    loadPages(1, pages);
  }, [loadPages, path]);
  useRefresh(refresh);

  function loadMore() {
    if (isLoading.current) return;
    const next = loaded.current.path === path ? loaded.current.pages + 1 : 1;
    loadPages(next, next);
  }

  return { items, total, hasMore, hasError, loadMore };
}

// A new member can move someone to the next page, so the same person can come twice
function removeRepeated<T extends { id: string }>(items: T[]) {
  return [...new Map(items.map((item) => [item.id, item])).values()];
}
