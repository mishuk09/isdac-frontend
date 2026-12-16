import { useState } from "react";
import { ApiError } from "@/services/api";

/** Runs a form's action once at a time and keeps its error message. */
export function useSubmit<Args extends unknown[] = []>(action: (...args: Args) => Promise<void>) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(...args: Args) {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(undefined);

    try {
      await action(...args);
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Something went wrong");
    }
    setIsSubmitting(false);
  }

  return { submit, isSubmitting, error };
}
