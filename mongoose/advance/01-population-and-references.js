/**
 * ============================================
 * MONGOOSE POPULATION & REFERENCES
 * ============================================
 * 
 * 1. What is Population
 * 2. References
 * 3. Populate Basics
 * 4. Nested Population
 * 5. Virtual Population
 * 6. Multiple Examples
 */

const mongoose = require('mongoose');

// ============================================
// 1. WHAT IS POPULATION
// ============================================

/**
 * POPULATION:
 * 
 * Population is the process of automatically
 * replacing specified paths in a document with
 * documents from other collections.
 * 
 * Instead of storing full documents, store references.
 * Mongoose automatically fetches referenced documents.
 */

/**
 * WITHOUT POPULATION:
 * 
 * Store full object:
 * {
 *   user: { name: "John", email: "..." }
 * }
 * 
 * WITH POPULATION:
 * 
 * Store reference:
 * {
 *   user: ObjectId("...")
 * }
 * 
 * Then populate:
 * await Post.find().populate('user')
 */

// ============================================
// 2. REFERENCES
// ============================================

/**
 * CREATING REFERENCES:
 */

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', userSchema);

// Post Schema with Reference
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'  // Reference to User model
  }
});

const Post = mongoose.model('Post', postSchema);

// ============================================
// 3. POPULATE BASICS
// ============================================

/**
 * BASIC POPULATION:
 */

// Populate Single Reference
const populateAuthor = async () => {
  const posts = await Post.find().populate('author');
  // author field now contains full user document
  return posts;
};

// Populate with Select
const populateWithSelect = async () => {
  const posts = await Post.find().populate('author', 'name email');
  // Only populate name and email fields
  return posts;
};

// Populate with Conditions
const populateWithConditions = async () => {
  const posts = await Post.find().populate({
    path: 'author',
    match: { isActive: true },
    select: 'name email'
  });
  return posts;
};

// ============================================
// 4. NESTED POPULATION
// ============================================

/**
 * NESTED POPULATION:
 * 
 * Populate multiple levels.
 */

// Comment Schema
const commentSchema = new mongoose.Schema({
  text: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }
});

const Comment = mongoose.model('Comment', commentSchema);

// Nested Population
const nestedPopulation = async () => {
  const comments = await Comment.find()
    .populate('author')
    .populate({
      path: 'post',
      populate: {
        path: 'author'
      }
    });
  
  return comments;
};

// ============================================
// 5. MULTIPLE REFERENCES
// ============================================

/**
 * POPULATE MULTIPLE PATHS:
 */

// Populate Multiple Fields
const populateMultiple = async () => {
  const posts = await Post.find()
    .populate('author')
    .populate('category')
    .populate('tags');
  
  return posts;
};

// ============================================
// 6. VIRTUAL POPULATION
// ============================================

/**
 * VIRTUAL POPULATION:
 * 
 * Populate based on virtual field.
 */

// User Schema with Virtual
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author'
});

// Enable virtuals
userSchema.set('toJSON', { virtuals: true });

// Populate Virtual
const populateVirtual = async () => {
  const users = await User.find().populate('posts');
  return users;
};

// ============================================
// 7. POPULATION OPTIONS
// ============================================

/**
 * POPULATION OPTIONS:
 */

// Populate with Options
const populateWithOptions = async () => {
  const posts = await Post.find().populate({
    path: 'author',
    select: 'name email',
    match: { isActive: true },
    options: { sort: { name: 1 } },
    populate: {
      path: 'profile',
      select: 'bio avatar'
    }
  });
  
  return posts;
};

// ============================================
// 8. COMPLETE EXAMPLES
// ============================================

/**
 * EXAMPLE: Blog System
 */

// User Schema
const blogUserSchema = new mongoose.Schema({
  name: String,
  email: String
});

// Post Schema
const blogPostSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }]
});

// Comment Schema
const blogCommentSchema = new mongoose.Schema({
  text: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }
});

// Get Post with All Relations
const getPostWithRelations = async (postId) => {
  const post = await Post.findById(postId)
    .populate('author', 'name email')
    .populate('category', 'name')
    .populate({
      path: 'comments',
      populate: {
        path: 'author',
        select: 'name'
      }
    });
  
  return post;
};

// ============================================
// SUMMARY
// ============================================

/**
 * POPULATION & REFERENCES SUMMARY:
 * 
 * 1. References: Store ObjectId instead of full document
 * 2. Populate: Automatically fetch referenced documents
 * 3. Nested: Populate multiple levels
 * 4. Virtual: Populate based on virtual fields
 * 5. Options: Select, match, sort, populate nested
 */