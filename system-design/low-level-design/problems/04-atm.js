/**
 * ============================================
 * ATM SYSTEM - LLD
 * ============================================
 * 
 * Requirements:
 * - User authentication (card + PIN)
 * - Account operations (check balance, withdraw, deposit)
 * - Cash dispenser
 * - Card reader
 * - Transaction history
 * - Multiple account types (Savings, Checking)
 */

// ============================================
// 1. ENUMS AND CONSTANTS
// ============================================

const AccountType = {
  SAVINGS: 'SAVINGS',
  CHECKING: 'CHECKING'
};

const TransactionType = {
  WITHDRAWAL: 'WITHDRAWAL',
  DEPOSIT: 'DEPOSIT',
  BALANCE_INQUIRY: 'BALANCE_INQUIRY',
  TRANSFER: 'TRANSFER'
};

const TransactionStatus = {
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  PENDING: 'PENDING'
};

// ============================================
// 2. CARD
// ============================================

class Card {
  constructor(cardNumber, expiryDate, cvv, cardHolderName) {
    this.cardNumber = cardNumber;
    this.expiryDate = expiryDate;
    this.cvv = cvv;
    this.cardHolderName = cardHolderName;
    this.isBlocked = false;
  }

  getCardNumber() {
    return this.cardNumber;
  }

  isExpired() {
    return new Date() > this.expiryDate;
  }

  block() {
    this.isBlocked = true;
  }

  unblock() {
    this.isBlocked = false;
  }
}

// ============================================
// 3. ACCOUNT
// ============================================

class Account {
  constructor(accountNumber, accountType, balance = 0) {
    this.accountNumber = accountNumber;
    this.accountType = accountType;
    this.balance = balance;
    this.transactions = [];
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error('Invalid amount');
    }
    this.balance += amount;
    this.addTransaction(TransactionType.DEPOSIT, amount, TransactionStatus.SUCCESS);
    return this.balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error('Invalid amount');
    }
    if (amount > this.balance) {
      this.addTransaction(TransactionType.WITHDRAWAL, amount, TransactionStatus.FAILED);
      throw new Error('Insufficient funds');
    }
    this.balance -= amount;
    this.addTransaction(TransactionType.WITHDRAWAL, amount, TransactionStatus.SUCCESS);
    return this.balance;
  }

  getBalance() {
    this.addTransaction(TransactionType.BALANCE_INQUIRY, 0, TransactionStatus.SUCCESS);
    return this.balance;
  }

  addTransaction(type, amount, status) {
    this.transactions.push({
      type,
      amount,
      status,
      timestamp: new Date(),
      balance: this.balance
    });
  }

  getTransactionHistory(limit = 10) {
    return this.transactions.slice(-limit).reverse();
  }

  getAccountNumber() {
    return this.accountNumber;
  }
}

// ============================================
// 4. USER
// ============================================

class User {
  constructor(userId, name, pin) {
    this.userId = userId;
    this.name = name;
    this.pin = pin; // In real system, this would be hashed
    this.accounts = [];
    this.card = null;
  }

  addAccount(account) {
    this.accounts.push(account);
  }

  getAccount(accountNumber) {
    return this.accounts.find(acc => acc.getAccountNumber() === accountNumber);
  }

  setCard(card) {
    this.card = card;
  }

  verifyPin(pin) {
    return this.pin === pin;
  }
}

// ============================================
// 5. TRANSACTION
// ============================================

class Transaction {
  constructor(id, type, amount, account, status) {
    this.id = id;
    this.type = type;
    this.amount = amount;
    this.account = account;
    this.status = status;
    this.timestamp = new Date();
  }

  getId() {
    return this.id;
  }

  getType() {
    return this.type;
  }

  getAmount() {
    return this.amount;
  }

  getStatus() {
    return this.status;
  }
}

// ============================================
// 6. CASH DISPENSER
// ============================================

class CashDispenser {
  constructor() {
    this.cashAvailable = {
      100: 50,  // 50 notes of $100
      50: 100,  // 100 notes of $50
      20: 200,  // 200 notes of $20
      10: 300   // 300 notes of $10
    };
  }

  dispense(amount) {
    if (amount > this.getTotalCash()) {
      throw new Error('Insufficient cash in ATM');
    }

    const notes = this.calculateNotes(amount);
    
    // Check if we have enough notes
    for (const [denomination, count] of Object.entries(notes)) {
      if (this.cashAvailable[denomination] < count) {
        throw new Error('Insufficient notes of required denomination');
      }
    }

    // Dispense notes
    for (const [denomination, count] of Object.entries(notes)) {
      this.cashAvailable[denomination] -= count;
    }

    return notes;
  }

  calculateNotes(amount) {
    const denominations = [100, 50, 20, 10];
    const notes = {};
    let remaining = amount;

    for (const denom of denominations) {
      const count = Math.floor(remaining / denom);
      if (count > 0) {
        notes[denom] = count;
        remaining -= count * denom;
      }
    }

    if (remaining > 0) {
      throw new Error('Cannot dispense exact amount');
    }

    return notes;
  }

  getTotalCash() {
    return Object.entries(this.cashAvailable).reduce((total, [denom, count]) => {
      return total + (parseInt(denom) * count);
    }, 0);
  }

  refill(denomination, count) {
    if (this.cashAvailable[denomination] !== undefined) {
      this.cashAvailable[denomination] += count;
    }
  }
}

// ============================================
// 7. CARD READER
// ============================================

class CardReader {
  readCard() {
    // Simulate card reading
    // In real system, would read from hardware
    return {
      cardNumber: '1234567890123456',
      expiryDate: new Date('2025-12-31'),
      cvv: '123',
      cardHolderName: 'John Doe'
    };
  }

  ejectCard() {
    console.log('Card ejected');
  }

  retainCard() {
    console.log('Card retained');
  }
}

// ============================================
// 8. ATM
// ============================================

class ATM {
  constructor(atmId, location, bank) {
    this.atmId = atmId;
    this.location = location;
    this.bank = bank;
    this.cashDispenser = new CashDispenser();
    this.cardReader = new CardReader();
    this.currentUser = null;
    this.currentCard = null;
    this.currentAccount = null;
    this.transactionCounter = 1;
  }

  insertCard(cardData) {
    const card = new Card(
      cardData.cardNumber,
      cardData.expiryDate,
      cardData.cvv,
      cardData.cardHolderName
    );

    if (card.isExpired()) {
      this.cardReader.ejectCard();
      throw new Error('Card expired');
    }

    if (card.isBlocked) {
      this.cardReader.retainCard();
      throw new Error('Card is blocked');
    }

    this.currentCard = card;
    return card;
  }

  authenticate(pin) {
    if (!this.currentCard) {
      throw new Error('No card inserted');
    }

    const user = this.bank.findUserByCard(this.currentCard.getCardNumber());
    if (!user) {
      this.cardReader.retainCard();
      throw new Error('Invalid card');
    }

    if (!user.verifyPin(pin)) {
      throw new Error('Invalid PIN');
    }

    this.currentUser = user;
    return user;
  }

  selectAccount(accountNumber) {
    if (!this.currentUser) {
      throw new Error('User not authenticated');
    }

    const account = this.currentUser.getAccount(accountNumber);
    if (!account) {
      throw new Error('Account not found');
    }

    this.currentAccount = account;
    return account;
  }

  checkBalance() {
    if (!this.currentAccount) {
      throw new Error('No account selected');
    }
    return this.currentAccount.getBalance();
  }

  withdraw(amount) {
    if (!this.currentAccount) {
      throw new Error('No account selected');
    }

    // Check account balance
    if (amount > this.currentAccount.balance) {
      throw new Error('Insufficient funds');
    }

    // Check ATM cash
    if (amount > this.cashDispenser.getTotalCash()) {
      throw new Error('Insufficient cash in ATM');
    }

    // Dispense cash
    const notes = this.cashDispenser.dispense(amount);

    // Deduct from account
    this.currentAccount.withdraw(amount);

    return {
      amount,
      notes,
      balance: this.currentAccount.getBalance()
    };
  }

  deposit(amount) {
    if (!this.currentAccount) {
      throw new Error('No account selected');
    }

    // In real ATM, would accept cash/checks
    // For now, just update balance
    this.currentAccount.deposit(amount);

    return {
      amount,
      balance: this.currentAccount.getBalance()
    };
  }

  transfer(toAccountNumber, amount) {
    if (!this.currentAccount) {
      throw new Error('No account selected');
    }

    const toAccount = this.bank.findAccount(toAccountNumber);
    if (!toAccount) {
      throw new Error('Destination account not found');
    }

    // Withdraw from current account
    this.currentAccount.withdraw(amount);

    // Deposit to destination account
    toAccount.deposit(amount);

    return {
      fromAccount: this.currentAccount.getAccountNumber(),
      toAccount: toAccountNumber,
      amount,
      balance: this.currentAccount.getBalance()
    };
  }

  getTransactionHistory(limit = 10) {
    if (!this.currentAccount) {
      throw new Error('No account selected');
    }
    return this.currentAccount.getTransactionHistory(limit);
  }

  logout() {
    this.cardReader.ejectCard();
    this.currentUser = null;
    this.currentCard = null;
    this.currentAccount = null;
  }
}

// ============================================
// 9. BANK
// ============================================

class Bank {
  constructor(name) {
    this.name = name;
    this.users = new Map();
    this.accounts = new Map();
    this.cardToUser = new Map();
  }

  addUser(user) {
    this.users.set(user.userId, user);
    if (user.card) {
      this.cardToUser.set(user.card.getCardNumber(), user);
    }
  }

  findUserByCard(cardNumber) {
    return this.cardToUser.get(cardNumber);
  }

  findAccount(accountNumber) {
    return this.accounts.get(accountNumber);
  }

  registerAccount(account) {
    this.accounts.set(account.getAccountNumber(), account);
  }
}

// ============================================
// 10. USAGE EXAMPLE
// ============================================

// Setup
const bank = new Bank('MyBank');

// Create user
const user = new User(1, 'John Doe', '1234');
const savingsAccount = new Account('ACC001', AccountType.SAVINGS, 5000);
const checkingAccount = new Account('ACC002', AccountType.CHECKING, 2000);

user.addAccount(savingsAccount);
user.addAccount(checkingAccount);

const card = new Card('1234567890123456', new Date('2025-12-31'), '123', 'John Doe');
user.setCard(card);

bank.addUser(user);
bank.registerAccount(savingsAccount);
bank.registerAccount(checkingAccount);

// Create ATM
const atm = new ATM('ATM001', 'Main Street', bank);

// Use ATM
const cardData = atm.cardReader.readCard();
atm.insertCard(cardData);
atm.authenticate('1234');
atm.selectAccount('ACC001');

console.log(`Balance: $${atm.checkBalance()}`);

const result = atm.withdraw(500);
console.log(`Withdrawn: $${result.amount}`);
console.log(`Notes:`, result.notes);
console.log(`New Balance: $${result.balance}`);

console.log('Transaction History:', atm.getTransactionHistory());

atm.logout();

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Card: Represents ATM card
 * 2. Account: Bank account with balance and transactions
 * 3. User: Bank user with accounts and card
 * 4. CashDispenser: Manages cash and dispenses notes
 * 5. CardReader: Reads and ejects cards
 * 6. ATM: Main system orchestrator
 * 7. Bank: Manages users and accounts
 * 
 * DESIGN DECISIONS:
 * - PIN verification
 * - Account selection
 * - Cash denomination calculation
 * - Transaction history
 * - Card retention on errors
 * 
 * SECURITY CONSIDERATIONS:
 * - PIN verification
 * - Card blocking
 * - Transaction logging
 * - Card retention on suspicious activity
 */

export {
  AccountType,
  TransactionType,
  TransactionStatus,
  Card,
  Account,
  User,
  Transaction,
  CashDispenser,
  CardReader,
  ATM,
  Bank
};
