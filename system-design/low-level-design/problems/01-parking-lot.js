/**
 * ============================================
 * PARKING LOT SYSTEM - LLD
 * ============================================
 * 
 * Requirements:
 * - Multiple parking floors
 * - Multiple parking spots per floor
 * - Different vehicle types (Car, Motorcycle, Truck)
 * - Different spot types (Compact, Large, Handicapped)
 * - Entry and exit gates
 * - Payment system
 * - Ticket system
 */

// ============================================
// 1. ENUMS AND CONSTANTS
// ============================================

const VehicleType = {
  CAR: 'CAR',
  MOTORCYCLE: 'MOTORCYCLE',
  TRUCK: 'TRUCK'
};

const SpotType = {
  COMPACT: 'COMPACT',
  LARGE: 'LARGE',
  HANDICAPPED: 'HANDICAPPED',
  MOTORCYCLE: 'MOTORCYCLE'
};

const SpotStatus = {
  AVAILABLE: 'AVAILABLE',
  OCCUPIED: 'OCCUPIED',
  RESERVED: 'RESERVED'
};

const TicketStatus = {
  ACTIVE: 'ACTIVE',
  PAID: 'PAID',
  LOST: 'LOST'
};

// ============================================
// 2. VEHICLE CLASSES
// ============================================

class Vehicle {
  constructor(licensePlate, vehicleType) {
    this.licensePlate = licensePlate;
    this.vehicleType = vehicleType;
  }

  getLicensePlate() {
    return this.licensePlate;
  }

  getVehicleType() {
    return this.vehicleType;
  }
}

class Car extends Vehicle {
  constructor(licensePlate) {
    super(licensePlate, VehicleType.CAR);
  }
}

class Motorcycle extends Vehicle {
  constructor(licensePlate) {
    super(licensePlate, VehicleType.MOTORCYCLE);
  }
}

class Truck extends Vehicle {
  constructor(licensePlate) {
    super(licensePlate, VehicleType.TRUCK);
  }
}

// ============================================
// 3. PARKING SPOT
// ============================================

class ParkingSpot {
  constructor(id, spotType, floorNumber) {
    this.id = id;
    this.spotType = spotType;
    this.floorNumber = floorNumber;
    this.status = SpotStatus.AVAILABLE;
    this.vehicle = null;
  }

  parkVehicle(vehicle) {
    if (!this.isAvailable()) {
      throw new Error('Spot is not available');
    }

    if (!this.canFitVehicle(vehicle)) {
      throw new Error('Vehicle cannot fit in this spot');
    }

    this.vehicle = vehicle;
    this.status = SpotStatus.OCCUPIED;
  }

  removeVehicle() {
    if (this.isAvailable()) {
      throw new Error('No vehicle parked');
    }

    const vehicle = this.vehicle;
    this.vehicle = null;
    this.status = SpotStatus.AVAILABLE;
    return vehicle;
  }

  isAvailable() {
    return this.status === SpotStatus.AVAILABLE;
  }

  canFitVehicle(vehicle) {
    const vehicleType = vehicle.getVehicleType();
    
    switch (this.spotType) {
      case SpotType.COMPACT:
        return vehicleType === VehicleType.CAR || vehicleType === VehicleType.MOTORCYCLE;
      case SpotType.LARGE:
        return vehicleType === VehicleType.CAR || vehicleType === VehicleType.TRUCK;
      case SpotType.MOTORCYCLE:
        return vehicleType === VehicleType.MOTORCYCLE;
      case SpotType.HANDICAPPED:
        return true; // All vehicles can use handicapped spots
      default:
        return false;
    }
  }

  getId() {
    return this.id;
  }

  getSpotType() {
    return this.spotType;
  }

  getVehicle() {
    return this.vehicle;
  }
}

// ============================================
// 4. PARKING FLOOR
// ============================================

class ParkingFloor {
  constructor(floorNumber) {
    this.floorNumber = floorNumber;
    this.spots = [];
  }

  addSpot(spot) {
    this.spots.push(spot);
  }

  findAvailableSpot(vehicle) {
    return this.spots.find(spot => 
      spot.isAvailable() && spot.canFitVehicle(vehicle)
    );
  }

  parkVehicle(vehicle) {
    const spot = this.findAvailableSpot(vehicle);
    if (spot) {
      spot.parkVehicle(vehicle);
      return spot;
    }
    return null;
  }

  removeVehicle(vehicle) {
    const spot = this.spots.find(s => 
      s.getVehicle() && s.getVehicle().getLicensePlate() === vehicle.getLicensePlate()
    );
    
    if (spot) {
      spot.removeVehicle();
      return spot;
    }
    return null;
  }

  getAvailableSpotsCount() {
    return this.spots.filter(spot => spot.isAvailable()).length;
  }

  getFloorNumber() {
    return this.floorNumber;
  }
}

// ============================================
// 5. PARKING TICKET
// ============================================

class ParkingTicket {
  constructor(ticketNumber, vehicle, spot, entryTime) {
    this.ticketNumber = ticketNumber;
    this.vehicle = vehicle;
    this.spot = spot;
    this.entryTime = entryTime;
    this.exitTime = null;
    this.status = TicketStatus.ACTIVE;
    this.amount = 0;
  }

  calculateFee() {
    if (this.exitTime === null) {
      throw new Error('Vehicle has not exited');
    }

    const hours = Math.ceil((this.exitTime - this.entryTime) / (1000 * 60 * 60));
    const baseRate = 5; // $5 per hour
    this.amount = hours * baseRate;
    return this.amount;
  }

  markPaid() {
    this.status = TicketStatus.PAID;
  }

  setExitTime(exitTime) {
    this.exitTime = exitTime;
  }

  getTicketNumber() {
    return this.ticketNumber;
  }

  getVehicle() {
    return this.vehicle;
  }

  getSpot() {
    return this.spot;
  }

  getStatus() {
    return this.status;
  }
}

// ============================================
// 6. PARKING LOT
// ============================================

class ParkingLot {
  constructor(name, address) {
    this.name = name;
    this.address = address;
    this.floors = [];
    this.tickets = new Map();
    this.activeTickets = new Map();
    this.ticketCounter = 1;
  }

  addFloor(floor) {
    this.floors.push(floor);
  }

  parkVehicle(vehicle) {
    // Find available spot
    for (const floor of this.floors) {
      const spot = floor.findAvailableSpot(vehicle);
      if (spot) {
        spot.parkVehicle(vehicle);
        
        // Create ticket
        const ticket = new ParkingTicket(
          this.ticketCounter++,
          vehicle,
          spot,
          new Date()
        );
        
        this.tickets.set(ticket.getTicketNumber(), ticket);
        this.activeTickets.set(vehicle.getLicensePlate(), ticket);
        
        return ticket;
      }
    }
    
    throw new Error('No available spots');
  }

  exitVehicle(ticketNumber) {
    const ticket = this.tickets.get(ticketNumber);
    
    if (!ticket) {
      throw new Error('Invalid ticket');
    }

    if (ticket.getStatus() === TicketStatus.PAID) {
      throw new Error('Ticket already paid');
    }

    const vehicle = ticket.getVehicle();
    const spot = ticket.getSpot();
    
    // Remove vehicle from spot
    const floor = this.floors.find(f => f.getFloorNumber() === spot.floorNumber);
    floor.removeVehicle(vehicle);
    
    // Calculate fee
    ticket.setExitTime(new Date());
    const fee = ticket.calculateFee();
    
    // Remove from active tickets
    this.activeTickets.delete(vehicle.getLicensePlate());
    
    return { ticket, fee };
  }

  payTicket(ticketNumber, paymentMethod) {
    const ticket = this.tickets.get(ticketNumber);
    
    if (!ticket) {
      throw new Error('Invalid ticket');
    }

    if (ticket.getStatus() === TicketStatus.PAID) {
      throw new Error('Ticket already paid');
    }

    // Process payment
    const fee = ticket.calculateFee();
    paymentMethod.processPayment(fee);
    
    ticket.markPaid();
    
    return ticket;
  }

  getAvailableSpotsCount() {
    return this.floors.reduce((total, floor) => {
      return total + floor.getAvailableSpotsCount();
    }, 0);
  }

  getTotalSpotsCount() {
    return this.floors.reduce((total, floor) => {
      return total + floor.spots.length;
    }, 0);
  }
}

// ============================================
// 7. ENTRY AND EXIT GATES
// ============================================

class Gate {
  constructor(gateNumber, gateType) {
    this.gateNumber = gateNumber;
    this.gateType = gateType; // 'ENTRY' or 'EXIT'
  }

  getGateNumber() {
    return this.gateNumber;
  }

  getGateType() {
    return this.gateType;
  }
}

class EntryGate extends Gate {
  constructor(gateNumber, parkingLot) {
    super(gateNumber, 'ENTRY');
    this.parkingLot = parkingLot;
  }

  generateTicket(vehicle) {
    return this.parkingLot.parkVehicle(vehicle);
  }
}

class ExitGate extends Gate {
  constructor(gateNumber, parkingLot) {
    super(gateNumber, 'EXIT');
    this.parkingLot = parkingLot;
  }

  processExit(ticketNumber, paymentMethod) {
    // First pay
    const ticket = this.parkingLot.payTicket(ticketNumber, paymentMethod);
    
    // Then exit
    const result = this.parkingLot.exitVehicle(ticketNumber);
    
    return result;
  }
}

// ============================================
// 8. PAYMENT SYSTEM
// ============================================

class PaymentMethod {
  processPayment(amount) {
    throw new Error('Method must be implemented');
  }
}

class CashPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing cash payment of $${amount}`);
    return { success: true, method: 'Cash' };
  }
}

class CardPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing card payment of $${amount}`);
    return { success: true, method: 'Card' };
  }
}

// ============================================
// 9. USAGE EXAMPLE
// ============================================

// Setup parking lot
const parkingLot = new ParkingLot('Mall Parking', '123 Main St');

// Create floors
const floor1 = new ParkingFloor(1);
const floor2 = new ParkingFloor(2);

// Add spots to floor 1
floor1.addSpot(new ParkingSpot('1-1', SpotType.COMPACT, 1));
floor1.addSpot(new ParkingSpot('1-2', SpotType.COMPACT, 1));
floor1.addSpot(new ParkingSpot('1-3', SpotType.LARGE, 1));
floor1.addSpot(new ParkingSpot('1-4', SpotType.MOTORCYCLE, 1));
floor1.addSpot(new ParkingSpot('1-5', SpotType.HANDICAPPED, 1));

// Add spots to floor 2
floor2.addSpot(new ParkingSpot('2-1', SpotType.COMPACT, 2));
floor2.addSpot(new ParkingSpot('2-2', SpotType.LARGE, 2));

parkingLot.addFloor(floor1);
parkingLot.addFloor(floor2);

// Create gates
const entryGate = new EntryGate(1, parkingLot);
const exitGate = new ExitGate(1, parkingLot);

// Vehicle enters
const car = new Car('ABC123');
const ticket = entryGate.generateTicket(car);
console.log(`Ticket issued: ${ticket.getTicketNumber()}`);

// Vehicle exits
const paymentMethod = new CardPayment();
const result = exitGate.processExit(ticket.getTicketNumber(), paymentMethod);
console.log(`Fee: $${result.fee}`);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Vehicle: Car, Motorcycle, Truck
 * 2. ParkingSpot: Different types, can fit vehicles
 * 3. ParkingFloor: Contains spots
 * 4. ParkingLot: Manages floors and tickets
 * 5. ParkingTicket: Tracks entry/exit, calculates fee
 * 6. Gates: Entry and Exit gates
 * 7. Payment: Payment methods
 * 
 * DESIGN DECISIONS:
 * - Used enums for types
 * - Separate classes for vehicle types
 * - Spot can check if vehicle fits
 * - Ticket tracks time and calculates fee
 * - Payment processed before exit
 * 
 * PATTERNS USED:
 * - Strategy (Payment methods)
 * - Factory (Could create vehicles)
 */

export {
  VehicleType,
  SpotType,
  SpotStatus,
  TicketStatus,
  Vehicle,
  Car,
  Motorcycle,
  Truck,
  ParkingSpot,
  ParkingFloor,
  ParkingTicket,
  ParkingLot,
  Gate,
  EntryGate,
  ExitGate,
  PaymentMethod,
  CashPayment,
  CardPayment
};
