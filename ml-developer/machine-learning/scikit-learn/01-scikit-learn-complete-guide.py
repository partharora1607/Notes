"""
============================================
SCIKIT-LEARN - COMPLETE DEEP DIVE
============================================

This file covers:
- Scikit-learn overview
- API design (fit, predict, transform)
- Model selection and evaluation
- Cross-validation
- Hyperparameter tuning
- Pipelines
- Model persistence
- Best practices
"""

import numpy as np
from sklearn.model_selection import (
    train_test_split, cross_val_score, KFold, StratifiedKFold,
    GridSearchCV, RandomizedSearchCV, learning_curve, validation_curve
)
from sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import cross_validate
import joblib
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. SCIKIT-LEARN OVERVIEW
# ============================================

"""
SCIKIT-LEARN: Machine learning library for Python

Key Features:
- Consistent API (fit, predict, transform)
- Comprehensive algorithms
- Model selection tools
- Preprocessing utilities
- Evaluation metrics

Main Modules:
- sklearn.linear_model: Linear models
- sklearn.ensemble: Ensemble methods
- sklearn.tree: Decision trees
- sklearn.cluster: Clustering
- sklearn.preprocessing: Preprocessing
- sklearn.model_selection: Model selection
- sklearn.metrics: Evaluation metrics
"""

# ============================================
# 2. API DESIGN - FIT, PREDICT, TRANSFORM
# ============================================

class ScikitLearnAPI:
    """
    UNIFIED API:
    
    Estimators (Models):
    - fit(X, y): Train the model
    - predict(X): Make predictions
    - score(X, y): Evaluate model
    
    Transformers (Preprocessing):
    - fit(X): Learn transformation parameters
    - transform(X): Apply transformation
    - fit_transform(X): Fit and transform in one step
    """
    
    @staticmethod
    def estimator_example():
        """Example of estimator API"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        # Generate data
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Create estimator
        estimator = LogisticRegression(random_state=42)
        
        # Fit (train)
        estimator.fit(X_train, y_train)
        
        # Predict
        y_pred = estimator.predict(X_test)
        
        # Score
        score = estimator.score(X_test, y_test)
        
        print(f"Estimator API Example:")
        print(f"  Fit: estimator.fit(X_train, y_train)")
        print(f"  Predict: estimator.predict(X_test)")
        print(f"  Score: {score:.4f}")
        
        return estimator
    
    @staticmethod
    def transformer_example():
        """Example of transformer API"""
        from sklearn.preprocessing import StandardScaler
        
        # Sample data
        X = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
        
        # Create transformer
        transformer = StandardScaler()
        
        # Fit (learn parameters)
        transformer.fit(X)
        
        # Transform
        X_transformed = transformer.transform(X)
        
        # Fit and transform in one step
        X_fit_transform = transformer.fit_transform(X)
        
        print(f"Transformer API Example:")
        print(f"  Fit: transformer.fit(X)")
        print(f"  Transform: transformer.transform(X)")
        print(f"  Fit Transform: transformer.fit_transform(X)")
        
        return transformer

# ============================================
# 3. CROSS-VALIDATION
# ============================================

class CrossValidationGuide:
    """Complete guide to cross-validation"""
    
    @staticmethod
    def k_fold_cross_validation():
        """K-Fold Cross-Validation"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        
        # Create K-Fold cross-validator
        kfold = KFold(n_splits=5, shuffle=True, random_state=42)
        
        # Create model
        model = LogisticRegression(random_state=42)
        
        # Cross-validation scores
        scores = cross_val_score(model, X, y, cv=kfold, scoring='accuracy')
        
        print("K-Fold Cross-Validation (k=5):")
        print(f"  Scores: {scores}")
        print(f"  Mean: {scores.mean():.4f}")
        print(f"  Std:  {scores.std():.4f}")
        
        return scores
    
    @staticmethod
    def stratified_k_fold():
        """Stratified K-Fold (for classification)"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, n_classes=3, random_state=42)
        
        # Stratified K-Fold preserves class distribution
        skfold = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
        
        model = LogisticRegression(random_state=42)
        scores = cross_val_score(model, X, y, cv=skfold, scoring='accuracy')
        
        print("Stratified K-Fold Cross-Validation:")
        print(f"  Mean: {scores.mean():.4f}")
        print(f"  Std:  {scores.std():.4f}")
        
        return scores
    
    @staticmethod
    def cross_validate_multiple_metrics():
        """Cross-validation with multiple metrics"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        model = LogisticRegression(random_state=42)
        
        # Multiple scoring metrics
        scoring = ['accuracy', 'precision', 'recall', 'f1', 'roc_auc']
        results = cross_validate(model, X, y, cv=5, scoring=scoring, return_train_score=True)
        
        print("Cross-Validation with Multiple Metrics:")
        for metric in scoring:
            test_scores = results[f'test_{metric}']
            print(f"  {metric:12s}: {test_scores.mean():.4f} (+/- {test_scores.std()*2:.4f})")
        
        return results

# ============================================
# 4. HYPERPARAMETER TUNING
# ============================================

class HyperparameterTuning:
    """Hyperparameter tuning with GridSearch and RandomizedSearch"""
    
    @staticmethod
    def grid_search_cv():
        """Grid Search Cross-Validation"""
        from sklearn.datasets import make_classification
        from sklearn.svm import SVC
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Define parameter grid
        param_grid = {
            'C': [0.1, 1, 10, 100],
            'gamma': [0.001, 0.01, 0.1, 1],
            'kernel': ['rbf', 'linear']
        }
        
        # Create model
        model = SVC()
        
        # Grid Search
        grid_search = GridSearchCV(
            model, param_grid, cv=5, scoring='accuracy', n_jobs=-1
        )
        grid_search.fit(X_train, y_train)
        
        print("Grid Search CV:")
        print(f"  Best Parameters: {grid_search.best_params_}")
        print(f"  Best Score: {grid_search.best_score_:.4f}")
        print(f"  Test Score: {grid_search.score(X_test, y_test):.4f}")
        
        return grid_search
    
    @staticmethod
    def randomized_search_cv():
        """Randomized Search Cross-Validation"""
        from sklearn.datasets import make_classification
        from sklearn.ensemble import RandomForestClassifier
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Define parameter distribution
        param_dist = {
            'n_estimators': [50, 100, 200, 300],
            'max_depth': [3, 5, 7, 10, None],
            'min_samples_split': [2, 5, 10]
        }
        
        model = RandomForestClassifier(random_state=42)
        
        # Randomized Search (faster than Grid Search)
        random_search = RandomizedSearchCV(
            model, param_dist, n_iter=20, cv=5,
            scoring='accuracy', random_state=42, n_jobs=-1
        )
        random_search.fit(X_train, y_train)
        
        print("Randomized Search CV:")
        print(f"  Best Parameters: {random_search.best_params_}")
        print(f"  Best Score: {random_search.best_score_:.4f}")
        print(f"  Test Score: {random_search.score(X_test, y_test):.4f}")
        
        return random_search

# ============================================
# 5. PIPELINES
# ============================================

class PipelineGuide:
    """Complete guide to pipelines"""
    
    @staticmethod
    def basic_pipeline():
        """Basic Pipeline"""
        from sklearn.datasets import make_classification
        from sklearn.preprocessing import StandardScaler
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Create pipeline
        pipeline = Pipeline([
            ('scaler', StandardScaler()),
            ('classifier', LogisticRegression(random_state=42))
        ])
        
        # Fit pipeline
        pipeline.fit(X_train, y_train)
        
        # Predict
        y_pred = pipeline.predict(X_test)
        
        # Score
        score = pipeline.score(X_test, y_test)
        
        print("Pipeline Example:")
        print(f"  Steps: {pipeline.named_steps.keys()}")
        print(f"  Score: {score:.4f}")
        
        return pipeline
    
    @staticmethod
    def make_pipeline_example():
        """Using make_pipeline (simpler)"""
        from sklearn.preprocessing import StandardScaler
        from sklearn.linear_model import LogisticRegression
        
        # Simpler syntax (auto-names steps)
        pipeline = make_pipeline(
            StandardScaler(),
            LogisticRegression(random_state=42)
        )
        
        print("make_pipeline:")
        print(f"  Steps: {pipeline.named_steps.keys()}")
        
        return pipeline
    
    @staticmethod
    def pipeline_with_grid_search():
        """Pipeline with GridSearchCV"""
        from sklearn.datasets import make_classification
        from sklearn.preprocessing import StandardScaler
        from sklearn.svm import SVC
        
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        
        # Pipeline
        pipeline = Pipeline([
            ('scaler', StandardScaler()),
            ('svm', SVC())
        ])
        
        # Parameter grid (use step name prefix)
        param_grid = {
            'svm__C': [0.1, 1, 10],
            'svm__gamma': [0.001, 0.01, 0.1],
            'svm__kernel': ['rbf', 'linear']
        }
        
        # Grid Search on pipeline
        grid_search = GridSearchCV(pipeline, param_grid, cv=5, scoring='accuracy')
        grid_search.fit(X, y)
        
        print("Pipeline with GridSearch:")
        print(f"  Best Parameters: {grid_search.best_params_}")
        print(f"  Best Score: {grid_search.best_score_:.4f}")
        
        return grid_search

# ============================================
# 6. LEARNING CURVES
# ============================================

class LearningCurvesGuide:
    """Learning curves for model diagnosis"""
    
    @staticmethod
    def learning_curve_analysis():
        """Analyze learning curves"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=1000, n_features=4, random_state=42)
        
        model = LogisticRegression(random_state=42)
        
        # Generate learning curve
        train_sizes, train_scores, val_scores = learning_curve(
            model, X, y, cv=5, n_jobs=-1,
            train_sizes=np.linspace(0.1, 1.0, 10)
        )
        
        train_mean = train_scores.mean(axis=1)
        train_std = train_scores.std(axis=1)
        val_mean = val_scores.mean(axis=1)
        val_std = val_scores.std(axis=1)
        
        print("Learning Curve Analysis:")
        print(f"  Training sizes: {train_sizes}")
        print(f"  Train score (final): {train_mean[-1]:.4f}")
        print(f"  Val score (final):   {val_mean[-1]:.4f}")
        print(f"  Gap: {train_mean[-1] - val_mean[-1]:.4f}")
        
        # Interpretation
        if train_mean[-1] - val_mean[-1] > 0.1:
            print("  → Model is overfitting (large gap)")
        elif train_mean[-1] < 0.8:
            print("  → Model is underfitting (low training score)")
        else:
            print("  → Model is performing well")
        
        return train_sizes, train_scores, val_scores

# ============================================
# 7. VALIDATION CURVES
# ============================================

class ValidationCurvesGuide:
    """Validation curves for hyperparameter tuning"""
    
    @staticmethod
    def validation_curve_analysis():
        """Analyze validation curves"""
        from sklearn.datasets import make_classification
        from sklearn.svm import SVC
        
        X, y = make_classification(n_samples=200, n_features=4, random_state=42)
        
        # Test different C values
        param_range = np.logspace(-3, 3, 7)
        
        train_scores, val_scores = validation_curve(
            SVC(), X, y, param_name='C', param_range=param_range,
            cv=5, scoring='accuracy', n_jobs=-1
        )
        
        train_mean = train_scores.mean(axis=1)
        val_mean = val_scores.mean(axis=1)
        
        print("Validation Curve (C parameter):")
        for i, c in enumerate(param_range):
            print(f"  C={c:7.3f}: Train={train_mean[i]:.4f}, Val={val_mean[i]:.4f}")
        
        # Find optimal C
        best_idx = np.argmax(val_mean)
        best_c = param_range[best_idx]
        print(f"\n  Best C: {best_c:.3f} (Val Score: {val_mean[best_idx]:.4f})")
        
        return param_range, train_scores, val_scores

# ============================================
# 8. MODEL PERSISTENCE
# ============================================

class ModelPersistence:
    """Save and load models"""
    
    @staticmethod
    def save_and_load_model():
        """Save and load model using joblib"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        # Train model
        X, y = make_classification(n_samples=100, n_features=4, random_state=42)
        model = LogisticRegression(random_state=42)
        model.fit(X, y)
        
        # Save model
        joblib.dump(model, 'model.pkl')
        print("Model saved to 'model.pkl'")
        
        # Load model
        loaded_model = joblib.load('model.pkl')
        print("Model loaded from 'model.pkl'")
        
        # Verify
        original_pred = model.predict(X[:5])
        loaded_pred = loaded_model.predict(X[:5])
        print(f"Predictions match: {np.array_equal(original_pred, loaded_pred)}")
        
        return model, loaded_model
    
    @staticmethod
    def save_pipeline():
        """Save entire pipeline"""
        from sklearn.preprocessing import StandardScaler
        from sklearn.linear_model import LogisticRegression
        from sklearn.pipeline import Pipeline
        
        pipeline = Pipeline([
            ('scaler', StandardScaler()),
            ('classifier', LogisticRegression(random_state=42))
        ])
        
        # Save pipeline
        joblib.dump(pipeline, 'pipeline.pkl')
        print("Pipeline saved to 'pipeline.pkl'")
        
        # Load pipeline
        loaded_pipeline = joblib.load('pipeline.pkl')
        print("Pipeline loaded from 'pipeline.pkl'")
        
        return pipeline, loaded_pipeline

# ============================================
# 9. FEATURE SELECTION
# ============================================

class FeatureSelectionGuide:
    """Feature selection methods"""
    
    @staticmethod
    def univariate_feature_selection():
        """Univariate feature selection"""
        from sklearn.datasets import make_classification
        from sklearn.feature_selection import SelectKBest, f_classif
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        # Select k best features
        selector = SelectKBest(score_func=f_classif, k=5)
        X_selected = selector.fit_transform(X, y)
        
        print("Univariate Feature Selection:")
        print(f"  Original features: {X.shape[1]}")
        print(f"  Selected features: {X_selected.shape[1]}")
        print(f"  Selected indices: {selector.get_support(indices=True)}")
        
        return selector, X_selected
    
    @staticmethod
    def recursive_feature_elimination():
        """Recursive Feature Elimination"""
        from sklearn.datasets import make_classification
        from sklearn.feature_selection import RFE
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        model = LogisticRegression(random_state=42)
        rfe = RFE(model, n_features_to_select=5)
        X_selected = rfe.fit_transform(X, y)
        
        print("Recursive Feature Elimination:")
        print(f"  Selected features: {X_selected.shape[1]}")
        print(f"  Feature rankings: {rfe.ranking_}")
        
        return rfe, X_selected

# ============================================
# 10. BEST PRACTICES
# ============================================

class ScikitLearnBestPractices:
    """Best practices for using scikit-learn"""
    
    @staticmethod
    def best_practices():
        """Best practices checklist"""
        practices = {
            'Data Preprocessing': [
                'Always scale features for distance-based algorithms',
                'Handle missing values before training',
                'Encode categorical variables',
                'Split data before preprocessing (avoid data leakage)'
            ],
            'Model Training': [
                'Use cross-validation for model evaluation',
                'Tune hyperparameters systematically',
                'Use pipelines to avoid data leakage',
                'Set random_state for reproducibility'
            ],
            'Evaluation': [
                'Use appropriate metrics for your problem',
                'Don\'t evaluate on training data',
                'Use stratified splits for imbalanced data',
                'Consider learning curves for diagnosis'
            ],
            'Production': [
                'Save models using joblib',
                'Version your models',
                'Monitor model performance',
                'Retrain periodically'
            ]
        }
        
        print("Scikit-learn Best Practices:")
        for category, items in practices.items():
            print(f"\n{category}:")
            for item in items:
                print(f"  ✓ {item}")
        
        return practices

# ============================================
# SUMMARY
# ============================================

"""
SCIKIT-LEARN KEY CONCEPTS:

API Design:
- fit(): Train/learn
- predict(): Make predictions
- transform(): Apply transformation
- score(): Evaluate

Cross-Validation:
- KFold: Basic k-fold
- StratifiedKFold: Preserves class distribution
- cross_val_score(): Simple CV
- cross_validate(): Multiple metrics

Hyperparameter Tuning:
- GridSearchCV: Exhaustive search
- RandomizedSearchCV: Random search
- Best for: Small parameter spaces

Pipelines:
- Pipeline: Chain transformers and estimator
- make_pipeline: Simpler syntax
- Prevents data leakage

Model Persistence:
- joblib.dump(): Save model
- joblib.load(): Load model
- Works with pipelines too
"""

if __name__ == "__main__":
    print("=" * 50)
    print("SCIKIT-LEARN COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. API Examples:")
    ScikitLearnAPI.estimator_example()
    ScikitLearnAPI.transformer_example()
    
    print("\n2. Cross-Validation:")
    CrossValidationGuide.k_fold_cross_validation()
    
    print("\n3. Hyperparameter Tuning:")
    HyperparameterTuning.grid_search_cv()
    
    print("\n4. Pipelines:")
    PipelineGuide.basic_pipeline()
    
    print("\n5. Best Practices:")
    ScikitLearnBestPractices.best_practices()
