export type Messages = { [key: string]: string | Messages };

export function mergeMessages(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };

  for (const [key, value] of Object.entries(override)) {
    const baseValue = result[key];

    if (typeof value === "object" && typeof baseValue === "object") {
      result[key] = mergeMessages(baseValue, value);
    } else {
      result[key] = value;
    }
  }

  return result;
}
