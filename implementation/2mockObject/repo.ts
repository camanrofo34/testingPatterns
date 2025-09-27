export interface IRepository {
  save(data: string): void;
}

export class ServiceUser {
  constructor(private repo: IRepository) {}
  public process(payload: string) {
    const transformed = payload.toUpperCase();
    this.repo.save(transformed);
  }
}