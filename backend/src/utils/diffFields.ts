/**
 * Returns only fields that actually changed between two objects.
 * Only compares string-serializable fields included in allowedFields.
 */
export function diffFields<T extends Record<string, unknown>>(
  oldObj: T,
  newObj: Partial<T>,
  allowedFields: (keyof T)[],
): Array<{ fieldName: string; oldValue: string | null; newValue: string | null }> {
  const changes: Array<{ fieldName: string; oldValue: string | null; newValue: string | null }> = [];

  for (const field of allowedFields) {
    if (!(field in newObj)) continue;

    const oldVal = oldObj[field] ?? null;
    const newVal = newObj[field] ?? null;

    const oldStr = oldVal !== null ? String(oldVal) : null;
    const newStr = newVal !== null ? String(newVal) : null;

    if (oldStr !== newStr) {
      changes.push({
        fieldName: String(field),
        oldValue: oldStr,
        newValue: newStr,
      });
    }
  }

  return changes;
}
