/**
 * ============================================
 * BOOKMYSHOW - LLD
 * ============================================
 * 
 * Requirements:
 * - Multiple cities
 * - Multiple cinemas per city
 * - Multiple screens per cinema
 * - Movies and shows
 * - Seat booking
 * - Payment processing
 * - Booking confirmation
 */

// ============================================
// 1. ENUMS AND CONSTANTS
// ============================================

const SeatType = {
  REGULAR: 'REGULAR',
  PREMIUM: 'PREMIUM',
  RECLINER: 'RECLINER'
};

const SeatStatus = {
  AVAILABLE: 'AVAILABLE',
  BOOKED: 'BOOKED',
  RESERVED: 'RESERVED'
};

const BookingStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED'
};

// ============================================
// 2. SEAT
// ============================================

class Seat {
  constructor(row, number, seatType, price) {
    this.row = row;
    this.number = number;
    this.seatType = seatType;
    this.price = price;
    this.status = SeatStatus.AVAILABLE;
  }

  book() {
    if (this.status !== SeatStatus.AVAILABLE) {
      throw new Error('Seat is not available');
    }
    this.status = SeatStatus.RESERVED;
  }

  confirm() {
    if (this.status !== SeatStatus.RESERVED) {
      throw new Error('Seat is not reserved');
    }
    this.status = SeatStatus.BOOKED;
  }

  release() {
    if (this.status === SeatStatus.RESERVED) {
      this.status = SeatStatus.AVAILABLE;
    }
  }

  isAvailable() {
    return this.status === SeatStatus.AVAILABLE;
  }

  getPrice() {
    return this.price;
  }

  getId() {
    return `${this.row}${this.number}`;
  }
}

// ============================================
// 3. SCREEN
// ============================================

class Screen {
  constructor(id, name, totalSeats) {
    this.id = id;
    this.name = name;
    this.seats = this.initializeSeats(totalSeats);
  }

  initializeSeats(totalSeats) {
    const seats = [];
    const rows = Math.ceil(totalSeats / 10);
    
    for (let i = 0; i < rows; i++) {
      const row = String.fromCharCode(65 + i); // A, B, C, ...
      for (let j = 1; j <= 10; j++) {
        const seatType = i < 2 ? SeatType.PREMIUM : 
                        i < 4 ? SeatType.RECLINER : SeatType.REGULAR;
        const price = seatType === SeatType.PREMIUM ? 500 :
                     seatType === SeatType.RECLINER ? 800 : 300;
        seats.push(new Seat(row, j, seatType, price));
      }
    }
    
    return seats;
  }

  getSeat(row, number) {
    return this.seats.find(s => s.row === row && s.number === number);
  }

  getAvailableSeats() {
    return this.seats.filter(s => s.isAvailable());
  }

  getSeatsByType(seatType) {
    return this.seats.filter(s => s.seatType === seatType);
  }
}

// ============================================
// 4. MOVIE
// ============================================

class Movie {
  constructor(id, title, duration, genre, language) {
    this.id = id;
    this.title = title;
    this.duration = duration; // in minutes
    this.genre = genre;
    this.language = language;
  }

  getId() {
    return this.id;
  }

  getTitle() {
    return this.title;
  }

  getDuration() {
    return this.duration;
  }
}

// ============================================
// 5. SHOW
// ============================================

class Show {
  constructor(id, movie, screen, startTime) {
    this.id = id;
    this.movie = movie;
    this.screen = screen;
    this.startTime = startTime;
    this.endTime = new Date(startTime.getTime() + movie.getDuration() * 60000);
  }

  getId() {
    return this.id;
  }

  getMovie() {
    return this.movie;
  }

  getScreen() {
    return this.screen;
  }

  getStartTime() {
    return this.startTime;
  }

  getAvailableSeats() {
    return this.screen.getAvailableSeats();
  }

  bookSeats(seatIds) {
    const seats = seatIds.map(id => {
      const [row, number] = [id[0], parseInt(id.slice(1))];
      return this.screen.getSeat(row, number);
    });

    // Check all seats available
    for (const seat of seats) {
      if (!seat || !seat.isAvailable()) {
        throw new Error(`Seat ${seat?.getId()} is not available`);
      }
    }

    // Reserve all seats
    seats.forEach(seat => seat.book());
    return seats;
  }
}

// ============================================
// 6. CINEMA
// ============================================

class Cinema {
  constructor(id, name, city, address) {
    this.id = id;
    this.name = name;
    this.city = city;
    this.address = address;
    this.screens = [];
    this.shows = [];
  }

  addScreen(screen) {
    this.screens.push(screen);
  }

  addShow(show) {
    this.shows.push(show);
  }

  getShowsByMovie(movieId) {
    return this.shows.filter(show => show.getMovie().getId() === movieId);
  }

  getShowsByTime(startTime, endTime) {
    return this.shows.filter(show => {
      return show.getStartTime() >= startTime && show.getStartTime() <= endTime;
    });
  }
}

// ============================================
// 7. BOOKING
// ============================================

class Booking {
  constructor(id, user, show, seats) {
    this.id = id;
    this.user = user;
    this.show = show;
    this.seats = seats;
    this.status = BookingStatus.PENDING;
    this.createdAt = new Date();
    this.expiresAt = new Date(this.createdAt.getTime() + 15 * 60000); // 15 minutes
    this.totalAmount = this.calculateTotal();
  }

  calculateTotal() {
    return this.seats.reduce((total, seat) => total + seat.getPrice(), 0);
  }

  confirm() {
    if (this.status !== BookingStatus.PENDING) {
      throw new Error('Booking cannot be confirmed');
    }

    if (new Date() > this.expiresAt) {
      this.status = BookingStatus.EXPIRED;
      this.releaseSeats();
      throw new Error('Booking has expired');
    }

    this.seats.forEach(seat => seat.confirm());
    this.status = BookingStatus.CONFIRMED;
  }

  cancel() {
    if (this.status === BookingStatus.CONFIRMED) {
      this.releaseSeats();
      this.status = BookingStatus.CANCELLED;
    }
  }

  releaseSeats() {
    this.seats.forEach(seat => seat.release());
  }

  getId() {
    return this.id;
  }

  getTotalAmount() {
    return this.totalAmount;
  }

  getStatus() {
    return this.status;
  }
}

// ============================================
// 8. USER
// ============================================

class User {
  constructor(id, name, email, phone) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.bookings = [];
  }

  addBooking(booking) {
    this.bookings.push(booking);
  }

  getBookings() {
    return this.bookings;
  }
}

// ============================================
// 9. BOOKMYSHOW SYSTEM
// ============================================

class BookMyShow {
  constructor() {
    this.cities = new Map();
    this.cinemas = new Map();
    this.movies = new Map();
    this.users = new Map();
    this.bookings = new Map();
    this.bookingCounter = 1;
  }

  addCity(city) {
    this.cities.set(city, []);
  }

  addCinema(cinema) {
    this.cinemas.set(cinema.getId(), cinema);
    const city = cinema.city;
    if (!this.cities.has(city)) {
      this.addCity(city);
    }
    this.cities.get(city).push(cinema);
  }

  addMovie(movie) {
    this.movies.set(movie.getId(), movie);
  }

  registerUser(user) {
    this.users.set(user.id, user);
  }

  searchMovies(city, movieName = null) {
    const cinemas = this.cities.get(city) || [];
    const movies = new Map();

    cinemas.forEach(cinema => {
      cinema.shows.forEach(show => {
        const movie = show.getMovie();
        if (!movieName || movie.getTitle().toLowerCase().includes(movieName.toLowerCase())) {
          if (!movies.has(movie.getId())) {
            movies.set(movie.getId(), {
              movie,
              cinemas: []
            });
          }
          const cinemaInfo = movies.get(movie.getId());
          if (!cinemaInfo.cinemas.find(c => c.id === cinema.id)) {
            cinemaInfo.cinemas.push({
              cinema,
              shows: []
            });
          }
          const cinemaData = cinemaInfo.cinemas.find(c => c.id === cinema.id);
          cinemaData.shows.push(show);
        }
      });
    });

    return Array.from(movies.values());
  }

  bookTickets(userId, showId, seatIds) {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Find show
    let show = null;
    for (const cinema of this.cinemas.values()) {
      show = cinema.shows.find(s => s.getId() === showId);
      if (show) break;
    }

    if (!show) {
      throw new Error('Show not found');
    }

    // Book seats
    const seats = show.bookSeats(seatIds);

    // Create booking
    const booking = new Booking(
      this.bookingCounter++,
      user,
      show,
      seats
    );

    this.bookings.set(booking.getId(), booking);
    user.addBooking(booking);

    return booking;
  }

  confirmBooking(bookingId, paymentMethod) {
    const booking = this.bookings.get(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    // Process payment
    const amount = booking.getTotalAmount();
    paymentMethod.processPayment(amount);

    // Confirm booking
    booking.confirm();

    return booking;
  }

  cancelBooking(bookingId) {
    const booking = this.bookings.get(bookingId);
    if (!booking) {
      throw new Error('Booking not found');
    }

    booking.cancel();
    return booking;
  }
}

// ============================================
// 10. PAYMENT
// ============================================

class PaymentMethod {
  processPayment(amount) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing $${amount} via Credit Card`);
    return { success: true };
  }
}

// ============================================
// 11. USAGE EXAMPLE
// ============================================

// Setup
const bookMyShow = new BookMyShow();

// Add city
bookMyShow.addCity('Mumbai');

// Add cinema
const cinema = new Cinema(1, 'PVR Cinemas', 'Mumbai', 'Andheri');
const screen = new Screen(1, 'Screen 1', 100);
cinema.addScreen(screen);

// Add movie
const movie = new Movie(1, 'Avengers', 180, 'Action', 'English');
bookMyShow.addMovie(movie);

// Add show
const show = new Show(1, movie, screen, new Date('2024-12-25T18:00:00'));
cinema.addShow(show);

bookMyShow.addCinema(cinema);

// Register user
const user = new User(1, 'John Doe', 'john@example.com', '+1234567890');
bookMyShow.registerUser(user);

// Search movies
const results = bookMyShow.searchMovies('Mumbai', 'Avengers');
console.log(results);

// Book tickets
const booking = bookMyShow.bookTickets(1, 1, ['A1', 'A2', 'A3']);
console.log(`Booking created: ${booking.getId()}, Amount: $${booking.getTotalAmount()}`);

// Confirm booking
const payment = new CreditCardPayment();
const confirmedBooking = bookMyShow.confirmBooking(booking.getId(), payment);
console.log(`Booking confirmed: ${confirmedBooking.getId()}`);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Seat: Individual seat with status and price
 * 2. Screen: Contains seats
 * 3. Movie: Movie information
 * 4. Show: Movie showing at specific time
 * 5. Cinema: Contains screens and shows
 * 6. Booking: Tracks seat reservations
 * 7. User: System users
 * 8. BookMyShow: Main system orchestrator
 * 
 * DESIGN DECISIONS:
 * - Seat status: Available → Reserved → Booked
 * - Booking expiration: 15 minutes
 * - Seat types with different prices
 * - Payment before confirmation
 * 
 * PATTERNS USED:
 * - Strategy (Payment methods)
 * - Factory (Could create bookings)
 */

export {
  SeatType,
  SeatStatus,
  BookingStatus,
  Seat,
  Screen,
  Movie,
  Show,
  Cinema,
  Booking,
  User,
  BookMyShow,
  PaymentMethod,
  CreditCardPayment
};
