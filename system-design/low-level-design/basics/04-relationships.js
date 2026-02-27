/**
 * ============================================
 * RELATIONSHIPS BETWEEN CLASSES - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Association
 * - Aggregation
 * - Composition
 * - Dependency
 * - Inheritance (covered separately)
 */

// ============================================
// 1. ASSOCIATION
// ============================================

/**
 * ASSOCIATION: "Uses-a" relationship
 * 
 * Characteristics:
 * - Two classes know about each other
 * - Can be bidirectional or unidirectional
 * - Loose coupling
 * - Both can exist independently
 */

// Example: Teacher and Student
class Teacher {
  constructor(name) {
    this.name = name;
    this.students = []; // Association
  }

  addStudent(student) {
    this.students.push(student);
    student.addTeacher(this); // Bidirectional
  }

  teach() {
    console.log(`${this.name} is teaching ${this.students.length} students`);
  }
}

class Student {
  constructor(name) {
    this.name = name;
    this.teachers = []; // Association
  }

  addTeacher(teacher) {
    this.teachers.push(teacher);
  }

  study() {
    console.log(`${this.name} is studying`);
  }
}

// Usage
const teacher = new Teacher('Dr. Smith');
const student1 = new Student('Alice');
const student2 = new Student('Bob');

teacher.addStudent(student1);
teacher.addStudent(student2);

// Both can exist independently
// Association is loose - can be removed

// ============================================
// 2. AGGREGATION
// ============================================

/**
 * AGGREGATION: "Has-a" relationship (weak ownership)
 * 
 * Characteristics:
 * - Part can exist without whole
 * - Whole contains parts
 * - Parts can be shared
 * - "Has-a" but parts are independent
 */

// Example: Department and Employees
class Employee {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }

  getName() {
    return this.name;
  }
}

class Department {
  constructor(name) {
    this.name = name;
    this.employees = []; // Aggregation
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  removeEmployee(employee) {
    const index = this.employees.indexOf(employee);
    if (index > -1) {
      this.employees.splice(index, 1);
    }
  }

  getEmployees() {
    return this.employees;
  }
}

// Usage
const emp1 = new Employee(1, 'John');
const emp2 = new Employee(2, 'Jane');

const dept1 = new Department('Engineering');
dept1.addEmployee(emp1);
dept1.addEmployee(emp2);

// Employee can exist without department
// Employee can belong to multiple departments (shared)
const dept2 = new Department('Research');
dept2.addEmployee(emp1); // Same employee in different department

// ============================================
// 3. COMPOSITION
// ============================================

/**
 * COMPOSITION: "Has-a" relationship (strong ownership)
 * 
 * Characteristics:
 * - Part cannot exist without whole
 * - Whole owns parts
 * - Parts are created/destroyed with whole
 * - Strong coupling
 * - "Part-of" relationship
 */

// Example: House and Rooms
class Room {
  constructor(type, area) {
    this.type = type;
    this.area = area;
  }

  getType() {
    return this.type;
  }
}

class House {
  constructor(address) {
    this.address = address;
    this.rooms = []; // Composition
    // Rooms are created with house
    this.rooms.push(new Room('Living Room', 200));
    this.rooms.push(new Room('Bedroom', 150));
    this.rooms.push(new Room('Kitchen', 100));
  }

  addRoom(type, area) {
    this.rooms.push(new Room(type, area));
  }

  getRooms() {
    return this.rooms;
  }

  // When house is destroyed, rooms are destroyed too
  destroy() {
    this.rooms = [];
  }
}

// Usage
const house = new House('123 Main St');
// Rooms are part of house - cannot exist independently
// If house is destroyed, rooms are gone

// ============================================
// 4. DEPENDENCY
// ============================================

/**
 * DEPENDENCY: "Uses" relationship (temporary)
 * 
 * Characteristics:
 * - One class uses another
 * - Temporary relationship
 * - Usually through method parameters
 * - Loose coupling
 */

// Example: OrderProcessor depends on PaymentGateway
class PaymentGateway {
  processPayment(amount, cardNumber) {
    console.log(`Processing payment of $${amount}`);
    return { success: true, transactionId: 'TXN123' };
  }
}

class OrderProcessor {
  // Dependency: Uses PaymentGateway
  processOrder(order, paymentGateway) {
    const total = order.getTotal();
    const result = paymentGateway.processPayment(total, order.getCardNumber());
    
    if (result.success) {
      order.confirm();
      return { success: true, transactionId: result.transactionId };
    }
    
    return { success: false };
  }
}

// Usage
const order = new Order(1, customer);
const paymentGateway = new PaymentGateway();
const processor = new OrderProcessor();

// Dependency: processor uses paymentGateway (passed as parameter)
processor.processOrder(order, paymentGateway);

// ============================================
// 5. COMPARISON TABLE
// ============================================

/**
 * RELATIONSHIP TYPES:
 * 
 * Association:
 * - "Uses-a"
 * - Both independent
 * - Can be bidirectional
 * - Weakest coupling
 * 
 * Aggregation:
 * - "Has-a" (weak)
 * - Part can exist alone
 * - Parts can be shared
 * - Moderate coupling
 * 
 * Composition:
 * - "Has-a" (strong)
 * - Part cannot exist alone
 * - Parts owned by whole
 * - Strongest coupling
 * 
 * Dependency:
 * - "Uses" (temporary)
 * - Through parameters
 * - Temporary relationship
 * - Very loose coupling
 */

// ============================================
// 6. REAL-WORLD EXAMPLES
// ============================================

// Example 1: E-commerce System

// Association: Customer and Product (browsing)
class Customer {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.viewedProducts = []; // Association
  }

  viewProduct(product) {
    this.viewedProducts.push(product);
  }
}

// Aggregation: Shopping Cart and Items
class CartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = []; // Aggregation - items can exist without cart
  }

  addItem(product, quantity) {
    this.items.push(new CartItem(product, quantity));
  }
}

// Composition: Order and OrderItems
class OrderItem {
  constructor(product, quantity, price) {
    this.product = product;
    this.quantity = quantity;
    this.price = price;
  }
}

class Order {
  constructor(id, customer) {
    this.id = id;
    this.customer = customer;
    this.items = []; // Composition - items created with order
    this.status = 'PENDING';
  }

  addItem(product, quantity) {
    const item = new OrderItem(product, quantity, product.price);
    this.items.push(item);
  }
}

// Dependency: PaymentService depends on PaymentGateway
class PaymentService {
  processPayment(order, gateway) {
    // Dependency: gateway passed as parameter
    return gateway.processPayment(order.getTotal(), order.getCardNumber());
  }
}

// ============================================
// 7. UML NOTATION (For Interviews)
// ============================================

/**
 * UML RELATIONSHIP NOTATION:
 * 
 * Association:     ClassA -----> ClassB
 * Aggregation:     ClassA ◇----> ClassB  (diamond is hollow)
 * Composition:     ClassA ◆----> ClassB  (diamond is filled)
 * Dependency:      ClassA - - -> ClassB  (dashed arrow)
 * Inheritance:    ClassA --|> ClassB    (triangle arrow)
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Association: Uses-a, both independent
 * 2. Aggregation: Has-a (weak), part can exist alone
 * 3. Composition: Has-a (strong), part cannot exist alone
 * 4. Dependency: Uses (temporary), through parameters
 * 
 * WHEN TO USE:
 * - Association: When classes interact but are independent
 * - Aggregation: When parts can be shared or moved
 * - Composition: When parts are owned and destroyed together
 * - Dependency: When one class temporarily uses another
 * 
 * SDE-1 FOCUS:
 * - Understand each relationship type
 * - Know when to use which
 * - Draw relationships in interviews
 * - Explain coupling levels
 */

export {
  Teacher,
  Student,
  Employee,
  Department,
  Room,
  House,
  PaymentGateway,
  OrderProcessor,
  Customer,
  CartItem,
  ShoppingCart,
  OrderItem,
  Order,
  PaymentService
};
