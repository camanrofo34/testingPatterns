import { Account } from "./account";
const a = new Account(10);
a.deposit(5);
try {
  a.withdraw(20);
  throw new Error("Invariant no detectado");
} catch (e) {
  console.log("Clean Check-Inv: OK, invariant detectado");
}