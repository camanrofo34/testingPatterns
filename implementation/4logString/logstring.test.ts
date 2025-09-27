import { Processor, Collab } from "./logcollab";

class LogCollab implements Collab {
  public log: string = "";
  stepA() { this.log += "A"; }
  stepB() { this.log += "B"; }
}

const logc = new LogCollab();
const p = new Processor(logc);
p.run();
if (logc.log !== "AB") throw new Error("Orden incorrecto: " + logc.log);
console.log("Log String: OK");