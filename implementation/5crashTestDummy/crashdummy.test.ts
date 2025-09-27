import { Sender, Handler } from "./messenger";
class CrashDummy implements Handler {
  called = false;
  handle() { this.called = true; }
}
const d = new CrashDummy();
const s = new Sender(d);
s.send();
if (!d.called) throw new Error("Crash Test Dummy no recibió la llamada");
console.log("Crash Test Dummy: OK");