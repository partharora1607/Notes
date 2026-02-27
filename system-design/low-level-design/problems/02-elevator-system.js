/**
 * ============================================
 * ELEVATOR SYSTEM - LLD
 * ============================================
 * 
 * Requirements:
 * - Multiple elevators
 * - Multiple floors
 * - Request handling (up/down)
 * - Elevator state (idle, moving, maintenance)
 * - Direction (up, down, idle)
 * - Door operations
 * - Weight capacity
 */

// ============================================
// 1. ENUMS AND CONSTANTS
// ============================================

const ElevatorState = {
  IDLE: 'IDLE',
  MOVING_UP: 'MOVING_UP',
  MOVING_DOWN: 'MOVING_DOWN',
  MAINTENANCE: 'MAINTENANCE'
};

const Direction = {
  UP: 'UP',
  DOWN: 'DOWN',
  IDLE: 'IDLE'
};

const DoorState = {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  OPENING: 'OPENING',
  CLOSING: 'CLOSING'
};

// ============================================
// 2. ELEVATOR REQUEST
// ============================================

class ElevatorRequest {
  constructor(floor, direction) {
    this.floor = floor;
    this.direction = direction;
    this.timestamp = Date.now();
  }

  getFloor() {
    return this.floor;
  }

  getDirection() {
    return this.direction;
  }
}

// ============================================
// 3. ELEVATOR
// ============================================

class Elevator {
  constructor(id, maxCapacity, totalFloors) {
    this.id = id;
    this.currentFloor = 0;
    this.state = ElevatorState.IDLE;
    this.direction = Direction.IDLE;
    this.doorState = DoorState.CLOSED;
    this.maxCapacity = maxCapacity;
    this.currentWeight = 0;
    this.totalFloors = totalFloors;
    this.requestQueue = [];
    this.destinationFloors = new Set();
  }

  moveToFloor(floor) {
    if (floor < 0 || floor >= this.totalFloors) {
      throw new Error('Invalid floor');
    }

    if (this.state === ElevatorState.MAINTENANCE) {
      throw new Error('Elevator is under maintenance');
    }

    if (floor === this.currentFloor) {
      return;
    }

    this.destinationFloors.add(floor);
    this.processRequests();
  }

  processRequests() {
    if (this.destinationFloors.size === 0) {
      this.state = ElevatorState.IDLE;
      this.direction = Direction.IDLE;
      return;
    }

    // Determine direction
    const nextFloor = this.getNextFloor();
    if (nextFloor > this.currentFloor) {
      this.direction = Direction.UP;
      this.state = ElevatorState.MOVING_UP;
    } else if (nextFloor < this.currentFloor) {
      this.direction = Direction.DOWN;
      this.state = ElevatorState.MOVING_DOWN;
    }

    // Simulate movement
    this.simulateMovement();
  }

  getNextFloor() {
    if (this.destinationFloors.size === 0) {
      return this.currentFloor;
    }

    const floors = Array.from(this.destinationFloors).sort((a, b) => a - b);

    if (this.direction === Direction.UP) {
      // Find next floor above current
      const next = floors.find(f => f > this.currentFloor);
      return next !== undefined ? next : Math.max(...floors);
    } else if (this.direction === Direction.DOWN) {
      // Find next floor below current
      const next = floors.reverse().find(f => f < this.currentFloor);
      return next !== undefined ? next : Math.min(...floors);
    } else {
      // Idle - go to closest floor
      return floors.reduce((closest, floor) => {
        return Math.abs(floor - this.currentFloor) < Math.abs(closest - this.currentFloor)
          ? floor
          : closest;
      });
    }
  }

  simulateMovement() {
    // Simulate moving to next floor
    const nextFloor = this.getNextFloor();
    
    if (nextFloor === this.currentFloor) {
      this.openDoor();
      this.destinationFloors.delete(this.currentFloor);
      setTimeout(() => {
        this.closeDoor();
        this.processRequests();
      }, 2000);
      return;
    }

    // Move one floor at a time
    if (nextFloor > this.currentFloor) {
      this.currentFloor++;
    } else {
      this.currentFloor--;
    }

    // Check if reached destination
    if (this.destinationFloors.has(this.currentFloor)) {
      this.openDoor();
      this.destinationFloors.delete(this.currentFloor);
      setTimeout(() => {
        this.closeDoor();
        this.processRequests();
      }, 2000);
    } else {
      // Continue moving
      setTimeout(() => this.simulateMovement(), 1000);
    }
  }

  openDoor() {
    if (this.state === ElevatorState.MAINTENANCE) {
      throw new Error('Elevator is under maintenance');
    }
    this.doorState = DoorState.OPENING;
    setTimeout(() => {
      this.doorState = DoorState.OPEN;
    }, 500);
  }

  closeDoor() {
    this.doorState = DoorState.CLOSING;
    setTimeout(() => {
      this.doorState = DoorState.CLOSED;
    }, 500);
  }

  addWeight(weight) {
    if (this.currentWeight + weight > this.maxCapacity) {
      throw new Error('Weight capacity exceeded');
    }
    this.currentWeight += weight;
  }

  removeWeight(weight) {
    this.currentWeight = Math.max(0, this.currentWeight - weight);
  }

  setMaintenance(maintenance) {
    this.state = maintenance ? ElevatorState.MAINTENANCE : ElevatorState.IDLE;
  }

  getCurrentFloor() {
    return this.currentFloor;
  }

  getState() {
    return this.state;
  }

  getDirection() {
    return this.direction;
  }

  isAvailable() {
    return this.state !== ElevatorState.MAINTENANCE && 
           this.currentWeight < this.maxCapacity;
  }
}

// ============================================
// 4. ELEVATOR CONTROLLER
// ============================================

class ElevatorController {
  constructor(totalFloors) {
    this.totalFloors = totalFloors;
    this.elevators = [];
  }

  addElevator(elevator) {
    this.elevators.push(elevator);
  }

  requestElevator(floor, direction) {
    if (floor < 0 || floor >= this.totalFloors) {
      throw new Error('Invalid floor');
    }

    // Find best elevator
    const bestElevator = this.findBestElevator(floor, direction);
    
    if (!bestElevator) {
      throw new Error('No available elevator');
    }

    bestElevator.moveToFloor(floor);
    return bestElevator;
  }

  findBestElevator(floor, direction) {
    const availableElevators = this.elevators.filter(e => e.isAvailable());

    if (availableElevators.length === 0) {
      return null;
    }

    // Find idle elevator on same floor
    const sameFloorIdle = availableElevators.find(e => 
      e.getCurrentFloor() === floor && e.getState() === ElevatorState.IDLE
    );
    if (sameFloorIdle) {
      return sameFloorIdle;
    }

    // Find closest idle elevator
    const idleElevators = availableElevators.filter(e => 
      e.getState() === ElevatorState.IDLE
    );
    if (idleElevators.length > 0) {
      return idleElevators.reduce((closest, elevator) => {
        const closestDist = Math.abs(closest.getCurrentFloor() - floor);
        const elevatorDist = Math.abs(elevator.getCurrentFloor() - floor);
        return elevatorDist < closestDist ? elevator : closest;
      });
    }

    // Find elevator moving in same direction
    const sameDirection = availableElevators.find(e => {
      const eDirection = e.getDirection();
      return (eDirection === Direction.UP && direction === Direction.UP && e.getCurrentFloor() < floor) ||
             (eDirection === Direction.DOWN && direction === Direction.DOWN && e.getCurrentFloor() > floor);
    });
    if (sameDirection) {
      return sameDirection;
    }

    // Return first available
    return availableElevators[0];
  }

  getStatus() {
    return this.elevators.map(e => ({
      id: e.id,
      floor: e.getCurrentFloor(),
      state: e.getState(),
      direction: e.getDirection()
    }));
  }
}

// ============================================
// 5. FLOOR BUTTON
// ============================================

class FloorButton {
  constructor(floor, direction, controller) {
    this.floor = floor;
    this.direction = direction;
    this.controller = controller;
  }

  press() {
    return this.controller.requestElevator(this.floor, this.direction);
  }
}

// ============================================
// 6. ELEVATOR BUTTON PANEL
// ============================================

class ElevatorButtonPanel {
  constructor(elevator, totalFloors) {
    this.elevator = elevator;
    this.totalFloors = totalFloors;
  }

  pressFloorButton(floor) {
    if (floor < 0 || floor >= this.totalFloors) {
      throw new Error('Invalid floor');
    }
    this.elevator.moveToFloor(floor);
  }

  pressOpenButton() {
    this.elevator.openDoor();
  }

  pressCloseButton() {
    this.elevator.closeDoor();
  }

  pressEmergencyButton() {
    // Move to ground floor and open door
    this.elevator.moveToFloor(0);
    this.elevator.openDoor();
  }
}

// ============================================
// 7. USAGE EXAMPLE
// ============================================

// Setup
const controller = new ElevatorController(10); // 10 floors (0-9)

const elevator1 = new Elevator(1, 1000, 10); // 1000 kg capacity
const elevator2 = new Elevator(2, 1000, 10);
const elevator3 = new Elevator(3, 1000, 10);

controller.addElevator(elevator1);
controller.addElevator(elevator2);
controller.addElevator(elevator3);

// Floor 5 requests elevator going up
const floor5Button = new FloorButton(5, Direction.UP, controller);
const elevator = floor5Button.press();
console.log(`Elevator ${elevator.id} assigned to floor 5`);

// Person enters elevator and presses floor 9
const panel = new ElevatorButtonPanel(elevator, 10);
panel.pressFloorButton(9);

// Check status
console.log(controller.getStatus());

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Elevator: Manages state, movement, doors
 * 2. ElevatorController: Assigns elevators to requests
 * 3. ElevatorRequest: Represents floor request
 * 4. FloorButton: Button on floor to call elevator
 * 5. ElevatorButtonPanel: Buttons inside elevator
 * 
 * DESIGN DECISIONS:
 * - State machine for elevator state
 * - Queue for destination floors
 * - Algorithm to find best elevator
 * - Weight capacity checking
 * - Door state management
 * 
 * ALGORITHMS:
 * - Find closest idle elevator
 * - Find elevator moving in same direction
 * - Process requests in direction
 */

export {
  ElevatorState,
  Direction,
  DoorState,
  ElevatorRequest,
  Elevator,
  ElevatorController,
  FloorButton,
  ElevatorButtonPanel
};
