import { IRepository, ServiceUser } from "./repo";

class MockRepo implements IRepository {
  saved: string[] = [];
  save(data: string) { this.saved.push(data); }
}

const mock = new MockRepo();
const s = new ServiceUser(mock);
s.process("hola");
if (mock.saved.length !== 1) throw new Error("No se guardó");
if (mock.saved[0] !== "HOLA") throw new Error("Valor guardado incorrecto");
console.log("Mock Object: OK");