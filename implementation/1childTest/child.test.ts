import { Service } from "./production";

class TestService extends Service {
  public exposedHelper(): string {
    return super.helper();
  }
}

function assert(cond: any, msg = "Assertion failed") { if (!cond) throw new Error(msg); }

const t = new TestService();
assert(t.exposedHelper() === "hidden", "helper debe devolver 'hidden'");
assert(t.doWork() === "work:hidden", "doWork debe combinar correctamente");
console.log("Child Test: OK");