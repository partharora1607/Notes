/**
 * ============================================
 * IMMUTABILITY IN JAVASCRIPT
 * ============================================
 * 
 * Truly Immutable (by design)
 * --------------------------------------------
 * 1️⃣ Primitive Types (ALL primitives are immutable)
 * 
 * (Primitive types means values that are not objects and have no properties or methods)
 * 
 Strings are primitives in JavaScript
Primitives are compared by value, not by reference
You cannot observe or rely on string references in JS
where as, arrays etc are compared by references and not by values
 * 
 * In JavaScript, every primitive value is immutable — you can't change it in-place.
 * 
 * | Type     | Example           | Mutable? |
 * |----------|-------------------|----------|
 * | String   | "hello"           | ❌ No    |
 * | Number   | 42                | ❌ No    |
 * | BigInt   | 123n              | ❌ No    |
 * | Boolean  | true              | ❌ No    |
 * | Undefined| undefined         | ❌ No    |
 * | Null     | null              | ❌ No    |
 * | Symbol   | Symbol("id")      | ❌ No    |
 * 
 * 
 * ❌ What is NOT Primitive?
 * --------------------------------------------
 * | Type        | Why not primitive?                  |
 * |-------------|-------------------------------------|
 * | Object      | Has properties, mutable             |
 * | Array       | Special kind of object              |
 * | Function    | Object with callable behavior       |
 * | Date        | Object                              |
 * | Map / Set   | Objects                             |
 * | Class       | Objects                             |
 * 
 * All non-primitive types are mutable.
 */
