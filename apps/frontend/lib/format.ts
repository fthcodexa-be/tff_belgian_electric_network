export function splitTitle(fullTitle: string): { main: string; sub?: string } {
  const [main, ...rest] = fullTitle.replace(/\.\s*$/, "").split(" : ");
  const sub = rest.join(" : ");

  return {
    main: main.trim(),
    sub: sub ? sub.charAt(0).toUpperCase() + sub.slice(1) : undefined,
  };
}
