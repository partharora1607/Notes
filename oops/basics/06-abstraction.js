/**
 * ============================================
 * ABSTRACTION
 * ============================================
 * 
 * 1. What is Abstraction
 * 2. Abstract Classes
 * 3. Interfaces
 * 4. Data Abstraction
 * 5. Benefits
 * 6. Multiple Examples
 */

// ============================================
// 1. WHAT IS ABSTRACTION
// ============================================

/**
 * ABSTRACTION:
 * 
 * Hide complex implementation details.
 * Show only essential features.
 * Focus on what, not how.
 * 
 * Benefits:
 * - Simplifies complexity
 * - Reduces complexity
 * - Easier to understand
 * - Better security
 */

// ============================================
// 2. ABSTRACT CLASSES
// ============================================

/**
 * ABSTRACT CLASSES:
 * 
 * Cannot be instantiated directly.
 * Contains abstract methods.
 * Must be extended.
 * Provides common interface.
 */

// Abstract Class Example (JavaScript doesn't have true abstract classes, but we can simulate)
class AbstractDatabase {
  constructor() {
    if (this.constructor === AbstractDatabase) {
      throw new Error("Cannot instantiate abstract class");
    }
  }
  
  // Abstract method (must be implemented by child)
  connect() {
    throw new Error("connect() must be implemented");
  }
  
  // Abstract method
  disconnect() {
    throw new Error("disconnect() must be implemented");
  }
  
  // Abstract method
  query(sql) {
    throw new Error("query() must be implemented");
  }
  
  // Concrete method (can be used as-is)
  executeTransaction(queries) {
    this.connect();
    try {
      queries.forEach(query => this.query(query));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      this.disconnect();
    }
  }
}

// Concrete implementation
class MySQLDatabase extends AbstractDatabase {
  constructor(host, port, database, username, password) {
    super();
    this.host = host;
    this.port = port;
    this.database = database;
    this.username = username;
    this.password = password;
    this.connection = null;
  }
  
  connect() {
    // Simulated connection
    this.connection = `mysql://${this.username}:${this.password}@${this.host}:${this.port}/${this.database}`;
    return "Connected to MySQL";
  }
  
  disconnect() {
    this.connection = null;
    return "Disconnected from MySQL";
  }
  
  query(sql) {
    if (!this.connection) {
      throw new Error("Not connected to database");
    }
    return `Executing on MySQL: ${sql}`;
  }
}

// Another concrete implementation
class PostgreSQLDatabase extends AbstractDatabase {
  constructor(host, port, database, username, password) {
    super();
    this.host = host;
    this.port = port;
    this.database = database;
    this.username = username;
    this.password = password;
    this.connection = null;
  }
  
  connect() {
    // Simulated connection
    this.connection = `postgresql://${this.username}:${this.password}@${this.host}:${this.port}/${this.database}`;
    return "Connected to PostgreSQL";
  }
  
  disconnect() {
    this.connection = null;
    return "Disconnected from PostgreSQL";
  }
  
  query(sql) {
    if (!this.connection) {
      throw new Error("Not connected to database");
    }
    return `Executing on PostgreSQL: ${sql}`;
  }
}

// Usage
const mysql = new MySQLDatabase("localhost", 3306, "mydb", "user", "pass");
const postgres = new PostgreSQLDatabase("localhost", 5432, "mydb", "user", "pass");

console.log(mysql.connect());
console.log(mysql.query("SELECT * FROM users"));
console.log(mysql.executeTransaction(["INSERT INTO users", "UPDATE users"]));

// ============================================
// 3. INTERFACES (Simulated in JavaScript)
// ============================================

/**
 * INTERFACES:
 * 
 * Contract that classes must follow.
 * Defines what methods must be implemented.
 * No implementation, only signature.
 */

// Interface-like pattern
class ILogger {
  log(message) {
    throw new Error("log() must be implemented");
  }
  
  error(message) {
    throw new Error("error() must be implemented");
  }
  
  warn(message) {
    throw new Error("warn() must be implemented");
  }
}

class ConsoleLogger extends ILogger {
  log(message) {
    console.log(`[LOG] ${message}`);
  }
  
  error(message) {
    console.error(`[ERROR] ${message}`);
  }
  
  warn(message) {
    console.warn(`[WARN] ${message}`);
  }
}

class FileLogger extends ILogger {
  constructor(filename) {
    super();
    this.filename = filename;
  }
  
  log(message) {
    // Simulated file writing
    return `Writing to ${this.filename}: [LOG] ${message}`;
  }
  
  error(message) {
    return `Writing to ${this.filename}: [ERROR] ${message}`;
  }
  
  warn(message) {
    return `Writing to ${this.filename}: [WARN] ${message}`;
  }
}

// ============================================
// 4. DATA ABSTRACTION
// ============================================

/**
 * DATA ABSTRACTION:
 * 
 * Hide internal data representation.
 * Expose only necessary operations.
 */

// Data Abstraction Example: Stack
class Stack {
  #items;  // Private property
  
  constructor() {
    this.#items = [];
  }
  
  // Public interface
  push(item) {
    this.#items.push(item);
  }
  
  pop() {
    if (this.isEmpty()) {
      throw new Error("Stack is empty");
    }
    return this.#items.pop();
  }
  
  peek() {
    if (this.isEmpty()) {
      throw new Error("Stack is empty");
    }
    return this.#items[this.#items.length - 1];
  }
  
  isEmpty() {
    return this.#items.length === 0;
  }
  
  size() {
    return this.#items.length;
  }
  
  // Internal implementation hidden
  // Users don't need to know it's an array
}

// Usage
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.pop());  // 3
console.log(stack.peek());  // 2
console.log(stack.size());  // 2

// ============================================
// 5. COMPLETE EXAMPLE: Media Player
// ============================================

/**
 * MEDIA PLAYER EXAMPLE:
 */

class MediaPlayer {
  constructor() {
    if (this.constructor === MediaPlayer) {
      throw new Error("Cannot instantiate abstract class");
    }
  }
  
  play() {
    throw new Error("play() must be implemented");
  }
  
  pause() {
    throw new Error("pause() must be implemented");
  }
  
  stop() {
    throw new Error("stop() must be implemented");
  }
  
  // Concrete method
  playPause() {
    // Abstract implementation - can be overridden
    return this.isPlaying() ? this.pause() : this.play();
  }
  
  isPlaying() {
    throw new Error("isPlaying() must be implemented");
  }
}

class AudioPlayer extends MediaPlayer {
  constructor(file) {
    super();
    this.file = file;
    this.playing = false;
  }
  
  play() {
    this.playing = true;
    return `Playing audio: ${this.file}`;
  }
  
  pause() {
    this.playing = false;
    return `Paused audio: ${this.file}`;
  }
  
  stop() {
    this.playing = false;
    return `Stopped audio: ${this.file}`;
  }
  
  isPlaying() {
    return this.playing;
  }
}

class VideoPlayer extends MediaPlayer {
  constructor(file) {
    super();
    this.file = file;
    this.playing = false;
  }
  
  play() {
    this.playing = true;
    return `Playing video: ${this.file}`;
  }
  
  pause() {
    this.playing = false;
    return `Paused video: ${this.file}`;
  }
  
  stop() {
    this.playing = false;
    return `Stopped video: ${this.file}`;
  }
  
  isPlaying() {
    return this.playing;
  }
}

// Usage
const audioPlayer = new AudioPlayer("song.mp3");
const videoPlayer = new VideoPlayer("movie.mp4");

console.log(audioPlayer.play());
console.log(videoPlayer.play());
console.log(audioPlayer.playPause());  // Pause
console.log(videoPlayer.playPause());  // Pause

// ============================================
// SUMMARY
// ============================================

/**
 * ABSTRACTION SUMMARY:
 * 
 * 1. Definition: Hide complexity, show essentials
 * 2. Abstract Classes: Cannot be instantiated, must be extended
 * 3. Interfaces: Contract for implementation
 * 4. Data Abstraction: Hide internal representation
 * 5. Benefits: Simplifies complexity, better security
 */