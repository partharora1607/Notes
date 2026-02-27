/**
 * ============================================
 * MONGODB CRUD OPERATIONS
 * ============================================
 * 
 * 1. Create Operations
 * 2. Read Operations
 * 3. Update Operations
 * 4. Delete Operations
 * 5. Multiple Examples
 */

const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  isActive: Boolean
});

const User = mongoose.model('User', userSchema);

// ============================================
// 1. CREATE OPERATIONS
// ============================================

/**
 * CREATE METHODS:
 * 
 * - save() - Save single document
 * - create() - Create and save
 * - insertOne() - Insert one (native)
 * - insertMany() - Insert multiple
 */

// Method 1: save()
const createUserWithSave = async () => {
  const user = new User({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    isActive: true
  });
  
  const savedUser = await user.save();
  console.log('User created:', savedUser);
  return savedUser;
};

// Method 2: create()
const createUserWithCreate = async () => {
  const user = await User.create({
    name: 'Jane Doe',
    email: 'jane@example.com',
    age: 25,
    isActive: true
  });
  
  console.log('User created:', user);
  return user;
};

// Method 3: insertMany()
const createMultipleUsers = async () => {
  const users = await User.insertMany([
    { name: 'Alice', email: 'alice@example.com', age: 28 },
    { name: 'Bob', email: 'bob@example.com', age: 32 },
    { name: 'Charlie', email: 'charlie@example.com', age: 27 }
  ]);
  
  console.log('Users created:', users);
  return users;
};

// ============================================
// 2. READ OPERATIONS
// ============================================

/**
 * READ METHODS:
 * 
 * - find() - Find multiple
 * - findOne() - Find one
 * - findById() - Find by ID
 * - findOneAndUpdate() - Find and update
 * - countDocuments() - Count documents
 */

// Find All
const findAllUsers = async () => {
  const users = await User.find();
  console.log('All users:', users);
  return users;
};

// Find with Filter
const findActiveUsers = async () => {
  const users = await User.find({ isActive: true });
  console.log('Active users:', users);
  return users;
};

// Find One
const findOneUser = async () => {
  const user = await User.findOne({ email: 'john@example.com' });
  console.log('User:', user);
  return user;
};

// Find By ID
const findUserById = async (userId) => {
  const user = await User.findById(userId);
  console.log('User:', user);
  return user;
};

// Find with Select (Projection)
const findUsersWithSelect = async () => {
  const users = await User.find().select('name email');
  // Only returns name and email fields
  return users;
};

// Find with Limit and Skip (Pagination)
const findUsersPaginated = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const users = await User.find()
    .skip(skip)
    .limit(limit);
  return users;
};

// Find with Sort
const findUsersSorted = async () => {
  const users = await User.find().sort({ age: -1 }); // Descending
  return users;
};

// Count Documents
const countUsers = async () => {
  const count = await User.countDocuments({ isActive: true });
  console.log('Active users count:', count);
  return count;
};

// ============================================
// 3. UPDATE OPERATIONS
// ============================================

/**
 * UPDATE METHODS:
 * 
 * - save() - Save after modification
 * - updateOne() - Update one document
 * - updateMany() - Update multiple
 * - findByIdAndUpdate() - Find and update
 * - findOneAndUpdate() - Find one and update
 */

// Method 1: save() (after modification)
const updateUserWithSave = async (userId) => {
  const user = await User.findById(userId);
  if (user) {
    user.name = 'Updated Name';
    user.age = 31;
    const updatedUser = await user.save();
    return updatedUser;
  }
};

// Method 2: updateOne()
const updateOneUser = async (userId) => {
  const result = await User.updateOne(
    { _id: userId },
    { $set: { name: 'Updated Name', age: 31 } }
  );
  console.log('Updated:', result.modifiedCount);
  return result;
};

// Method 3: updateMany()
const updateManyUsers = async () => {
  const result = await User.updateMany(
    { isActive: false },
    { $set: { isActive: true } }
  );
  console.log('Updated:', result.modifiedCount);
  return result;
};

// Method 4: findByIdAndUpdate()
const findByIdAndUpdate = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { name: 'New Name' } },
    { new: true }  // Return updated document
  );
  return user;
};

// Method 5: findOneAndUpdate()
const findOneAndUpdate = async (email) => {
  const user = await User.findOneAndUpdate(
    { email: email },
    { $set: { age: 35 } },
    { new: true }
  );
  return user;
};

// Update Operators
const updateWithOperators = async (userId) => {
  // $set - Set field value
  await User.updateOne({ _id: userId }, { $set: { name: 'New Name' } });
  
  // $inc - Increment value
  await User.updateOne({ _id: userId }, { $inc: { age: 1 } });
  
  // $push - Add to array
  await User.updateOne({ _id: userId }, { $push: { tags: 'new-tag' } });
  
  // $pull - Remove from array
  await User.updateOne({ _id: userId }, { $pull: { tags: 'old-tag' } });
  
  // $unset - Remove field
  await User.updateOne({ _id: userId }, { $unset: { tempField: '' } });
};

// ============================================
// 4. DELETE OPERATIONS
// ============================================

/**
 * DELETE METHODS:
 * 
 * - remove() - Remove document (deprecated)
 * - deleteOne() - Delete one
 * - deleteMany() - Delete multiple
 * - findByIdAndDelete() - Find and delete
 * - findOneAndDelete() - Find one and delete
 */

// Method 1: deleteOne()
const deleteOneUser = async (userId) => {
  const result = await User.deleteOne({ _id: userId });
  console.log('Deleted:', result.deletedCount);
  return result;
};

// Method 2: deleteMany()
const deleteManyUsers = async () => {
  const result = await User.deleteMany({ isActive: false });
  console.log('Deleted:', result.deletedCount);
  return result;
};

// Method 3: findByIdAndDelete()
const findByIdAndDelete = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  return user;  // Returns deleted document
};

// Method 4: findOneAndDelete()
const findOneAndDelete = async (email) => {
  const user = await User.findOneAndDelete({ email: email });
  return user;
};

// ============================================
// 5. COMPLETE CRUD EXAMPLES
// ============================================

/**
 * COMPLETE USER MANAGEMENT:
 */

// Create User
const createUser = async (userData) => {
  try {
    const user = await User.create(userData);
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get All Users
const getAllUsers = async () => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return { success: true, users };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get User By ID
const getUserById = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update User
const updateUser = async (userId, updateData) => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete User
const deleteUser = async (userId) => {
  try {
    const user = await User.findByIdAndDelete(userId);
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// 6. BULK OPERATIONS
// ============================================

/**
 * BULK OPERATIONS:
 * 
 * Perform multiple operations efficiently.
 */

// Bulk Write
const bulkOperations = async () => {
  const operations = [
    { insertOne: { document: { name: 'User1', email: 'user1@example.com' } } },
    { updateOne: { filter: { name: 'User2' }, update: { $set: { age: 30 } } } },
    { deleteOne: { filter: { name: 'User3' } } }
  ];
  
  const result = await User.bulkWrite(operations);
  console.log('Bulk operations result:', result);
  return result;
};

// ============================================
// SUMMARY
// ============================================

/**
 * CRUD OPERATIONS SUMMARY:
 * 
 * CREATE:
 * - save() - Save document
 * - create() - Create and save
 * - insertMany() - Create multiple
 * 
 * READ:
 * - find() - Find multiple
 * - findOne() - Find one
 * - findById() - Find by ID
 * 
 * UPDATE:
 * - save() - Save after modification
 * - updateOne() - Update one
 * - updateMany() - Update multiple
 * - findByIdAndUpdate() - Find and update
 * 
 * DELETE:
 * - deleteOne() - Delete one
 * - deleteMany() - Delete multiple
 * - findByIdAndDelete() - Find and delete
 */