/**
 * ============================================
 * SHOPPING CART SYSTEM - LLD
 * ============================================
 * 
 * Requirements:
 * - Add/Remove items
 * - Update quantities
 * - Calculate totals
 * - Apply discounts/coupons
 * - Checkout process
 * - Multiple payment methods
 */

// ============================================
// 1. PRODUCT
// ============================================

class Product {
  constructor(id, name, price, description, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.description = description;
    this.stock = stock;
  }

  getId() {
    return this.id;
  }

  getName() {
    return this.name;
  }

  getPrice() {
    return this.price;
  }

  getStock() {
    return this.stock;
  }

  updateStock(quantity) {
    if (this.stock + quantity < 0) {
      throw new Error('Insufficient stock');
    }
    this.stock += quantity;
  }

  isAvailable(quantity) {
    return this.stock >= quantity;
  }
}

// ============================================
// 2. CART ITEM
// ============================================

class CartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  updateQuantity(quantity) {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    if (!this.product.isAvailable(quantity)) {
      throw new Error('Insufficient stock');
    }
    this.quantity = quantity;
  }

  getSubtotal() {
    return this.product.getPrice() * this.quantity;
  }

  getProduct() {
    return this.product;
  }

  getQuantity() {
    return this.quantity;
  }
}

// ============================================
// 3. DISCOUNT/COUPON
// ============================================

class Discount {
  constructor(code, discountType, value, minPurchase = 0) {
    this.code = code;
    this.discountType = discountType; // 'PERCENTAGE' or 'FIXED'
    this.value = value;
    this.minPurchase = minPurchase;
    this.isActive = true;
  }

  calculateDiscount(subtotal) {
    if (!this.isActive) {
      return 0;
    }

    if (subtotal < this.minPurchase) {
      return 0;
    }

    if (this.discountType === 'PERCENTAGE') {
      return (subtotal * this.value) / 100;
    } else {
      return Math.min(this.value, subtotal);
    }
  }

  getCode() {
    return this.code;
  }
}

// ============================================
// 4. SHOPPING CART
// ============================================

class ShoppingCart {
  constructor(userId) {
    this.userId = userId;
    this.items = new Map(); // productId -> CartItem
    this.discount = null;
    this.taxRate = 0.1; // 10% tax
  }

  addItem(product, quantity) {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }

    if (!product.isAvailable(quantity)) {
      throw new Error('Insufficient stock');
    }

    if (this.items.has(product.getId())) {
      const existingItem = this.items.get(product.getId());
      const newQuantity = existingItem.getQuantity() + quantity;
      
      if (!product.isAvailable(newQuantity)) {
        throw new Error('Insufficient stock');
      }
      
      existingItem.updateQuantity(newQuantity);
    } else {
      this.items.set(product.getId(), new CartItem(product, quantity));
    }
  }

  removeItem(productId) {
    if (!this.items.has(productId)) {
      throw new Error('Item not in cart');
    }
    this.items.delete(productId);
  }

  updateItemQuantity(productId, quantity) {
    if (!this.items.has(productId)) {
      throw new Error('Item not in cart');
    }

    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const item = this.items.get(productId);
    item.updateQuantity(quantity);
  }

  applyDiscount(discount) {
    this.discount = discount;
  }

  removeDiscount() {
    this.discount = null;
  }

  getSubtotal() {
    let subtotal = 0;
    for (const item of this.items.values()) {
      subtotal += item.getSubtotal();
    }
    return subtotal;
  }

  getDiscountAmount() {
    if (!this.discount) {
      return 0;
    }
    return this.discount.calculateDiscount(this.getSubtotal());
  }

  getTax() {
    const subtotal = this.getSubtotal();
    const discountAmount = this.getDiscountAmount();
    const taxableAmount = subtotal - discountAmount;
    return taxableAmount * this.taxRate;
  }

  getTotal() {
    const subtotal = this.getSubtotal();
    const discountAmount = this.getDiscountAmount();
    const tax = this.getTax();
    return subtotal - discountAmount + tax;
  }

  getItems() {
    return Array.from(this.items.values());
  }

  getItemCount() {
    return this.items.size;
  }

  getTotalQuantity() {
    let total = 0;
    for (const item of this.items.values()) {
      total += item.getQuantity();
    }
    return total;
  }

  clear() {
    this.items.clear();
    this.discount = null;
  }

  isEmpty() {
    return this.items.size === 0;
  }
}

// ============================================
// 5. PAYMENT
// ============================================

class PaymentMethod {
  processPayment(amount) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardPayment extends PaymentMethod {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }

  processPayment(amount) {
    console.log(`Processing $${amount} via Credit Card ending in ${this.cardNumber.slice(-4)}`);
    return { success: true, transactionId: 'CC123' };
  }
}

class PayPalPayment extends PaymentMethod {
  constructor(email) {
    super();
    this.email = email;
  }

  processPayment(amount) {
    console.log(`Processing $${amount} via PayPal: ${this.email}`);
    return { success: true, transactionId: 'PP456' };
  }
}

// ============================================
// 6. ORDER
// ============================================

class Order {
  constructor(orderId, cart, shippingAddress) {
    this.orderId = orderId;
    this.items = cart.getItems().map(item => ({
      product: item.getProduct(),
      quantity: item.getQuantity()
    }));
    this.subtotal = cart.getSubtotal();
    this.discountAmount = cart.getDiscountAmount();
    this.tax = cart.getTax();
    this.total = cart.getTotal();
    this.shippingAddress = shippingAddress;
    this.status = 'PENDING';
    this.createdAt = new Date();
  }

  confirm() {
    this.status = 'CONFIRMED';
  }

  ship() {
    if (this.status !== 'CONFIRMED') {
      throw new Error('Order must be confirmed before shipping');
    }
    this.status = 'SHIPPED';
  }

  cancel() {
    if (this.status === 'SHIPPED') {
      throw new Error('Cannot cancel shipped order');
    }
    this.status = 'CANCELLED';
  }

  getOrderId() {
    return this.orderId;
  }

  getTotal() {
    return this.total;
  }
}

// ============================================
// 7. CHECKOUT SERVICE
// ============================================

class CheckoutService {
  constructor() {
    this.orders = new Map();
    this.orderCounter = 1;
  }

  checkout(cart, shippingAddress, paymentMethod) {
    if (cart.isEmpty()) {
      throw new Error('Cart is empty');
    }

    // Validate stock
    for (const item of cart.getItems()) {
      const product = item.getProduct();
      if (!product.isAvailable(item.getQuantity())) {
        throw new Error(`Insufficient stock for ${product.getName()}`);
      }
    }

    // Process payment
    const total = cart.getTotal();
    const paymentResult = paymentMethod.processPayment(total);

    if (!paymentResult.success) {
      throw new Error('Payment failed');
    }

    // Create order
    const order = new Order(this.orderCounter++, cart, shippingAddress);
    order.confirm();

    // Update stock
    for (const item of cart.getItems()) {
      const product = item.getProduct();
      product.updateStock(-item.getQuantity());
    }

    // Clear cart
    cart.clear();

    this.orders.set(order.getOrderId(), order);

    return order;
  }

  getOrder(orderId) {
    return this.orders.get(orderId);
  }
}

// ============================================
// 8. USAGE EXAMPLE
// ============================================

// Create products
const product1 = new Product(1, 'Laptop', 999.99, 'Gaming Laptop', 10);
const product2 = new Product(2, 'Mouse', 29.99, 'Wireless Mouse', 50);
const product3 = new Product(3, 'Keyboard', 79.99, 'Mechanical Keyboard', 30);

// Create cart
const cart = new ShoppingCart(1);

// Add items
cart.addItem(product1, 1);
cart.addItem(product2, 2);
cart.addItem(product3, 1);

console.log(`Subtotal: $${cart.getSubtotal().toFixed(2)}`);
console.log(`Items: ${cart.getItemCount()}`);

// Apply discount
const discount = new Discount('SAVE10', 'PERCENTAGE', 10, 100);
cart.applyDiscount(discount);

console.log(`Discount: $${cart.getDiscountAmount().toFixed(2)}`);
console.log(`Tax: $${cart.getTax().toFixed(2)}`);
console.log(`Total: $${cart.getTotal().toFixed(2)}`);

// Checkout
const checkoutService = new CheckoutService();
const paymentMethod = new CreditCardPayment('1234567890123456', '123');
const shippingAddress = {
  street: '123 Main St',
  city: 'New York',
  state: 'NY',
  zip: '10001'
};

const order = checkoutService.checkout(cart, shippingAddress, paymentMethod);
console.log(`Order created: ${order.getOrderId()}, Total: $${order.getTotal().toFixed(2)}`);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Product: Represents items for sale
 * 2. CartItem: Product with quantity in cart
 * 3. ShoppingCart: Manages cart items and calculations
 * 4. Discount: Applies discounts/coupons
 * 5. Order: Represents completed purchase
 * 6. CheckoutService: Handles checkout process
 * 7. PaymentMethod: Payment processing
 * 
 * DESIGN DECISIONS:
 * - Map for O(1) item lookup
 * - Separate subtotal, discount, tax, total
 * - Stock validation before checkout
 * - Stock update after successful payment
 * - Clear cart after checkout
 * 
 * FEATURES:
 * - Add/Remove/Update items
 * - Discount application
 * - Tax calculation
 * - Stock management
 * - Payment processing
 * - Order creation
 */

export {
  Product,
  CartItem,
  Discount,
  ShoppingCart,
  PaymentMethod,
  CreditCardPayment,
  PayPalPayment,
  Order,
  CheckoutService
};
