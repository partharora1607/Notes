# Machine Learning - Complete Guide

Comprehensive machine learning guide covering regression, classification, clustering, metrics, and Scikit-learn deep dive.

## 📚 Table of Contents

### Core ML Topics

1. **[Regression](./regression/01-regression-complete-guide.py)** ⭐⭐⭐
   - Linear Regression (simple, multiple)
   - Polynomial Regression
   - Ridge Regression (L2 regularization)
   - Lasso Regression (L1 regularization)
   - Elastic Net
   - Decision Tree Regression
   - Random Forest Regression
   - Support Vector Regression (SVR)
   - Evaluation Metrics (MSE, RMSE, MAE, R²)

2. **[Classification](./classification/01-classification-complete-guide.py)** ⭐⭐⭐
   - Logistic Regression (binary, multi-class)
   - K-Nearest Neighbors (KNN)
   - Decision Tree Classification
   - Random Forest Classification
   - Support Vector Machine (SVM)
   - Naive Bayes
   - Gradient Boosting
   - Evaluation Metrics (Accuracy, Precision, Recall, F1, ROC AUC)
   - Confusion Matrix
   - ROC Curve

3. **[Clustering](./clustering/01-clustering-complete-guide.py)** ⭐⭐
   - K-Means Clustering
   - Hierarchical Clustering (Agglomerative)
   - DBSCAN (Density-based)
   - Mean Shift
   - Finding optimal number of clusters
   - Evaluation Metrics (Silhouette, Calinski-Harabasz, Davies-Bouldin)

4. **[Metrics](./metrics/01-metrics-complete-guide.py)** ⭐⭐⭐
   - Regression Metrics (MSE, RMSE, MAE, R², MAPE)
   - Classification Metrics (Accuracy, Precision, Recall, F1, ROC AUC)
   - Multi-class Metrics (Macro, Micro, Weighted)
   - Clustering Metrics (Silhouette, ARI, NMI)
   - Imbalanced Data Metrics
   - Custom Metrics

5. **[Scikit-learn Deep Dive](./scikit-learn/01-scikit-learn-complete-guide.py)** ⭐⭐⭐
   - API Design (fit, predict, transform)
   - Cross-Validation (K-Fold, Stratified, Time Series)
   - Hyperparameter Tuning (GridSearch, RandomizedSearch)
   - Pipelines
   - Learning Curves
   - Validation Curves
   - Model Persistence
   - Feature Selection
   - Best Practices

### Preprocessing & Evaluation

6. **[Preprocessing](./preprocessing/01-preprocessing-complete-guide.py)** ⭐⭐⭐
   - Handling Missing Values (SimpleImputer, KNNImputer)
   - Feature Scaling (StandardScaler, MinMaxScaler, RobustScaler)
   - Encoding Categorical Variables (LabelEncoder, OneHotEncoder)
   - Feature Transformation (Polynomial, Power, Quantile)
   - Outlier Detection and Handling (IQR, Z-score)
   - Data Splitting
   - Column Transformer

7. **[Model Evaluation](./model-evaluation/01-model-evaluation-complete-guide.py)** ⭐⭐
   - Train/Validation/Test Split
   - Cross-Validation Strategies
   - Learning Curves
   - Validation Curves
   - Overfitting vs Underfitting
   - Bias-Variance Tradeoff
   - Model Comparison

8. **[Feature Engineering](./feature-engineering/01-feature-engineering-complete-guide.py)** ⭐⭐
   - Feature Creation
   - Feature Selection (Univariate, RFE, Model-based)
   - Dimensionality Reduction (PCA, SVD)
   - Feature Interaction
   - Domain-specific Features

---

## 🎯 Learning Path

### Week 1: Fundamentals
1. **Preprocessing** - Data preparation
2. **Scikit-learn Basics** - API, pipelines
3. **Metrics** - Evaluation metrics

### Week 2: Supervised Learning
4. **Regression** - Predict continuous values
5. **Classification** - Predict discrete classes
6. **Model Evaluation** - Evaluate models properly

### Week 3: Unsupervised Learning
7. **Clustering** - Group similar data
8. **Feature Engineering** - Create better features

---

## 🚀 Quick Start

### Installation
```bash
pip install scikit-learn numpy pandas matplotlib
```

### Basic Workflow
```python
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Load data
X, y = load_data()

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Preprocess
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train
model = LogisticRegression()
model.fit(X_train_scaled, y_train)

# Predict
y_pred = model.predict(X_test_scaled)

# Evaluate
accuracy = accuracy_score(y_test, y_pred)
```

---

## 📊 Algorithm Comparison

### Regression Algorithms

| Algorithm | Pros | Cons | Use When |
|-----------|------|------|----------|
| Linear Regression | Simple, interpretable | Assumes linearity | Linear relationships |
| Ridge | Prevents overfitting | All features retained | Multicollinearity |
| Lasso | Feature selection | May remove important features | High-dimensional data |
| Random Forest | Non-linear, robust | Less interpretable | Complex relationships |
| SVR | Handles non-linear | Slow, sensitive to parameters | Non-linear patterns |

### Classification Algorithms

| Algorithm | Pros | Cons | Use When |
|-----------|------|------|----------|
| Logistic Regression | Probabilistic, fast | Linear decision boundary | Binary classification |
| KNN | Simple, no training | Slow prediction | Small datasets |
| Decision Tree | Interpretable | Overfitting | Need interpretability |
| Random Forest | Robust, accurate | Less interpretable | Complex problems |
| SVM | Effective high-dim | Slow, parameter sensitive | High-dimensional data |
| Naive Bayes | Fast, probabilistic | Independence assumption | Text classification |

### Clustering Algorithms

| Algorithm | Pros | Cons | Use When |
|-----------|------|------|----------|
| K-Means | Fast, simple | Requires k, spherical clusters | Well-separated clusters |
| Hierarchical | No k needed, dendrogram | Slow, memory intensive | Small datasets |
| DBSCAN | Arbitrary shapes, noise | Parameter sensitive | Irregular clusters |
| Mean Shift | Non-parametric | Slow, bandwidth selection | Variable density |

---

## 📝 Key Concepts

### Regression
- **MSE**: Mean Squared Error (sensitive to outliers)
- **RMSE**: Root Mean Squared Error (same units)
- **MAE**: Mean Absolute Error (robust)
- **R²**: Coefficient of Determination (0-1, higher better)

### Classification
- **Accuracy**: Overall correctness
- **Precision**: TP / (TP + FP) - Of positive predictions, how many correct?
- **Recall**: TP / (TP + FN) - Of actual positives, how many found?
- **F1 Score**: Harmonic mean of precision and recall
- **ROC AUC**: Area under ROC curve (0.5-1.0)

### Clustering
- **Silhouette Score**: -1 to 1 (higher better)
- **Calinski-Harabasz**: Higher better
- **Davies-Bouldin**: Lower better

---

## 💡 Best Practices

### Data Preprocessing
- ✅ Always scale features for distance-based algorithms
- ✅ Handle missing values before training
- ✅ Encode categorical variables properly
- ✅ Split data before preprocessing (avoid leakage)

### Model Training
- ✅ Use cross-validation for evaluation
- ✅ Tune hyperparameters systematically
- ✅ Use pipelines to prevent data leakage
- ✅ Set random_state for reproducibility

### Evaluation
- ✅ Use appropriate metrics for your problem
- ✅ Don't evaluate on training data
- ✅ Use stratified splits for imbalanced data
- ✅ Consider learning curves for diagnosis

---

## 🔧 Common Patterns

### Complete ML Pipeline
```python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import GridSearchCV
from sklearn.linear_model import LogisticRegression

# Create pipeline
pipeline = Pipeline([
    ('scaler', StandardScaler()),
    ('classifier', LogisticRegression())
])

# Hyperparameter tuning
param_grid = {'classifier__C': [0.1, 1, 10]}
grid_search = GridSearchCV(pipeline, param_grid, cv=5)
grid_search.fit(X_train, y_train)

# Best model
best_model = grid_search.best_estimator_
```

---

## 📚 Additional Resources

- [Scikit-learn Documentation](https://scikit-learn.org/)
- [Scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html)
- [Scikit-learn Examples](https://scikit-learn.org/stable/auto_examples/)

---

## 🎓 Interview Preparation

### Common Questions
1. **What's the difference between Ridge and Lasso?**
   → Ridge uses L2 (squares), Lasso uses L1 (absolute). Lasso does feature selection.

2. **How do you choose between classification algorithms?**
   → Consider: data size, interpretability needs, linearity, performance requirements.

3. **What is cross-validation and why use it?**
   → K-fold CV splits data into k folds, trains on k-1, tests on 1. More robust evaluation.

4. **How do you handle imbalanced data?**
   → Use stratified splits, appropriate metrics (F1, ROC AUC), resampling, class weights.

5. **What is overfitting and how to prevent it?**
   → Model learns training data too well. Prevent with: regularization, more data, simpler models, cross-validation.

---

**Master these topics to excel in machine learning! 🚀**
