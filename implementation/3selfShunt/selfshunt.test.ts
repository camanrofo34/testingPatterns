import { Notifier, Listener } from "./notifier";

class SelfShuntTest implements Listener {
  public received: string[] = [];
  notify(msg: string) { this.received.push(msg); }
}

const t = new SelfShuntTest();
const n = new Notifier(t);
n.doSomething();
if (t.received[0] !== "done") throw new Error("SelfShunt falló");
console.log("Self Shunt: OK");