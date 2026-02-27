/**
 * ============================================
 * BEHAVIORAL DESIGN PATTERNS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Observer Pattern
 * - Strategy Pattern
 * - Command Pattern
 * - State Pattern
 * - Chain of Responsibility
 * 
 * SDE-1 Focus: Observer and Strategy (most important)
 */

// ============================================
// 1. OBSERVER PATTERN
// ============================================

/**
 * OBSERVER: One-to-many dependency between objects
 * 
 * Use Cases:
 * - Event-driven systems
 * - Notification systems
 * - Redux store subscriptions
 * - Model-View architecture
 * 
 * Components:
 * - Subject: Maintains list of observers
 * - Observer: Interface for objects to be notified
 */

// Subject (Observable)
class Subject {
  constructor() {
    this.observers = [];
  }

  attach(observer) {
    this.observers.push(observer);
  }

  detach(observer) {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

// Observer Interface
class Observer {
  update(data) {
    throw new Error('Method must be implemented');
  }
}

// Concrete Observers
class EmailObserver extends Observer {
  constructor(email) {
    super();
    this.email = email;
  }

  update(data) {
    console.log(`Sending email to ${this.email}: ${data.message}`);
  }
}

class SMSObserver extends Observer {
  constructor(phone) {
    super();
    this.phone = phone;
  }

  update(data) {
    console.log(`Sending SMS to ${this.phone}: ${data.message}`);
  }
}

class PushObserver extends Observer {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }

  update(data) {
    console.log(`Sending push to device ${this.deviceId}: ${data.message}`);
  }
}

// Concrete Subject
class NewsPublisher extends Subject {
  publishNews(news) {
    console.log(`Publishing news: ${news}`);
    this.notify({ message: news, type: 'news' });
  }
}

// Usage
const publisher = new NewsPublisher();

const emailObserver = new EmailObserver('user@example.com');
const smsObserver = new SMSObserver('+1234567890');
const pushObserver = new PushObserver('device123');

publisher.attach(emailObserver);
publisher.attach(smsObserver);
publisher.attach(pushObserver);

publisher.publishNews('Breaking: New feature released!');

publisher.detach(smsObserver);
publisher.publishNews('Update: System maintenance scheduled');

// Example: Stock Price Observer
class Stock {
  constructor(symbol, price) {
    this.symbol = symbol;
    this.price = price;
    this.observers = [];
  }

  attach(observer) {
    this.observers.push(observer);
  }

  setPrice(newPrice) {
    const oldPrice = this.price;
    this.price = newPrice;
    this.notify({ symbol: this.symbol, oldPrice, newPrice });
  }

  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class StockObserver {
  constructor(name) {
    this.name = name;
  }

  update(data) {
    const change = data.newPrice - data.oldPrice;
    const percent = ((change / data.oldPrice) * 100).toFixed(2);
    console.log(`${this.name}: ${data.symbol} changed from $${data.oldPrice} to $${data.newPrice} (${percent}%)`);
  }
}

// Usage
const appleStock = new Stock('AAPL', 150);
const investor1 = new StockObserver('John');
const investor2 = new StockObserver('Jane');

appleStock.attach(investor1);
appleStock.attach(investor2);

appleStock.setPrice(155);
appleStock.setPrice(152);

// ============================================
// 2. STRATEGY PATTERN
// ============================================

/**
 * STRATEGY: Defines family of algorithms, makes them interchangeable
 * 
 * Use Cases:
 * - Payment strategies
 * - Sorting algorithms
 * - Compression algorithms
 * - Validation strategies
 * 
 * Benefits:
 * - Easy to add new algorithms
 * - Runtime algorithm selection
 * - Follows Open/Closed Principle
 */

// Strategy Interface
class SortStrategy {
  sort(array) {
    throw new Error('Method must be implemented');
  }
}

// Concrete Strategies
class BubbleSort extends SortStrategy {
  sort(array) {
    console.log('Using Bubble Sort');
    const arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  }
}

class QuickSort extends SortStrategy {
  sort(array) {
    console.log('Using Quick Sort');
    const arr = [...array];
    if (arr.length <= 1) return arr;

    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);

    return [...this.sort(left), ...middle, ...this.sort(right)];
  }
}

class MergeSort extends SortStrategy {
  sort(array) {
    console.log('Using Merge Sort');
    if (array.length <= 1) return array;

    const mid = Math.floor(array.length / 2);
    const left = this.sort(array.slice(0, mid));
    const right = this.sort(array.slice(mid));

    return this.merge(left, right);
  }

  merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
  }
}

// Context
class Sorter {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  sort(array) {
    return this.strategy.sort(array);
  }
}

// Usage
const array = [64, 34, 25, 12, 22, 11, 90];
const sorter = new Sorter(new BubbleSort());

console.log(sorter.sort(array));

sorter.setStrategy(new QuickSort());
console.log(sorter.sort(array));

sorter.setStrategy(new MergeSort());
console.log(sorter.sort(array));

// Payment Strategy Example
class PaymentStrategy {
  pay(amount) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardStrategy extends PaymentStrategy {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }

  pay(amount) {
    console.log(`Paying $${amount} using Credit Card ending in ${this.cardNumber.slice(-4)}`);
    return { success: true, method: 'CreditCard' };
  }
}

class PayPalStrategy extends PaymentStrategy {
  constructor(email) {
    super();
    this.email = email;
  }

  pay(amount) {
    console.log(`Paying $${amount} using PayPal: ${this.email}`);
    return { success: true, method: 'PayPal' };
  }
}

class CryptoStrategy extends PaymentStrategy {
  constructor(walletAddress) {
    super();
    this.walletAddress = walletAddress;
  }

  pay(amount) {
    console.log(`Paying $${amount} using Crypto wallet: ${this.walletAddress.slice(0, 10)}...`);
    return { success: true, method: 'Crypto' };
  }
}

class PaymentProcessor {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  processPayment(amount) {
    return this.strategy.pay(amount);
  }
}

// Usage
const processor = new PaymentProcessor(new CreditCardStrategy('1234567890123456', '123'));
processor.processPayment(100);

processor.setStrategy(new PayPalStrategy('user@example.com'));
processor.processPayment(200);

processor.setStrategy(new CryptoStrategy('0x1234567890abcdef'));
processor.processPayment(300);

// ============================================
// 3. COMMAND PATTERN
// ============================================

/**
 * COMMAND: Encapsulates requests as objects
 * 
 * Use Cases:
 * - Undo/Redo functionality
 * - Remote control
 * - Queue operations
 * - Macro recording
 * 
 * Components:
 * - Command: Interface for executing operations
 * - ConcreteCommand: Implements command
 * - Invoker: Executes commands
 * - Receiver: Performs actual work
 */

// Command Interface
class Command {
  execute() {
    throw new Error('Method must be implemented');
  }

  undo() {
    throw new Error('Method must be implemented');
  }
}

// Receiver
class Light {
  constructor(location) {
    this.location = location;
    this.isOn = false;
  }

  turnOn() {
    this.isOn = true;
    console.log(`${this.location} light is ON`);
  }

  turnOff() {
    this.isOn = false;
    console.log(`${this.location} light is OFF`);
  }
}

// Concrete Commands
class LightOnCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }

  execute() {
    this.light.turnOn();
  }

  undo() {
    this.light.turnOff();
  }
}

class LightOffCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }

  execute() {
    this.light.turnOff();
  }

  undo() {
    this.light.turnOn();
  }
}

// Invoker
class RemoteControl {
  constructor() {
    this.commands = [];
    this.history = [];
  }

  setCommand(command) {
    this.commands.push(command);
  }

  pressButton() {
    if (this.commands.length > 0) {
      const command = this.commands.shift();
      command.execute();
      this.history.push(command);
    }
  }

  undo() {
    if (this.history.length > 0) {
      const command = this.history.pop();
      command.undo();
    }
  }
}

// Usage
const livingRoomLight = new Light('Living Room');
const kitchenLight = new Light('Kitchen');

const livingRoomOn = new LightOnCommand(livingRoomLight);
const livingRoomOff = new LightOffCommand(livingRoomLight);
const kitchenOn = new LightOnCommand(kitchenLight);

const remote = new RemoteControl();

remote.setCommand(livingRoomOn);
remote.pressButton();

remote.setCommand(kitchenOn);
remote.pressButton();

remote.setCommand(livingRoomOff);
remote.pressButton();

remote.undo(); // Undo last command

// ============================================
// 4. STATE PATTERN
// ============================================

/**
 * STATE: Allows object to change behavior when state changes
 * 
 * Use Cases:
 * - State machines
 * - Game character states
 * - Order status
 * - Vending machine
 */

// State Interface
class State {
  handle(context) {
    throw new Error('Method must be implemented');
  }
}

// Concrete States
class IdleState extends State {
  handle(context) {
    console.log('Player is idle');
    context.setState(new RunningState());
  }
}

class RunningState extends State {
  handle(context) {
    console.log('Player is running');
    context.setState(new JumpingState());
  }
}

class JumpingState extends State {
  handle(context) {
    console.log('Player is jumping');
    context.setState(new IdleState());
  }
}

// Context
class Player {
  constructor() {
    this.state = new IdleState();
  }

  setState(state) {
    this.state = state;
  }

  action() {
    this.state.handle(this);
  }
}

// Usage
const player = new Player();
player.action(); // Idle -> Running
player.action(); // Running -> Jumping
player.action(); // Jumping -> Idle

// ============================================
// 5. CHAIN OF RESPONSIBILITY
// ============================================

/**
 * CHAIN OF RESPONSIBILITY: Pass request along chain of handlers
 * 
 * Use Cases:
 * - Request processing
 * - Middleware chains
 * - Event handling
 * - Validation chains
 */

// Handler Interface
class Handler {
  setNext(handler) {
    this.next = handler;
    return handler;
  }

  handle(request) {
    if (this.next) {
      return this.next.handle(request);
    }
    return null;
  }
}

// Concrete Handlers
class AuthenticationHandler extends Handler {
  handle(request) {
    if (!request.token) {
      return { error: 'Authentication failed' };
    }
    console.log('Authentication passed');
    return super.handle(request);
  }
}

class AuthorizationHandler extends Handler {
  handle(request) {
    if (request.role !== 'admin') {
      return { error: 'Authorization failed' };
    }
    console.log('Authorization passed');
    return super.handle(request);
  }
}

class ValidationHandler extends Handler {
  handle(request) {
    if (!request.data || Object.keys(request.data).length === 0) {
      return { error: 'Validation failed' };
    }
    console.log('Validation passed');
    return super.handle(request);
  }
}

class ProcessingHandler extends Handler {
  handle(request) {
    console.log('Processing request...');
    return { success: true, data: request.data };
  }
}

// Usage
const auth = new AuthenticationHandler();
const authz = new AuthorizationHandler();
const validation = new ValidationHandler();
const processing = new ProcessingHandler();

// Build chain
auth.setNext(authz).setNext(validation).setNext(processing);

// Process requests
const request1 = {
  token: 'valid-token',
  role: 'admin',
  data: { name: 'John' }
};

const request2 = {
  token: null, // Will fail at authentication
  role: 'admin',
  data: { name: 'Jane' }
};

console.log(auth.handle(request1)); // Success
console.log(auth.handle(request2)); // Error: Authentication failed

// ============================================
// SUMMARY
// ============================================

/**
 * BEHAVIORAL PATTERNS SUMMARY:
 * 
 * Observer:
 * - One-to-many dependency
 * - Event-driven systems
 * - Notification systems
 * 
 * Strategy:
 * - Interchangeable algorithms
 * - Payment methods, sorting
 * - Runtime selection
 * 
 * Command:
 * - Encapsulate requests
 * - Undo/Redo
 * - Queue operations
 * 
 * State:
 * - Behavior changes with state
 * - State machines
 * - Game states
 * 
 * Chain of Responsibility:
 * - Pass request along chain
 * - Middleware, validation
 * - Request processing
 * 
 * SDE-1 FOCUS:
 * - Master Observer and Strategy
 * - Understand Command for undo/redo
 * - Know when to use each pattern
 * - Practice with examples
 */

export {
  Subject,
  Observer,
  EmailObserver,
  SMSObserver,
  PushObserver,
  NewsPublisher,
  Stock,
  StockObserver,
  SortStrategy,
  BubbleSort,
  QuickSort,
  MergeSort,
  Sorter,
  PaymentStrategy,
  CreditCardStrategy,
  PayPalStrategy,
  CryptoStrategy,
  PaymentProcessor,
  Command,
  Light,
  LightOnCommand,
  LightOffCommand,
  RemoteControl,
  State,
  IdleState,
  RunningState,
  JumpingState,
  Player,
  Handler,
  AuthenticationHandler,
  AuthorizationHandler,
  ValidationHandler,
  ProcessingHandler
};
