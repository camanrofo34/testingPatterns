export class Service {
  protected helper(): string {
    return "hidden";
  }
  public doWork(): string {
    return "work:" + this.helper();
  }
}