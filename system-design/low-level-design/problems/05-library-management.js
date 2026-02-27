/**
 * ============================================
 * LIBRARY MANAGEMENT SYSTEM - LLD
 * ============================================
 * 
 * Requirements:
 * - Books (different types: Book, Journal, Magazine)
 * - Members (Student, Faculty)
 * - Book lending/returning
 * - Reservations
 * - Fine calculation
 * - Search functionality
 */

// ============================================
// 1. ENUMS AND CONSTANTS
// ============================================

const BookStatus = {
  AVAILABLE: 'AVAILABLE',
  BORROWED: 'BORROWED',
  RESERVED: 'RESERVED',
  LOST: 'LOST'
};

const MemberType = {
  STUDENT: 'STUDENT',
  FACULTY: 'FACULTY'
};

const ReservationStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

// ============================================
// 2. BOOK ITEM
// ============================================

class BookItem {
  constructor(barcode, book) {
    this.barcode = barcode;
    this.book = book;
    this.status = BookStatus.AVAILABLE;
    this.dueDate = null;
    this.borrowedBy = null;
  }

  borrow(member, dueDate) {
    if (this.status !== BookStatus.AVAILABLE) {
      throw new Error('Book is not available');
    }
    this.status = BookStatus.BORROWED;
    this.dueDate = dueDate;
    this.borrowedBy = member;
  }

  return() {
    if (this.status !== BookStatus.BORROWED) {
      throw new Error('Book is not borrowed');
    }
    this.status = BookStatus.AVAILABLE;
    this.dueDate = null;
    const member = this.borrowedBy;
    this.borrowedBy = null;
    return member;
  }

  reserve(member) {
    if (this.status === BookStatus.AVAILABLE) {
      throw new Error('Book is available, cannot reserve');
    }
    this.status = BookStatus.RESERVED;
  }

  isAvailable() {
    return this.status === BookStatus.AVAILABLE;
  }

  getBarcode() {
    return this.barcode;
  }

  getBook() {
    return this.book;
  }
}

// ============================================
// 3. BOOK
// ============================================

class Book {
  constructor(isbn, title, author, publicationYear, category) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.publicationYear = publicationYear;
    this.category = category;
    this.copies = [];
  }

  addCopy(barcode) {
    this.copies.push(new BookItem(barcode, this));
  }

  getAvailableCopies() {
    return this.copies.filter(copy => copy.isAvailable());
  }

  getTotalCopies() {
    return this.copies.length;
  }

  getISBN() {
    return this.isbn;
  }

  getTitle() {
    return this.title;
  }

  getAuthor() {
    return this.author;
  }
}

// ============================================
// 4. MEMBER
// ============================================

class Member {
  constructor(memberId, name, email, memberType) {
    this.memberId = memberId;
    this.name = name;
    this.email = email;
    this.memberType = memberType;
    this.borrowedBooks = [];
    this.reservations = [];
    this.totalFine = 0;
    this.maxBooksAllowed = memberType === MemberType.FACULTY ? 10 : 5;
    this.maxDaysAllowed = memberType === MemberType.FACULTY ? 60 : 30;
  }

  borrowBook(bookItem, dueDate) {
    if (this.borrowedBooks.length >= this.maxBooksAllowed) {
      throw new Error('Maximum books limit reached');
    }
    bookItem.borrow(this, dueDate);
    this.borrowedBooks.push(bookItem);
  }

  returnBook(bookItem) {
    const index = this.borrowedBooks.indexOf(bookItem);
    if (index === -1) {
      throw new Error('Book not borrowed by this member');
    }
    bookItem.return();
    this.borrowedBooks.splice(index, 1);
    
    // Calculate fine if overdue
    const fine = this.calculateFine(bookItem);
    this.totalFine += fine;
    
    return fine;
  }

  calculateFine(bookItem) {
    if (!bookItem.dueDate) {
      return 0;
    }

    const today = new Date();
    const dueDate = new Date(bookItem.dueDate);
    
    if (today <= dueDate) {
      return 0;
    }

    const daysOverdue = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    const finePerDay = 1; // $1 per day
    return daysOverdue * finePerDay;
  }

  reserveBook(book) {
    const availableCopy = book.getAvailableCopies()[0];
    if (availableCopy) {
      throw new Error('Book is available, cannot reserve');
    }
    
    const reservation = {
      book,
      member: this,
      status: ReservationStatus.PENDING,
      createdAt: new Date()
    };
    
    this.reservations.push(reservation);
    return reservation;
  }

  getMemberId() {
    return this.memberId;
  }

  getBorrowedBooks() {
    return this.borrowedBooks;
  }
}

// ============================================
// 5. LIBRARY
// ============================================

class Library {
  constructor(name, address) {
    this.name = name;
    this.address = address;
    this.books = new Map(); // ISBN -> Book
    this.members = new Map(); // memberId -> Member
    this.transactions = [];
  }

  addBook(book) {
    this.books.set(book.getISBN(), book);
  }

  registerMember(member) {
    this.members.set(member.getMemberId(), member);
  }

  searchBooks(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    for (const book of this.books.values()) {
      if (book.getTitle().toLowerCase().includes(lowerQuery) ||
          book.getAuthor().toLowerCase().includes(lowerQuery) ||
          book.getISBN().toLowerCase().includes(lowerQuery)) {
        results.push({
          book,
          availableCopies: book.getAvailableCopies().length,
          totalCopies: book.getTotalCopies()
        });
      }
    }

    return results;
  }

  borrowBook(memberId, isbn) {
    const member = this.members.get(memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    const book = this.books.get(isbn);
    if (!book) {
      throw new Error('Book not found');
    }

    const availableCopy = book.getAvailableCopies()[0];
    if (!availableCopy) {
      throw new Error('No available copies');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + member.maxDaysAllowed);

    member.borrowBook(availableCopy, dueDate);

    this.transactions.push({
      type: 'BORROW',
      memberId,
      isbn,
      barcode: availableCopy.getBarcode(),
      date: new Date()
    });

    return {
      bookItem: availableCopy,
      dueDate
    };
  }

  returnBook(memberId, barcode) {
    const member = this.members.get(memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    const bookItem = member.borrowedBooks.find(b => b.getBarcode() === barcode);
    if (!bookItem) {
      throw new Error('Book not borrowed by this member');
    }

    const fine = member.returnBook(bookItem);

    this.transactions.push({
      type: 'RETURN',
      memberId,
      barcode,
      fine,
      date: new Date()
    });

    return {
      fine,
      totalFine: member.totalFine
    };
  }

  reserveBook(memberId, isbn) {
    const member = this.members.get(memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    const book = this.books.get(isbn);
    if (!book) {
      throw new Error('Book not found');
    }

    return member.reserveBook(book);
  }

  payFine(memberId, amount) {
    const member = this.members.get(memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    if (amount > member.totalFine) {
      throw new Error('Amount exceeds total fine');
    }

    member.totalFine -= amount;
    return member.totalFine;
  }
}

// ============================================
// 6. USAGE EXAMPLE
// ============================================

// Setup
const library = new Library('City Library', '123 Main St');

// Add books
const book1 = new Book('ISBN001', 'Design Patterns', 'Gang of Four', 1994, 'Programming');
book1.addCopy('BC001');
book1.addCopy('BC002');
library.addBook(book1);

const book2 = new Book('ISBN002', 'Clean Code', 'Robert Martin', 2008, 'Programming');
book2.addCopy('BC003');
library.addBook(book2);

// Register members
const student = new Member(1, 'John Doe', 'john@example.com', MemberType.STUDENT);
const faculty = new Member(2, 'Jane Smith', 'jane@example.com', MemberType.FACULTY);

library.registerMember(student);
library.registerMember(faculty);

// Search books
const results = library.searchBooks('Design');
console.log(results);

// Borrow book
const borrowResult = library.borrowBook(1, 'ISBN001');
console.log(`Book borrowed, due date: ${borrowResult.dueDate}`);

// Return book (after some time)
const returnResult = library.returnBook(1, 'BC001');
console.log(`Fine: $${returnResult.fine}, Total fine: $${returnResult.totalFine}`);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Book: Represents a book with multiple copies
 * 2. BookItem: Individual copy of a book
 * 3. Member: Library members (Student/Faculty)
 * 4. Library: Main system managing books and members
 * 
 * DESIGN DECISIONS:
 * - Separate Book and BookItem (one book, multiple copies)
 * - Different limits for Student vs Faculty
 * - Fine calculation based on overdue days
 * - Reservation system for unavailable books
 * 
 * FEATURES:
 * - Book search
 * - Borrow/Return
 * - Fine calculation
 * - Reservations
 * - Transaction history
 */

export {
  BookStatus,
  MemberType,
  ReservationStatus,
  BookItem,
  Book,
  Member,
  Library
};
