class Ledger {
  // Each ledger has its own wallet list.
  #wallets = [];

  constructor(admin = "admin") {
    this.admin = admin;
    this.balance = 0;
  }

  findWallet(walletId) {
    // Search only this ledger's wallets.
    for (const row of this.#wallets) {
      if (row.id === walletId || String(row.id).toLowerCase() === String(walletId).toLowerCase()) {
        return row;
      }
    }
    return null;
  }

  getWallets() {
    return this.#wallets;
  }

  allowance(walletId) {
    const row = this.findWallet(walletId);
    if (!row) {
      // null means the wallet is not listed.
      return null;
    }
    // A listed wallet can have zero allowance.
    return row.allowance;
  }

  addWallet(caller, walletId, allowance = 100, label = "") {
    // PROBLEM 1
    this.#wallets.push({
      id: walletId,
      allowance,
      label: label || walletId,
    });
    console.log("added " + walletId + " by " + caller);
    return true;
  }

  deposit(amount) {
    // PROBLEM 2
    this.balance = this.balance + amount;
    return this.balance;
  }

  withdraw(walletId, amount) {
    // PROBLEM 2
    const row = this.findWallet(walletId);
    this.balance = this.balance - amount;
    return { ok: true, balance: this.balance, wallet: row.id };
  }
}

module.exports = { Ledger };
