/** Joins class names, skipping falsy values. (No merging: avoid passing conflicting utilities.) */
export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
