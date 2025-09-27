export class Account {
  constructor(private balance = 0) {}
  deposit(n:number){ this.balance += n; this.checkInvariant(); }
  withdraw(n:number){ this.balance -= n; this.checkInvariant(); }
  checkInvariant(): boolean {
    if (this.balance < 0) throw new Error("Invariant violated: balance < 0");
    return true;
  }
}