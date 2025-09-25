export function getRundomId(coder: number = 32): string {
  return Math.random().toString(coder).slice(2, 10);
}

