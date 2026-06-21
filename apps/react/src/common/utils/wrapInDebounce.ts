export function wrapInDebounce<T extends (...args: any[]) => void>(fn: T, delayMs: number): T {
  let timeoutId: ReturnType<typeof setTimeout>;
  return ((...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delayMs);
  }) as unknown as T;
}
