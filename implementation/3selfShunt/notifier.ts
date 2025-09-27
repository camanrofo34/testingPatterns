export interface Listener { notify(msg: string): void; }

export class Notifier {
  constructor(private listener?: Listener) {}
  public doSomething() {
    if (this.listener) this.listener.notify("done");
  }
}