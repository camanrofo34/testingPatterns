export interface Collab { stepA(): void; stepB(): void; }

export class Processor {
  constructor(private collab: Collab) {}
  public run() {
    this.collab.stepA();
    this.collab.stepB();
  }
}