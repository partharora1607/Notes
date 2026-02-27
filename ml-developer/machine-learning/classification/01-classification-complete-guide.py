"""
============================================
CLASSIFICATION - COMPLETE DEEP DIVE
============================================

This file covers:
- What is Classification
- Logistic Regression
- K-Nearest Neighbors (KNN)
- Decision Tree Classification
- Random Forest Classification
- Support Vector Machine (SVM)
- Naive Bayes
- Evaluation Metrics
- Confusion Matrix
- ROC Curve and AUC
"""

import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVC
from sklearn.naive_bayes import GaussianNB
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report, roc_curve, auc,
    roc_auc_score, precision_recall_curve
)
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. WHAT IS CLASSIFICATION?
# ============================================

"""
CLASSIFICATION: Predict discrete class labels

Types:
- Binary Classification: 2 classes (spam/not spam)
- Multi-class Classification: 3+ classes (cat/dog/bird)
- Multi-label Classification: Multiple labels per sample

Algorithms:
- Logistic Regression
- K-Nearest Neighbors
- Decision Trees
- Random Forest
- SVM
- Naive Bayes
"""

# ============================================
# 2. LOGISTIC REGRESSION
# ============================================

class LogisticRegressionGuide:
    """
    LOGISTIC REGRESSION: Uses sigmoid function for probability
    
    Output: Probability (0 to 1)
    Decision: Class 1 if probability > threshold (usually 0.5)
    """
    
    @staticmethod
    def binary_classification():
        """Binary Classification with Logistic Regression"""
        # Generate sample data
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_informative=2,
            n_redundant=0, n_classes=2, random_state=42
        )
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Scale features
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train model
        model = LogisticRegression(random_state=42)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]
        
        # Metrics
        print("Logistic Regression - Binary Classification:")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"Precision: {precision_score(y_test, y_pred):.4f}")
        print(f"Recall: {recall_score(y_test, y_pred):.4f}")
        print(f"F1 Score: {f1_score(y_test, y_pred):.4f}")
        print(f"ROC AUC: {roc_auc_score(y_test, y_pred_proba):.4f}")
        
        return model, X_test_scaled, y_test, y_pred, y_pred_proba
    
    @staticmethod
    def multiclass_classification():
        """Multi-class Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=3,
            n_informative=3, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Multi-class: 'ovr' (one-vs-rest) or 'multinomial'
        model = LogisticRegression(multi_class='multinomial', random_state=42)
        model.fit(X_train_scaled, y_train)
        
        y_pred = model.predict(X_test_scaled)
        
        print("\nLogistic Regression - Multi-class:")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print("\nClassification Report:")
        print(classification_report(y_test, y_pred))
        
        return model, X_test_scaled, y_test, y_pred

# ============================================
# 3. K-NEAREST NEIGHBORS (KNN)
# ============================================

class KNNGuide:
    """
    K-NEAREST NEIGHBORS: Classify based on k nearest neighbors
    
    Parameters:
    - n_neighbors: Number of neighbors (k)
    - weights: 'uniform' or 'distance'
    - metric: Distance metric ('euclidean', 'manhattan', etc.)
    """
    
    @staticmethod
    def knn_classification(n_neighbors=5):
        """K-Nearest Neighbors Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train model
        model = KNeighborsClassifier(n_neighbors=n_neighbors)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        print(f"KNN (k={n_neighbors}):")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"F1 Score: {f1_score(y_test, y_pred):.4f}")
        
        return model, X_test_scaled, y_test, y_pred
    
    @staticmethod
    def knn_k_selection():
        """Find optimal k value"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Test different k values
        k_values = range(1, 21)
        scores = []
        
        for k in k_values:
            model = KNeighborsClassifier(n_neighbors=k)
            model.fit(X_train_scaled, y_train)
            score = model.score(X_test_scaled, y_test)
            scores.append(score)
            print(f"k={k:2d}: Accuracy={score:.4f}")
        
        best_k = k_values[np.argmax(scores)]
        print(f"\nBest k: {best_k}")
        
        return best_k, k_values, scores

# ============================================
# 4. DECISION TREE CLASSIFICATION
# ============================================

class DecisionTreeClassificationGuide:
    """
    DECISION TREE: Tree-based classification
    
    Parameters:
    - max_depth: Maximum tree depth
    - min_samples_split: Minimum samples to split
    - min_samples_leaf: Minimum samples in leaf
    - criterion: 'gini' or 'entropy'
    """
    
    @staticmethod
    def decision_tree_classification(max_depth=5):
        """Decision Tree Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = DecisionTreeClassifier(
            max_depth=max_depth,
            criterion='gini',
            random_state=42
        )
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        
        print(f"Decision Tree (max_depth={max_depth}):")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"Feature Importances: {model.feature_importances_}")
        
        return model, X_test, y_test, y_pred

# ============================================
# 5. RANDOM FOREST CLASSIFICATION
# ============================================

class RandomForestClassificationGuide:
    """
    RANDOM FOREST: Ensemble of decision trees
    
    Parameters:
    - n_estimators: Number of trees
    - max_depth: Maximum tree depth
    - min_samples_split: Minimum samples to split
    """
    
    @staticmethod
    def random_forest_classification(n_estimators=100, max_depth=10):
        """Random Forest Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = RandomForestClassifier(
            n_estimators=n_estimators,
            max_depth=max_depth,
            random_state=42
        )
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        y_pred_proba = model.predict_proba(X_test)[:, 1]
        
        print(f"Random Forest (n_estimators={n_estimators}):")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"ROC AUC: {roc_auc_score(y_test, y_pred_proba):.4f}")
        print("Feature Importances:")
        for i, importance in enumerate(model.feature_importances_):
            print(f"  Feature {i+1}: {importance:.4f}")
        
        return model, X_test, y_test, y_pred, y_pred_proba

# ============================================
# 6. SUPPORT VECTOR MACHINE (SVM)
# ============================================

class SVMGuide:
    """
    SUPPORT VECTOR MACHINE: Finds optimal hyperplane
    
    Parameters:
    - kernel: 'linear', 'poly', 'rbf', 'sigmoid'
    - C: Regularization parameter
    - gamma: Kernel coefficient
    """
    
    @staticmethod
    def svm_classification(kernel='rbf', C=1.0):
        """Support Vector Machine Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train model
        model = SVC(kernel=kernel, C=C, probability=True, random_state=42)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]
        
        print(f"SVM (kernel={kernel}, C={C}):")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"F1 Score: {f1_score(y_test, y_pred):.4f}")
        print(f"Number of Support Vectors: {len(model.support_)}")
        
        return model, X_test_scaled, y_test, y_pred, y_pred_proba

# ============================================
# 7. NAIVE BAYES
# ============================================

class NaiveBayesGuide:
    """
    NAIVE BAYES: Based on Bayes' theorem
    
    Assumption: Features are independent
    
    Types:
    - GaussianNB: For continuous features
    - MultinomialNB: For count data
    - BernoulliNB: For binary features
    """
    
    @staticmethod
    def naive_bayes_classification():
        """Naive Bayes Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = GaussianNB()
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        y_pred_proba = model.predict_proba(X_test)[:, 1]
        
        print("Naive Bayes (Gaussian):")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"ROC AUC: {roc_auc_score(y_test, y_pred_proba):.4f}")
        
        return model, X_test, y_test, y_pred, y_pred_proba

# ============================================
# 8. GRADIENT BOOSTING
# ============================================

class GradientBoostingGuide:
    """
    GRADIENT BOOSTING: Sequential ensemble method
    
    Builds trees sequentially, each correcting previous errors
    """
    
    @staticmethod
    def gradient_boosting_classification():
        """Gradient Boosting Classification"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = GradientBoostingClassifier(
            n_estimators=100,
            learning_rate=0.1,
            max_depth=3,
            random_state=42
        )
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        y_pred_proba = model.predict_proba(X_test)[:, 1]
        
        print("Gradient Boosting:")
        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(f"ROC AUC: {roc_auc_score(y_test, y_pred_proba):.4f}")
        
        return model, X_test, y_test, y_pred, y_pred_proba

# ============================================
# 9. CLASSIFICATION METRICS
# ============================================

class ClassificationMetrics:
    """All classification evaluation metrics"""
    
    @staticmethod
    def confusion_matrix_analysis(y_true, y_pred):
        """Analyze confusion matrix"""
        cm = confusion_matrix(y_true, y_pred)
        
        print("Confusion Matrix:")
        print(cm)
        print(f"\nTrue Negatives (TN): {cm[0, 0]}")
        print(f"False Positives (FP): {cm[0, 1]}")
        print(f"False Negatives (FN): {cm[1, 0]}")
        print(f"True Positives (TP): {cm[1, 1]}")
        
        # Calculate metrics from confusion matrix
        tn, fp, fn, tp = cm.ravel()
        accuracy = (tp + tn) / (tp + tn + fp + fn)
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0
        specificity = tn / (tn + fp) if (tn + fp) > 0 else 0
        f1 = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0
        
        print(f"\nMetrics from Confusion Matrix:")
        print(f"Accuracy:    {accuracy:.4f}")
        print(f"Precision:   {precision:.4f}")
        print(f"Recall:      {recall:.4f}")
        print(f"Specificity: {specificity:.4f}")
        print(f"F1 Score:    {f1:.4f}")
        
        return cm
    
    @staticmethod
    def calculate_all_metrics(y_true, y_pred, y_pred_proba=None):
        """Calculate all classification metrics"""
        metrics = {
            'accuracy': accuracy_score(y_true, y_pred),
            'precision': precision_score(y_true, y_pred),
            'recall': recall_score(y_true, y_pred),
            'f1': f1_score(y_true, y_pred)
        }
        
        if y_pred_proba is not None:
            metrics['roc_auc'] = roc_auc_score(y_true, y_pred_proba)
        
        print("Classification Metrics:")
        for metric, value in metrics.items():
            print(f"  {metric.upper()}: {value:.4f}")
        
        return metrics
    
    @staticmethod
    def roc_curve_analysis(y_true, y_pred_proba):
        """ROC Curve and AUC"""
        fpr, tpr, thresholds = roc_curve(y_true, y_pred_proba)
        roc_auc = auc(fpr, tpr)
        
        print(f"ROC AUC: {roc_auc:.4f}")
        print(f"Optimal Threshold: {thresholds[np.argmax(tpr - fpr)]:.4f}")
        
        return fpr, tpr, roc_auc
    
    @staticmethod
    def precision_recall_curve_analysis(y_true, y_pred_proba):
        """Precision-Recall Curve"""
        precision, recall, thresholds = precision_recall_curve(y_true, y_pred_proba)
        
        # F1 score for each threshold
        f1_scores = 2 * (precision * recall) / (precision + recall + 1e-10)
        optimal_idx = np.argmax(f1_scores)
        optimal_threshold = thresholds[optimal_idx]
        
        print(f"Optimal Threshold (F1): {optimal_threshold:.4f}")
        print(f"Optimal F1 Score: {f1_scores[optimal_idx]:.4f}")
        
        return precision, recall, thresholds

# ============================================
# 10. COMPLETE CLASSIFICATION EXAMPLE
# ============================================

class CompleteClassificationExample:
    """Complete classification workflow"""
    
    @staticmethod
    def compare_all_models():
        """Compare all classification algorithms"""
        from sklearn.datasets import make_classification
        X, y = make_classification(
            n_samples=1000, n_features=4, n_classes=2, random_state=42
        )
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Define models
        models = {
            'Logistic Regression': LogisticRegression(random_state=42),
            'KNN (k=5)': KNeighborsClassifier(n_neighbors=5),
            'Decision Tree': DecisionTreeClassifier(random_state=42),
            'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
            'SVM (RBF)': SVC(kernel='rbf', probability=True, random_state=42),
            'Naive Bayes': GaussianNB(),
            'Gradient Boosting': GradientBoostingClassifier(random_state=42)
        }
        
        results = {}
        for name, model in models.items():
            if name in ['SVM (RBF)', 'Logistic Regression']:
                model.fit(X_train_scaled, y_train)
                y_pred = model.predict(X_test_scaled)
                if hasattr(model, 'predict_proba'):
                    y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]
                    roc_auc = roc_auc_score(y_test, y_pred_proba)
                else:
                    roc_auc = None
            else:
                model.fit(X_train, y_train)
                y_pred = model.predict(X_test)
                if hasattr(model, 'predict_proba'):
                    y_pred_proba = model.predict_proba(X_test)[:, 1]
                    roc_auc = roc_auc_score(y_test, y_pred_proba)
                else:
                    roc_auc = None
            
            accuracy = accuracy_score(y_test, y_pred)
            f1 = f1_score(y_test, y_pred)
            
            results[name] = {
                'accuracy': accuracy,
                'f1': f1,
                'roc_auc': roc_auc
            }
            
            print(f"{name:25s} - Accuracy: {accuracy:.4f}, F1: {f1:.4f}", end="")
            if roc_auc:
                print(f", ROC AUC: {roc_auc:.4f}")
            else:
                print()
        
        # Find best model
        best_model = max(results, key=lambda x: results[x]['accuracy'])
        print(f"\nBest Model (Accuracy): {best_model}")
        
        return results, best_model

# ============================================
# SUMMARY
# ============================================

"""
CLASSIFICATION ALGORITHMS:

1. Logistic Regression
   - Probabilistic
   - Interpretable
   - Fast training

2. K-Nearest Neighbors
   - Instance-based
   - No training phase
   - Sensitive to k value

3. Decision Tree
   - Interpretable
   - Handles non-linear
   - Can overfit

4. Random Forest
   - Ensemble method
   - Reduces overfitting
   - Feature importance

5. SVM
   - Effective for high-dim
   - Kernel trick
   - Can be slow

6. Naive Bayes
   - Fast
   - Probabilistic
   - Independence assumption

7. Gradient Boosting
   - Sequential learning
   - High accuracy
   - Can overfit

EVALUATION METRICS:
- Accuracy: Overall correctness
- Precision: True positives / (TP + FP)
- Recall: True positives / (TP + FN)
- F1 Score: Harmonic mean of precision and recall
- ROC AUC: Area under ROC curve
- Confusion Matrix: Detailed breakdown
"""

if __name__ == "__main__":
    print("=" * 50)
    print("CLASSIFICATION COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. Logistic Regression:")
    _, _, y_test, y_pred, y_pred_proba = LogisticRegressionGuide.binary_classification()
    
    print("\n2. Classification Metrics:")
    ClassificationMetrics.calculate_all_metrics(y_test, y_pred, y_pred_proba)
    ClassificationMetrics.confusion_matrix_analysis(y_test, y_pred)
    
    print("\n3. Compare All Models:")
    CompleteClassificationExample.compare_all_models()
