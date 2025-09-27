export function divide(a: number, b: number): number {
  if (b === 0) throw new Error("División por cero");
  return a / b;
}