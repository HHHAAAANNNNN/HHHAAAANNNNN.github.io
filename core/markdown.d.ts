export const marked: {
  parse(src: string, options?: Record<string, unknown>): string;
  parseInline(src: string, options?: Record<string, unknown>): string;
  use(...args: unknown[]): unknown;
};
export const purifier: {
  sanitize(dirty: string, config?: Record<string, unknown>): string;
};
