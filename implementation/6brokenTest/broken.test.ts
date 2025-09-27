import { divide } from "./math";

function expectThrow(fn: () => void, msg="should throw") {
  try { fn(); throw new Error("No lanzó"); }
  catch(e){ if ((e as Error).message === "No lanzó") throw e; }
}
try {
  expectThrow(() => divide(5, 0));
  console.log("Broken Test: pasó (esto indica que la función ya lanza)");
} catch(e) {
  console.log("Broken Test: falló como se esperaba (test muestra bug):", (e as Error).message);
}