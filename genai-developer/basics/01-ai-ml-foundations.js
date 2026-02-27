/**
 * ============================================
 * AI / ML FOUNDATIONS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What is AI vs ML vs Deep Learning vs GenAI
 * - Supervised vs Unsupervised learning
 * - Training vs Inference
 * - Overfitting / Underfitting
 * - Parameters vs Hyperparameters
 * 
 * Focus: Conceptual understanding (not deep math)
 */

// ============================================
// 1. WHAT IS AI vs ML vs DEEP LEARNING vs GENAI
// ============================================

/**
 * ARTIFICIAL INTELLIGENCE (AI)
 * 
 * Definition: Machines that can perform tasks requiring human intelligence
 * 
 * Examples:
 * - Chess-playing computer
 * - Voice assistants (Siri, Alexa)
 * - Recommendation systems
 * - Image recognition
 * 
 * Scope: Broadest term
 */

class AIExample {
  // Rule-based AI (old approach)
  static playChess(board) {
    // Hard-coded rules
    if (this.isCheckmate(board)) {
      return 'Checkmate!';
    }
    // More rules...
  }

  // Modern AI (ML-based)
  static recognizeImage(image) {
    // Uses ML model
    return this.mlModel.predict(image);
  }
}

/**
 * MACHINE LEARNING (ML)
 * 
 * Definition: Subset of AI - systems that learn from data
 * 
 * Key Idea: Instead of programming rules, let data teach the system
 * 
 * Examples:
 * - Email spam detection
 * - Product recommendations
 * - Fraud detection
 * - Price prediction
 */

class MachineLearningExample {
  // Traditional Programming
  static traditionalApproach(input) {
    // Hard-coded rules
    if (input.includes('free')) return 'spam';
    if (input.includes('winner')) return 'spam';
    return 'not spam';
  }

  // Machine Learning Approach
  static mlApproach(input) {
    // Model learned from thousands of emails
    // Finds patterns we didn't explicitly code
    return this.trainedModel.predict(input);
  }
}

/**
 * DEEP LEARNING (DL)
 * 
 * Definition: Subset of ML using neural networks with multiple layers
 * 
 * Key Idea: Mimics how human brain works (neurons and connections)
 * 
 * Examples:
 * - Image recognition (CNNs)
 * - Speech recognition
 * - Natural language processing
 * - Self-driving cars
 */

class DeepLearningExample {
  // Simple Neural Network (conceptual)
  static neuralNetwork(input) {
    // Input layer
    const inputLayer = this.processInput(input);
    
    // Hidden layers (deep = many layers)
    let hidden = inputLayer;
    for (let layer of this.hiddenLayers) {
      hidden = this.activate(layer.process(hidden));
    }
    
    // Output layer
    return this.outputLayer.process(hidden);
  }
}

/**
 * GENERATIVE AI (GenAI)
 * 
 * Definition: AI that generates new content (text, images, code, etc.)
 * 
 * Key Idea: Creates new data, not just classifies existing data
 * 
 * Examples:
 * - ChatGPT (text generation)
 * - DALL-E (image generation)
 * - GitHub Copilot (code generation)
 * - Music generation
 */

class GenerativeAIExample {
  // Generative vs Discriminative
  static discriminative(input) {
    // Classifies: "Is this email spam?" → Yes/No
    return this.model.classify(input);
  }

  static generative(prompt) {
    // Generates: "Write an email about..." → New email text
    return this.model.generate(prompt);
  }
}

// ============================================
// 2. SUPERVISED vs UNSUPERVISED LEARNING
// ============================================

/**
 * SUPERVISED LEARNING
 * 
 * Definition: Learning from labeled data
 * 
 * Input: Data + Correct answers (labels)
 * Output: Model that can predict labels for new data
 * 
 * Examples:
 * - Email spam detection (labeled: spam/not spam)
 * - Image classification (labeled: cat/dog)
 * - Price prediction (labeled: actual prices)
 */

class SupervisedLearning {
  // Training data with labels
  static trainingData = [
    { text: 'Free money now!', label: 'spam' },
    { text: 'Meeting at 3pm', label: 'not spam' },
    { text: 'You won $1000!', label: 'spam' },
    { text: 'Project update', label: 'not spam' }
  ];

  // Model learns patterns
  static train() {
    // Model learns: "free", "won", "$" → spam
    // Model learns: "meeting", "project" → not spam
    console.log('Training on labeled data...');
  }

  // Predict on new data
  static predict(text) {
    // Uses learned patterns
    if (text.includes('free') || text.includes('won')) {
      return 'spam';
    }
    return 'not spam';
  }
}

/**
 * UNSUPERVISED LEARNING
 * 
 * Definition: Learning from unlabeled data
 * 
 * Input: Data without labels
 * Output: Discover hidden patterns or groups
 * 
 * Examples:
 * - Customer segmentation (group similar customers)
 * - Anomaly detection (find unusual patterns)
 * - Topic modeling (find topics in documents)
 */

class UnsupervisedLearning {
  // Data without labels
  static data = [
    { age: 25, income: 50000, purchases: 10 },
    { age: 30, income: 80000, purchases: 25 },
    { age: 22, income: 30000, purchases: 5 },
    { age: 35, income: 100000, purchases: 40 }
  ];

  // Clustering (grouping)
  static cluster() {
    // Discovers groups:
    // Group 1: Young, low income, few purchases
    // Group 2: Middle-aged, high income, many purchases
    console.log('Discovering patterns in unlabeled data...');
  }

  // Anomaly detection
  static findAnomalies() {
    // Finds unusual patterns
    // Example: Customer with very high purchases but low income
    console.log('Finding anomalies...');
  }
}

// ============================================
// 3. TRAINING vs INFERENCE
// ============================================

/**
 * TRAINING
 * 
 * Definition: Process of teaching the model using data
 * 
 * What happens:
 * - Model sees many examples
 * - Adjusts internal parameters (weights)
 * - Learns patterns
 * - Happens once (or periodically)
 * 
 * Resources: High compute, time-consuming
 */

class Training {
  static async trainModel() {
    console.log('Training phase:');
    console.log('1. Load training data');
    console.log('2. Initialize model with random weights');
    console.log('3. For each example:');
    console.log('   - Make prediction');
    console.log('   - Compare with correct answer');
    console.log('   - Adjust weights to reduce error');
    console.log('4. Repeat until model performs well');
    console.log('5. Save trained model');
    
    // Conceptual example
    const model = {
      weights: [0.1, 0.2, 0.3], // Random initial weights
      learningRate: 0.01
    };

    // Training loop
    for (let epoch = 0; epoch < 100; epoch++) {
      for (let example of this.trainingData) {
        const prediction = this.predict(example.input, model);
        const error = example.label - prediction;
        
        // Update weights (simplified)
        model.weights = model.weights.map(w => 
          w + model.learningRate * error
        );
      }
    }

    return model;
  }

  static predict(input, model) {
    // Simple prediction
    return input.reduce((sum, val, i) => sum + val * model.weights[i], 0);
  }
}

/**
 * INFERENCE
 * 
 * Definition: Using trained model to make predictions
 * 
 * What happens:
 * - Load trained model
 * - Input new data
 * - Get prediction
 * - Fast and efficient
 * 
 * Resources: Low compute, real-time
 */

class Inference {
  static async makePrediction(input) {
    console.log('Inference phase:');
    console.log('1. Load pre-trained model');
    console.log('2. Input new data');
    console.log('3. Model processes input');
    console.log('4. Return prediction');
    
    // Load trained model (weights already learned)
    const trainedModel = {
      weights: [0.85, 0.92, 0.78] // Learned from training
    };

    // Make prediction (fast!)
    const prediction = this.predict(input, trainedModel);
    return prediction;
  }

  static predict(input, model) {
    return input.reduce((sum, val, i) => sum + val * model.weights[i], 0);
  }
}

// ============================================
// 4. OVERFITTING vs UNDERFITTING
// ============================================

/**
 * OVERFITTING
 * 
 * Definition: Model learns training data too well, fails on new data
 * 
 * Symptoms:
 * - High accuracy on training data
 * - Low accuracy on test data
 * - Model memorized instead of learned patterns
 * 
 * Analogy: Student who memorizes answers but can't solve new problems
 */

class Overfitting {
  static demonstrate() {
    // Training data
    const trainingData = [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 6 },
      { x: 4, y: 8 }
    ];

    // Overfitted model (memorizes exact points)
    const overfittedModel = {
      predict: (x) => {
        // Memorized exact training points
        if (x === 1) return 2;
        if (x === 2) return 4;
        if (x === 3) return 6;
        if (x === 4) return 8;
        return 0; // Fails on new data!
      }
    };

    // Good model (learns pattern: y = 2x)
    const goodModel = {
      predict: (x) => 2 * x // Generalizes well
    };

    console.log('Overfitted:', overfittedModel.predict(5)); // 0 (wrong!)
    console.log('Good model:', goodModel.predict(5)); // 10 (correct!)
  }

  // Solutions to overfitting
  static solutions = {
    moreData: 'Collect more training data',
    regularization: 'Add penalty for complex models',
    dropout: 'Randomly disable neurons during training',
    earlyStopping: 'Stop training before overfitting',
    crossValidation: 'Validate on multiple data splits'
  };
}

/**
 * UNDERFITTING
 * 
 * Definition: Model too simple, can't learn patterns
 * 
 * Symptoms:
 * - Low accuracy on training data
 * - Low accuracy on test data
 * - Model too simple for the problem
 * 
 * Analogy: Student who doesn't study enough
 */

class Underfitting {
  static demonstrate() {
    // Complex data (non-linear relationship)
    const data = [
      { x: 1, y: 1 },
      { x: 2, y: 4 },
      { x: 3, y: 9 },
      { x: 4, y: 16 } // Pattern: y = x²
    ];

    // Underfitted model (too simple: linear)
    const underfittedModel = {
      predict: (x) => 2 * x // Too simple! Can't learn x²
    };

    // Good model (complex enough: polynomial)
    const goodModel = {
      predict: (x) => x * x // Can learn the pattern
    };

    console.log('Underfitted:', underfittedModel.predict(5)); // 10 (wrong!)
    console.log('Good model:', goodModel.predict(5)); // 25 (correct!)
  }

  // Solutions to underfitting
  static solutions = {
    moreFeatures: 'Add more input features',
    complexModel: 'Use more complex model architecture',
    longerTraining: 'Train for more epochs',
    reduceRegularization: 'Reduce regularization penalty'
  };
}

// ============================================
// 5. PARAMETERS vs HYPERPARAMETERS
// ============================================

/**
 * PARAMETERS
 * 
 * Definition: Values learned by the model during training
 * 
 * Examples:
 * - Weights in neural network
 * - Coefficients in linear regression
 * - Learned from data
 * 
 * Characteristics:
 * - Millions/billions in LLMs
 * - Automatically adjusted during training
 * - Stored in model file
 */

class Parameters {
  static explain() {
    // Model parameters (learned from data)
    const model = {
      // These are PARAMETERS (learned)
      weights: [0.85, 0.92, 0.78, 0.65], // Learned from training
      biases: [0.1, 0.2, 0.15] // Learned from training
    };

    console.log('Parameters:');
    console.log('- Learned from data during training');
    console.log('- Automatically adjusted');
    console.log('- Example: weights, biases');
    console.log('- GPT-3 has 175 billion parameters!');
  }
}

/**
 * HYPERPARAMETERS
 * 
 * Definition: Settings chosen before training
 * 
 * Examples:
 * - Learning rate
 * - Number of layers
 * - Batch size
 * - Training epochs
 * 
 * Characteristics:
 * - Set by developer/researcher
 * - Not learned from data
 * - Tuned through experimentation
 */

class Hyperparameters {
  static explain() {
    // Hyperparameters (set by developer)
    const config = {
      learningRate: 0.001, // Set by developer
      batchSize: 32, // Set by developer
      numLayers: 12, // Set by developer
      numEpochs: 100, // Set by developer
      dropoutRate: 0.1 // Set by developer
    };

    console.log('Hyperparameters:');
    console.log('- Set before training');
    console.log('- Chosen by developer');
    console.log('- Tuned through experimentation');
    console.log('- Examples: learning rate, batch size, layers');
  }

  // Hyperparameter tuning
  static tune() {
    const hyperparameters = [
      { learningRate: 0.001, batchSize: 32 },
      { learningRate: 0.01, batchSize: 64 },
      { learningRate: 0.0001, batchSize: 16 }
    ];

    // Try different combinations
    for (let config of hyperparameters) {
      const accuracy = this.trainAndEvaluate(config);
      console.log(`Config: ${JSON.stringify(config)}, Accuracy: ${accuracy}`);
    }

    // Choose best configuration
  }

  static trainAndEvaluate(config) {
    // Train model with config and return accuracy
    return 0.85; // Example
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. AI > ML > DL > GenAI (hierarchy)
 * 2. Supervised: Labeled data, Unsupervised: No labels
 * 3. Training: Learn from data, Inference: Use trained model
 * 4. Overfitting: Too complex, Underfitting: Too simple
 * 5. Parameters: Learned, Hyperparameters: Set by developer
 * 
 * FOR GENAI DEVELOPERS:
 * - Focus on inference (using models)
 * - Understand concepts, not deep math
 * - Know when to use what
 */

export {
  AIExample,
  MachineLearningExample,
  DeepLearningExample,
  GenerativeAIExample,
  SupervisedLearning,
  UnsupervisedLearning,
  Training,
  Inference,
  Overfitting,
  Underfitting,
  Parameters,
  Hyperparameters
};
