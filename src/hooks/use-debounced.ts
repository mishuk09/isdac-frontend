import { useEffect, useState } from "react";

const DELAY = 400;

/** Follows `value`, but only after it stopped changing. Saves a request for every typed letter. */
export function useDebounced(value: string) {
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), DELAY);
    return () => clearTimeout(timer);
  }, [value]);

  return settled;
}
