/**
 * ============================================
 * DATE - Complete Guide to JavaScript Dates
 * ============================================
 * 
 * The Date object represents a single moment in time in a platform-independent format.
 * Dates are stored as the number of milliseconds since January 1, 1970 UTC.
 */

// ============================================
// 1. CREATING DATES
// ============================================

// Current date and time
const now = new Date();
console.log('Current date:', now);

// Specific date (year, month, day)
// Note: Month is 0-indexed (0 = January, 11 = December)
const date1 = new Date(2024, 0, 15); // January 15, 2024
console.log('Specific date:', date1);

// Date with time (year, month, day, hour, minute, second, millisecond)
const date2 = new Date(2024, 0, 15, 14, 30, 0, 0); // Jan 15, 2024, 2:30 PM
console.log('Date with time:', date2);

// Date from timestamp (milliseconds since Jan 1, 1970)
const timestamp = 1705324800000;
const date3 = new Date(timestamp);
console.log('Date from timestamp:', date3);

// Date from string
const date4 = new Date('2024-01-15');
console.log('Date from string:', date4);

const date5 = new Date('January 15, 2024');
console.log('Date from string format 2:', date5);

// Date.now() - Current timestamp
const currentTimestamp = Date.now();
console.log('Current timestamp:', currentTimestamp);

// Date.parse() - Parse date string to timestamp
const parsed = Date.parse('2024-01-15');
console.log('Parsed timestamp:', parsed);

// ============================================
// 2. GETTING DATE COMPONENTS
// ============================================

const date = new Date(2024, 0, 15, 14, 30, 45, 500);

// Get year
console.log('\n--- Getting Date Components ---');
console.log('Full year:', date.getFullYear()); // 2024
console.log('Year (deprecated):', date.getYear()); // 124 (year - 1900)

// Get month (0-11)
console.log('Month:', date.getMonth()); // 0 (January)
console.log('Month name:', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                             'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()]);

// Get day of month (1-31)
console.log('Date:', date.getDate()); // 15

// Get day of week (0-6, 0 = Sunday)
console.log('Day of week:', date.getDay()); // 1 (Monday)
console.log('Day name:', ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()]);

// Get hours (0-23)
console.log('Hours:', date.getHours()); // 14

// Get minutes (0-59)
console.log('Minutes:', date.getMinutes()); // 30

// Get seconds (0-59)
console.log('Seconds:', date.getSeconds()); // 45

// Get milliseconds (0-999)
console.log('Milliseconds:', date.getMilliseconds()); // 500

// Get timestamp
console.log('Timestamp:', date.getTime()); // Milliseconds since epoch

// UTC methods (get components in UTC)
console.log('\n--- UTC Methods ---');
console.log('UTC Year:', date.getUTCFullYear());
console.log('UTC Month:', date.getUTCMonth());
console.log('UTC Date:', date.getUTCDate());
console.log('UTC Hours:', date.getUTCHours());
console.log('UTC Minutes:', date.getUTCMinutes());
console.log('UTC Seconds:', date.getUTCSeconds());

// ============================================
// 3. SETTING DATE COMPONENTS
// ============================================

const setDate = new Date();

// Set year
setDate.setFullYear(2025);
console.log('\n--- Setting Date Components ---');
console.log('After setFullYear:', setDate);

// Set month (0-11)
setDate.setMonth(5); // June
console.log('After setMonth:', setDate);

// Set date
setDate.setDate(20);
console.log('After setDate:', setDate);

// Set hours
setDate.setHours(10);
console.log('After setHours:', setDate);

// Set minutes
setDate.setMinutes(15);
console.log('After setMinutes:', setDate);

// Set seconds
setDate.setSeconds(30);
console.log('After setSeconds:', setDate);

// Set milliseconds
setDate.setMilliseconds(100);
console.log('After setMilliseconds:', setDate);

// Set timestamp
setDate.setTime(1705324800000);
console.log('After setTime:', setDate);

// UTC set methods
const utcDate = new Date();
utcDate.setUTCFullYear(2025);
utcDate.setUTCMonth(5);
utcDate.setUTCDate(20);
utcDate.setUTCHours(10);
console.log('After UTC set methods:', utcDate);

// ============================================
// 4. DATE FORMATTING
// ============================================

const formatDate = new Date(2024, 0, 15, 14, 30, 45);

// toString() - Full date string
console.log('\n--- Date Formatting ---');
console.log('toString():', formatDate.toString());

// toDateString() - Date portion
console.log('toDateString():', formatDate.toDateString()); // "Mon Jan 15 2024"

// toTimeString() - Time portion
console.log('toTimeString():', formatDate.toTimeString());

// toISOString() - ISO 8601 format
console.log('toISOString():', formatDate.toISOString()); // "2024-01-15T14:30:45.000Z"

// toUTCString() - UTC string
console.log('toUTCString():', formatDate.toUTCString());

// toLocaleString() - Locale-specific format
console.log('toLocaleString():', formatDate.toLocaleString());
console.log('toLocaleString(en-US):', formatDate.toLocaleString('en-US'));
console.log('toLocaleString(fr-FR):', formatDate.toLocaleString('fr-FR'));

// toLocaleDateString() - Locale date
console.log('toLocaleDateString():', formatDate.toLocaleDateString());

// toLocaleTimeString() - Locale time
console.log('toLocaleTimeString():', formatDate.toLocaleTimeString());

// Custom formatting function
function formatCustom(date, format = 'YYYY-MM-DD HH:mm:ss') {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

console.log('Custom format:', formatCustom(formatDate));
console.log('Custom format 2:', formatCustom(formatDate, 'DD/MM/YYYY'));

// ============================================
// 5. DATE COMPARISON
// ============================================

const dateA = new Date(2024, 0, 15);
const dateB = new Date(2024, 0, 20);
const dateC = new Date(2024, 0, 15);

console.log('\n--- Date Comparison ---');
console.log('Date A:', dateA);
console.log('Date B:', dateB);
console.log('Date C:', dateC);

// Compare using timestamps
console.log('A < B?', dateA.getTime() < dateB.getTime()); // true
console.log('A > B?', dateA.getTime() > dateB.getTime()); // false
console.log('A === C?', dateA.getTime() === dateC.getTime()); // true

// Compare using comparison operators (converts to number)
console.log('A < B (direct)?', dateA < dateB); // true
console.log('A > B (direct)?', dateA > dateB); // false

// ============================================
// 6. DATE ARITHMETIC
// ============================================

const baseDate = new Date(2024, 0, 15);

// Add days
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

console.log('\n--- Date Arithmetic ---');
console.log('Base date:', baseDate);
console.log('Add 10 days:', addDays(baseDate, 10));
console.log('Subtract 5 days:', addDays(baseDate, -5));

// Add months
function addMonths(date, months) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

console.log('Add 2 months:', addMonths(baseDate, 2));
console.log('Subtract 1 month:', addMonths(baseDate, -1));

// Add years
function addYears(date, years) {
  const result = new Date(date);
  result.setFullYear(result.getFullYear() + years);
  return result;
}

console.log('Add 1 year:', addYears(baseDate, 1));

// Difference between dates
function daysDifference(date1, date2) {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

const date1_diff = new Date(2024, 0, 15);
const date2_diff = new Date(2024, 0, 25);
console.log('Days difference:', daysDifference(date1_diff, date2_diff)); // 10

// ============================================
// 7. PRACTICAL EXAMPLES
// ============================================

// Example 1: Get start/end of day
function getStartOfDay(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function getEndOfDay(date) {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}

const today = new Date();
console.log('\n--- Practical Examples ---');
console.log('Start of day:', getStartOfDay(today));
console.log('End of day:', getEndOfDay(today));

// Example 2: Check if date is today
function isToday(date) {
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

const testDate = new Date();
console.log('Is today?', isToday(testDate)); // true
console.log('Is today?', isToday(new Date(2023, 0, 1))); // false

// Example 3: Get age from birthdate
function getAge(birthDate) {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

const birthDate = new Date(1990, 5, 15);
console.log('Age:', getAge(birthDate));

// Example 4: Format relative time (e.g., "2 hours ago")
function getRelativeTime(date) {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return `${diffSecs} seconds ago`;
  if (diffMins < 60) return `${diffMins} minutes ago`;
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays < 30) return `${diffDays} days ago`;
  
  return date.toLocaleDateString();
}

const pastDate = new Date(Date.now() - 2 * 60 * 60 * 1000); // 2 hours ago
console.log('Relative time:', getRelativeTime(pastDate));

// Example 5: Get all days in a month
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

console.log('Days in Feb 2024:', getDaysInMonth(2024, 1)); // 29 (leap year)
console.log('Days in Feb 2023:', getDaysInMonth(2023, 1)); // 28

// Example 6: Check if year is leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log('Is 2024 leap year?', isLeapYear(2024)); // true
console.log('Is 2023 leap year?', isLeapYear(2023)); // false

// Example 7: Get week number
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

console.log('Week number:', getWeekNumber(new Date()));

// ============================================
// 8. TIMEZONE HANDLING
// ============================================

const tzDate = new Date();

console.log('\n--- Timezone Handling ---');
console.log('Local time:', tzDate.toString());
console.log('UTC time:', tzDate.toUTCString());
console.log('ISO string:', tzDate.toISOString());

// Get timezone offset in minutes
console.log('Timezone offset (minutes):', tzDate.getTimezoneOffset());

// Convert to specific timezone (using toLocaleString)
console.log('New York time:', tzDate.toLocaleString('en-US', { timeZone: 'America/New_York' }));
console.log('Tokyo time:', tzDate.toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }));
console.log('London time:', tzDate.toLocaleString('en-US', { timeZone: 'Europe/London' }));

// ============================================
// 9. DATE VALIDATION
// ============================================

function isValidDate(date) {
  return date instanceof Date && !isNaN(date.getTime());
}

console.log('\n--- Date Validation ---');
console.log('Valid date?', isValidDate(new Date())); // true
console.log('Valid date?', isValidDate(new Date('invalid'))); // false
console.log('Valid date?', isValidDate(new Date(2024, 0, 15))); // true

// ============================================
// SUMMARY
// ============================================
/*
Key Date Methods:

Creation:
- new Date() - Current date/time
- new Date(year, month, day, hour, minute, second, ms)
- new Date(timestamp)
- new Date(dateString)
- Date.now() - Current timestamp
- Date.parse() - Parse string to timestamp

Getting Components:
- getFullYear() - Year (4 digits)
- getMonth() - Month (0-11)
- getDate() - Day of month (1-31)
- getDay() - Day of week (0-6)
- getHours() - Hours (0-23)
- getMinutes() - Minutes (0-59)
- getSeconds() - Seconds (0-59)
- getMilliseconds() - Milliseconds (0-999)
- getTime() - Timestamp

Setting Components:
- setFullYear(), setMonth(), setDate()
- setHours(), setMinutes(), setSeconds()
- setMilliseconds(), setTime()

Formatting:
- toString(), toDateString(), toTimeString()
- toISOString(), toUTCString()
- toLocaleString(), toLocaleDateString(), toLocaleTimeString()

Important Notes:
- Months are 0-indexed (0 = January, 11 = December)
- Always use getFullYear() instead of getYear()
- Use getTime() for date comparisons
- Be aware of timezone differences
- Date objects are mutable
*/
