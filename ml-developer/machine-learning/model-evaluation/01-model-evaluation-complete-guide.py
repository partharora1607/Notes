"""
============================================
MODEL EVALUATION - COMPLETE DEEP DIVE
============================================

This file covers:
- Train/Validation/Test split
- Cross-validation strategies
- Learning curves
- Validation curves
- Overfitting vs Underfitting
- Bias-Variance Tradeoff
- Model comparison
"""

import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import (
    train_test_split, cross_val_score, KFold, StratifiedKFold,
    learning_curve, validation_curve, TimeSeriesSplit
)
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. TRAIN/VALIDATION/TEST SPLIT
# ============================================

class DataSplittingStrategies:
    """Different data splitting strategies"""
    
    @staticmethod
    def train_val_test_split():
        """Train-Validation-Test Split"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=1000, n_features=4, random_state=42)
        
        # First split: Train+Val vs Test
        X_temp, X_test, y_temp, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Second split: Train vs Val
        X_train, X_val, y_train, y_val = train_test_split(
            X_temp, y_temp, test_size=0.25, random_state=42  # 0.25 of 0.8 = 0.2 of total
        )
        
        print("Train-Validation-Test Split:")
        print(f"  Train:      {len(X_train)} samples ({len(X_train)/len(X)*100:.1f}%)")
        print(f"  Validation: {len(X_val)} samples ({len(X_val)/len(X)*100:.1f}%)")
        print(f"  Test:       {len(X_test)} samples ({len(X_test)/len(X)*100:.1f}%)")
        
        return X_train, X_val, X_test, y_train, y_val, y_test

# ============================================
# 2. CROSS-VALIDATION STRATEGIES
# ============================================

class CrossValidationStrategies:
    """Different cross-validation strategies"""
    
    @staticmethod
    def k_fold_cv():
        """K-Fold Cross-Validation"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        model = LogisticRegression(random_state=42)
        
        kfold = KFold(n_splits=5, shuffle=True, random_state=42)
        scores = cross_val_score(model, X, y, cv=kfold, scoring='accuracy')
        
        print("K-Fold Cross-Validation (k=5):")
        print(f"  Scores: {scores}")
        print(f"  Mean: {scores.mean():.4f} (+/- {scores.std()*2:.4f})")
        
        return scores
    
    @staticmethod
    def stratified_k_fold():
        """Stratified K-Fold"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, n_classes=3, random_state=42)
        model = LogisticRegression(random_state=42)
        
        skfold = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
        scores = cross_val_score(model, X, y, cv=skfold, scoring='accuracy')
        
        print("Stratified K-Fold Cross-Validation:")
        print(f"  Mean: {scores.mean():.4f} (+/- {scores.std()*2:.4f})")
        
        return scores
    
    @staticmethod
    def time_series_split():
        """Time Series Split"""
        from sklearn.linear_model import LinearRegression
        
        # Time series data
        X = np.random.randn(100, 4)
        y = np.random.randn(100)
        
        tscv = TimeSeriesSplit(n_splits=5)
        model = LinearRegression()
        scores = cross_val_score(model, X, y, cv=tscv, scoring='r2')
        
        print("Time Series Split:")
        print(f"  Mean: {scores.mean():.4f}")
        
        return scores

# ============================================
# 3. LEARNING CURVES
# ============================================

class LearningCurvesAnalysis:
    """Analyze learning curves"""
    
    @staticmethod
    def learning_curve_diagnosis():
        """Diagnose model using learning curves"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        from sklearn.tree import DecisionTreeClassifier
        
        X, y = make_classification(n_samples=1000, n_features=4, random_state=42)
        
        models = {
            'Logistic Regression': LogisticRegression(random_state=42),
            'Decision Tree (depth=3)': DecisionTreeClassifier(max_depth=3, random_state=42),
            'Decision Tree (depth=20)': DecisionTreeClassifier(max_depth=20, random_state=42)
        }
        
        for name, model in models.items():
            train_sizes, train_scores, val_scores = learning_curve(
                model, X, y, cv=5, n_jobs=-1,
                train_sizes=np.linspace(0.1, 1.0, 10)
            )
            
            train_mean = train_scores.mean(axis=1)
            val_mean = val_scores.mean(axis=1)
            gap = train_mean[-1] - val_mean[-1]
            
            print(f"\n{name}:")
            print(f"  Train score: {train_mean[-1]:.4f}")
            print(f"  Val score:   {val_mean[-1]:.4f}")
            print(f"  Gap:         {gap:.4f}")
            
            if gap > 0.1:
                print(f"  → Overfitting (large gap)")
            elif train_mean[-1] < 0.7:
                print(f"  → Underfitting (low training score)")
            else:
                print(f"  → Good fit")
        
        return train_sizes, train_scores, val_scores

# ============================================
# 4. VALIDATION CURVES
# ============================================

class ValidationCurvesAnalysis:
    """Analyze validation curves"""
    
    @staticmethod
    def validation_curve_analysis():
        """Find optimal hyperparameters"""
        from sklearn.datasets import make_classification
        from sklearn.svm import SVC
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        
        # Test different C values
        param_range = np.logspace(-3, 3, 7)
        
        train_scores, val_scores = validation_curve(
            SVC(random_state=42), X, y,
            param_name='C', param_range=param_range,
            cv=5, scoring='accuracy', n_jobs=-1
        )
        
        train_mean = train_scores.mean(axis=1)
        val_mean = val_scores.mean(axis=1)
        
        print("Validation Curve (C parameter):")
        for i, c in enumerate(param_range):
            print(f"  C={c:7.3f}: Train={train_mean[i]:.4f}, Val={val_mean[i]:.4f}")
        
        best_idx = np.argmax(val_mean)
        best_c = param_range[best_idx]
        print(f"\n  Best C: {best_c:.3f} (Val Score: {val_mean[best_idx]:.4f})")
        
        return param_range, train_scores, val_scores

# ============================================
# 5. OVERFITTING VS UNDERFITTING
# ============================================

class OverfittingUnderfitting:
    """Diagnose overfitting and underfitting"""
    
    @staticmethod
    def diagnose_model():
        """Diagnose model issues"""
        from sklearn.datasets import make_classification
        from sklearn.tree import DecisionTreeClassifier
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Test different model complexities
        max_depths = [1, 3, 5, 10, 20, None]
        
        print("Model Complexity Analysis:")
        for depth in max_depths:
            model = DecisionTreeClassifier(max_depth=depth, random_state=42)
            model.fit(X_train, y_train)
            
            train_score = model.score(X_train, y_train)
            test_score = model.score(X_test, y_test)
            gap = train_score - test_score
            
            print(f"  Max Depth: {str(depth):5s} - "
                  f"Train: {train_score:.4f}, Test: {test_score:.4f}, Gap: {gap:.4f}")
            
            if gap > 0.15:
                print("    → Overfitting")
            elif train_score < 0.7:
                print("    → Underfitting")
            else:
                print("    → Good fit")

# ============================================
# 6. BIAS-VARIANCE TRADEOFF
# ============================================

class BiasVarianceTradeoff:
    """Understand bias-variance tradeoff"""
    
    @staticmethod
    def bias_variance_explanation():
        """Explain bias-variance tradeoff"""
        explanation = """
        BIAS-VARIANCE TRADEOFF:
        
        Total Error = Bias² + Variance + Irreducible Error
        
        BIAS:
        - Error from overly simplistic assumptions
        - High bias = Underfitting
        - Low bias = Model can capture patterns
        
        VARIANCE:
        - Error from sensitivity to small fluctuations
        - High variance = Overfitting
        - Low variance = Model is stable
        
        TRADEOFF:
        - Simple models: High bias, Low variance
        - Complex models: Low bias, High variance
        - Goal: Find sweet spot (low bias, low variance)
        
        REDUCING BIAS:
        - Increase model complexity
        - Add more features
        - Decrease regularization
        
        REDUCING VARIANCE:
        - Increase training data
        - Decrease model complexity
        - Increase regularization
        - Use ensemble methods
        """
        print(explanation)

# ============================================
# 7. MODEL COMPARISON
# ============================================

class ModelComparison:
    """Compare multiple models"""
    
    @staticmethod
    def compare_models():
        """Compare different models"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        from sklearn.neighbors import KNeighborsClassifier
        from sklearn.svm import SVC
        from sklearn.naive_bayes import GaussianNB
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        
        models = {
            'Logistic Regression': LogisticRegression(random_state=42),
            'KNN (k=5)': KNeighborsClassifier(n_neighbors=5),
            'SVM': SVC(random_state=42),
            'Naive Bayes': GaussianNB()
        }
        
        results = {}
        for name, model in models.items():
            scores = cross_val_score(model, X, y, cv=5, scoring='accuracy')
            results[name] = {
                'mean': scores.mean(),
                'std': scores.std()
            }
            print(f"{name:20s} - Mean: {scores.mean():.4f} (+/- {scores.std()*2:.4f})")
        
        # Best model
        best_model = max(results, key=lambda x: results[x]['mean'])
        print(f"\nBest Model: {best_model}")
        
        return results, best_model

# ============================================
# SUMMARY
# ============================================

"""
MODEL EVALUATION SUMMARY:

Data Splitting:
- Train/Test: Basic split
- Train/Val/Test: For hyperparameter tuning
- Cross-Validation: K-fold, Stratified, Time Series

Learning Curves:
- Diagnose overfitting/underfitting
- Check if more data helps
- Identify bias-variance issues

Validation Curves:
- Find optimal hyperparameters
- Understand parameter impact
- Balance complexity

Bias-Variance:
- Bias: Underfitting
- Variance: Overfitting
- Tradeoff: Find balance
"""

if __name__ == "__main__":
    print("=" * 50)
    print("MODEL EVALUATION COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. Data Splitting:")
    DataSplittingStrategies.train_val_test_split()
    
    print("\n2. Cross-Validation:")
    CrossValidationStrategies.k_fold_cv()
    
    print("\n3. Learning Curves:")
    LearningCurvesAnalysis.learning_curve_diagnosis()
    
    print("\n4. Model Comparison:")
    ModelComparison.compare_models()
