import { useState } from "react";

/** Keeps the values of a form and shows its errors after the first try to send it. */
export function useForm<T extends Record<string, string>>(
  initial: T,
  check: (values: T) => Partial<Record<keyof T, string>>,
) {
  const [values, setValues] = useState(initial);
  const [showErrors, setShowErrors] = useState(false);
  const errors = check(values);

  // Gives a form field its value, change handler and error message
  function field(name: keyof T) {
    return {
      value: values[name],
      onChangeText: (text: string) => setValues((old) => ({ ...old, [name]: text })),
      error: showErrors ? errors[name] : undefined,
    };
  }

  // Shows the errors and tells whether the form can be sent
  function validate() {
    setShowErrors(true);
    return !Object.values(errors).some(Boolean);
  }

  return { values, field, validate };
}

export type FieldProps = ReturnType<ReturnType<typeof useForm>["field"]>;
