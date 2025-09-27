export interface Handler { handle(): void; }
export class Sender {
  constructor(private h?: Handler) {}
  public send() {
    if (this.h) this.h.handle();
  }
}