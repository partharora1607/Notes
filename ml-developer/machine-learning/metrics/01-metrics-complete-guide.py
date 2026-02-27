"""
============================================
ML METRICS - COMPLETE DEEP DIVE
============================================

This file covers:
- Regression Metrics
- Classification Metrics
- Clustering Metrics
- Multi-class Metrics
- Imbalanced Data Metrics
- Custom Metrics
"""

import numpy as np
from sklearn.metrics import (
    # Regression
    mean_squared_error, mean_absolute_error, r2_score,
    explained_variance_score, max_error,
    # Classification
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report,
    roc_curve, auc, roc_auc_score,
    precision_recall_curve, average_precision_score,
    # Multi-class
    precision_recall_fscore_support,
    # Clustering
    silhouette_score, calinski_harabasz_score, davies_bouldin_score,
    adjusted_rand_score, normalized_mutual_info_score
)
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. REGRESSION METRICS
# ============================================

class RegressionMetricsGuide:
    """Complete guide to regression metrics"""
    
    @staticmethod
    def mean_squared_error_guide(y_true, y_pred):
        """Mean Squared Error (MSE)"""
        mse = mean_squared_error(y_true, y_pred)
        
        print("Mean Squared Error (MSE):")
        print(f"  Formula: (1/n) * Σ(y_true - y_pred)²")
        print(f"  Value: {mse:.4f}")
        print(f"  Range: [0, ∞)")
        print(f"  Lower is better")
        print(f"  Sensitive to outliers")
        
        return mse
    
    @staticmethod
    def root_mean_squared_error(y_true, y_pred):
        """Root Mean Squared Error (RMSE)"""
        rmse = np.sqrt(mean_squared_error(y_true, y_pred))
        
        print("Root Mean Squared Error (RMSE):")
        print(f"  Formula: √MSE")
        print(f"  Value: {rmse:.4f}")
        print(f"  Range: [0, ∞)")
        print(f"  Lower is better")
        print(f"  Same units as target variable")
        
        return rmse
    
    @staticmethod
    def mean_absolute_error_guide(y_true, y_pred):
        """Mean Absolute Error (MAE)"""
        mae = mean_absolute_error(y_true, y_pred)
        
        print("Mean Absolute Error (MAE):")
        print(f"  Formula: (1/n) * Σ|y_true - y_pred|")
        print(f"  Value: {mae:.4f}")
        print(f"  Range: [0, ∞)")
        print(f"  Lower is better")
        print(f"  Less sensitive to outliers than MSE")
        
        return mae
    
    @staticmethod
    def r2_score_guide(y_true, y_pred):
        """R² Score (Coefficient of Determination)"""
        r2 = r2_score(y_true, y_pred)
        
        print("R² Score (Coefficient of Determination):")
        print(f"  Formula: 1 - (SS_res / SS_tot)")
        print(f"  Value: {r2:.4f}")
        print(f"  Range: (-∞, 1]")
        print(f"  Higher is better")
        print(f"  1.0 = perfect prediction")
        print(f"  0.0 = same as predicting mean")
        print(f"  < 0 = worse than predicting mean")
        
        return r2
    
    @staticmethod
    def mean_absolute_percentage_error(y_true, y_pred):
        """Mean Absolute Percentage Error (MAPE)"""
        mape = np.mean(np.abs((y_true - y_pred) / (y_true + 1e-10))) * 100
        
        print("Mean Absolute Percentage Error (MAPE):")
        print(f"  Formula: (1/n) * Σ|(y_true - y_pred) / y_true| * 100")
        print(f"  Value: {mape:.2f}%")
        print(f"  Range: [0, ∞)")
        print(f"  Lower is better")
        print(f"  Percentage-based, easy to interpret")
        
        return mape
    
    @staticmethod
    def explained_variance_score_guide(y_true, y_pred):
        """Explained Variance Score"""
        evs = explained_variance_score(y_true, y_pred)
        
        print("Explained Variance Score:")
        print(f"  Value: {evs:.4f}")
        print(f"  Range: (-∞, 1]")
        print(f"  Higher is better")
        print(f"  Best possible score is 1.0")
        
        return evs
    
    @staticmethod
    def calculate_all_regression_metrics(y_true, y_pred):
        """Calculate all regression metrics"""
        metrics = {
            'MSE': mean_squared_error(y_true, y_pred),
            'RMSE': np.sqrt(mean_squared_error(y_true, y_pred)),
            'MAE': mean_absolute_error(y_true, y_pred),
            'R²': r2_score(y_true, y_pred),
            'Explained Variance': explained_variance_score(y_true, y_pred),
            'Max Error': max_error(y_true, y_pred),
            'MAPE': np.mean(np.abs((y_true - y_pred) / (y_true + 1e-10))) * 100
        }
        
        print("All Regression Metrics:")
        for metric, value in metrics.items():
            print(f"  {metric:20s}: {value:.4f}")
        
        return metrics

# ============================================
# 2. CLASSIFICATION METRICS
# ============================================

class ClassificationMetricsGuide:
    """Complete guide to classification metrics"""
    
    @staticmethod
    def confusion_matrix_analysis(y_true, y_pred):
        """Detailed confusion matrix analysis"""
        cm = confusion_matrix(y_true, y_pred)
        tn, fp, fn, tp = cm.ravel()
        
        print("Confusion Matrix:")
        print(f"                Predicted")
        print(f"              Negative  Positive")
        print(f"Actual Negative   {tn:3d}      {fp:3d}")
        print(f"        Positive   {fn:3d}      {tp:3d}")
        
        print("\nComponents:")
        print(f"  True Negatives (TN):  {tn}")
        print(f"  False Positives (FP): {fp} (Type I Error)")
        print(f"  False Negatives (FN): {fn} (Type II Error)")
        print(f"  True Positives (TP):  {tp}")
        
        return cm, tn, fp, fn, tp
    
    @staticmethod
    def accuracy_score_guide(y_true, y_pred, tn, fp, fn, tp):
        """Accuracy Score"""
        accuracy = accuracy_score(y_true, y_pred)
        accuracy_calc = (tp + tn) / (tp + tn + fp + fn)
        
        print("Accuracy:")
        print(f"  Formula: (TP + TN) / (TP + TN + FP + FN)")
        print(f"  Value: {accuracy:.4f}")
        print(f"  Calculated: {accuracy_calc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Overall correctness")
        print(f"  Can be misleading with imbalanced data")
        
        return accuracy
    
    @staticmethod
    def precision_score_guide(y_true, y_pred, tp, fp):
        """Precision Score"""
        precision = precision_score(y_true, y_pred)
        precision_calc = tp / (tp + fp) if (tp + fp) > 0 else 0
        
        print("Precision:")
        print(f"  Formula: TP / (TP + FP)")
        print(f"  Value: {precision:.4f}")
        print(f"  Calculated: {precision_calc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Of all positive predictions, how many are correct?")
        print(f"  Also called Positive Predictive Value")
        
        return precision
    
    @staticmethod
    def recall_score_guide(y_true, y_pred, tp, fn):
        """Recall Score (Sensitivity)"""
        recall = recall_score(y_true, y_pred)
        recall_calc = tp / (tp + fn) if (tp + fn) > 0 else 0
        
        print("Recall (Sensitivity):")
        print(f"  Formula: TP / (TP + FN)")
        print(f"  Value: {recall:.4f}")
        print(f"  Calculated: {recall_calc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Of all actual positives, how many did we find?")
        print(f"  Also called True Positive Rate (TPR)")
        
        return recall
    
    @staticmethod
    def specificity_score(tn, fp):
        """Specificity (True Negative Rate)"""
        specificity = tn / (tn + fp) if (tn + fp) > 0 else 0
        
        print("Specificity (True Negative Rate):")
        print(f"  Formula: TN / (TN + FP)")
        print(f"  Value: {specificity:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Of all actual negatives, how many did we correctly identify?")
        
        return specificity
    
    @staticmethod
    def f1_score_guide(y_true, y_pred, precision, recall):
        """F1 Score"""
        f1 = f1_score(y_true, y_pred)
        f1_calc = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0
        
        print("F1 Score:")
        print(f"  Formula: 2 * (Precision * Recall) / (Precision + Recall)")
        print(f"  Value: {f1:.4f}")
        print(f"  Calculated: {f1_calc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Harmonic mean of precision and recall")
        print(f"  Good for imbalanced data")
        
        return f1
    
    @staticmethod
    def roc_auc_score_guide(y_true, y_pred_proba):
        """ROC AUC Score"""
        roc_auc = roc_auc_score(y_true, y_pred_proba)
        fpr, tpr, thresholds = roc_curve(y_true, y_pred_proba)
        roc_auc_calc = auc(fpr, tpr)
        
        print("ROC AUC Score:")
        print(f"  Value: {roc_auc:.4f}")
        print(f"  Calculated: {roc_auc_calc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  0.5 = random classifier")
        print(f"  1.0 = perfect classifier")
        print(f"  Area under ROC curve")
        print(f"  Good for imbalanced data")
        
        return roc_auc, fpr, tpr
    
    @staticmethod
    def precision_recall_auc_guide(y_true, y_pred_proba):
        """Precision-Recall AUC"""
        pr_auc = average_precision_score(y_true, y_pred_proba)
        precision, recall, _ = precision_recall_curve(y_true, y_pred_proba)
        
        print("Precision-Recall AUC:")
        print(f"  Value: {pr_auc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Better than ROC AUC for imbalanced data")
        
        return pr_auc, precision, recall
    
    @staticmethod
    def calculate_all_classification_metrics(y_true, y_pred, y_pred_proba=None):
        """Calculate all classification metrics"""
        cm = confusion_matrix(y_true, y_pred)
        tn, fp, fn, tp = cm.ravel()
        
        metrics = {
            'Accuracy': accuracy_score(y_true, y_pred),
            'Precision': precision_score(y_true, y_pred),
            'Recall': recall_score(y_true, y_pred),
            'F1 Score': f1_score(y_true, y_pred),
            'Specificity': tn / (tn + fp) if (tn + fp) > 0 else 0
        }
        
        if y_pred_proba is not None:
            metrics['ROC AUC'] = roc_auc_score(y_true, y_pred_proba)
            metrics['PR AUC'] = average_precision_score(y_true, y_pred_proba)
        
        print("All Classification Metrics:")
        for metric, value in metrics.items():
            print(f"  {metric:15s}: {value:.4f}")
        
        return metrics

# ============================================
# 3. MULTI-CLASS METRICS
# ============================================

class MultiClassMetricsGuide:
    """Metrics for multi-class classification"""
    
    @staticmethod
    def multi_class_metrics(y_true, y_pred):
        """Calculate multi-class metrics"""
        # Macro average (unweighted mean)
        precision_macro = precision_score(y_true, y_pred, average='macro')
        recall_macro = recall_score(y_true, y_pred, average='macro')
        f1_macro = f1_score(y_true, y_pred, average='macro')
        
        # Micro average (aggregates contributions)
        precision_micro = precision_score(y_true, y_pred, average='micro')
        recall_micro = recall_score(y_true, y_pred, average='micro')
        f1_micro = f1_score(y_true, y_pred, average='micro')
        
        # Weighted average (weighted by support)
        precision_weighted = precision_score(y_true, y_pred, average='weighted')
        recall_weighted = recall_score(y_true, y_pred, average='weighted')
        f1_weighted = f1_score(y_true, y_pred, average='weighted')
        
        print("Multi-class Metrics:")
        print("\nMacro Average (unweighted mean):")
        print(f"  Precision: {precision_macro:.4f}")
        print(f"  Recall:    {recall_macro:.4f}")
        print(f"  F1 Score:  {f1_macro:.4f}")
        
        print("\nMicro Average (aggregates):")
        print(f"  Precision: {precision_micro:.4f}")
        print(f"  Recall:    {recall_micro:.4f}")
        print(f"  F1 Score:  {f1_micro:.4f}")
        
        print("\nWeighted Average (by support):")
        print(f"  Precision: {precision_weighted:.4f}")
        print(f"  Recall:    {recall_weighted:.4f}")
        print(f"  F1 Score:  {f1_weighted:.4f}")
        
        # Per-class metrics
        precision, recall, f1, support = precision_recall_fscore_support(
            y_true, y_pred
        )
        
        print("\nPer-class Metrics:")
        for i in range(len(precision)):
            print(f"  Class {i}: Precision={precision[i]:.4f}, "
                  f"Recall={recall[i]:.4f}, F1={f1[i]:.4f}, Support={support[i]}")
        
        return {
            'macro': {'precision': precision_macro, 'recall': recall_macro, 'f1': f1_macro},
            'micro': {'precision': precision_micro, 'recall': recall_micro, 'f1': f1_micro},
            'weighted': {'precision': precision_weighted, 'recall': recall_weighted, 'f1': f1_weighted}
        }

# ============================================
# 4. CLUSTERING METRICS
# ============================================

class ClusteringMetricsGuide:
    """Complete guide to clustering metrics"""
    
    @staticmethod
    def silhouette_score_guide(X, y_pred):
        """Silhouette Score"""
        silhouette = silhouette_score(X, y_pred)
        
        print("Silhouette Score:")
        print(f"  Value: {silhouette:.4f}")
        print(f"  Range: [-1, 1]")
        print(f"  Higher is better")
        print(f"  1 = perfect clustering")
        print(f"  0 = overlapping clusters")
        print(f"  -1 = wrong clustering")
        print(f"  Measures how similar object is to its cluster vs other clusters")
        
        return silhouette
    
    @staticmethod
    def calinski_harabasz_score_guide(X, y_pred):
        """Calinski-Harabasz Index"""
        ch_score = calinski_harabasz_score(X, y_pred)
        
        print("Calinski-Harabasz Index:")
        print(f"  Value: {ch_score:.4f}")
        print(f"  Range: [0, ∞)")
        print(f"  Higher is better")
        print(f"  Ratio of between-cluster to within-cluster variance")
        
        return ch_score
    
    @staticmethod
    def davies_bouldin_score_guide(X, y_pred):
        """Davies-Bouldin Index"""
        db_score = davies_bouldin_score(X, y_pred)
        
        print("Davies-Bouldin Index:")
        print(f"  Value: {db_score:.4f}")
        print(f"  Range: [0, ∞)")
        print(f"  Lower is better")
        print(f"  Average similarity ratio of clusters")
        
        return db_score
    
    @staticmethod
    def external_clustering_metrics(y_true, y_pred):
        """External metrics (require true labels)"""
        ari = adjusted_rand_score(y_true, y_pred)
        nmi = normalized_mutual_info_score(y_true, y_pred)
        
        print("External Clustering Metrics:")
        print(f"  Adjusted Rand Index: {ari:.4f} (higher is better, range: [-1, 1])")
        print(f"  Normalized MI:       {nmi:.4f} (higher is better, range: [0, 1])")
        
        return {'ari': ari, 'nmi': nmi}

# ============================================
# 5. IMBALANCED DATA METRICS
# ============================================

class ImbalancedDataMetrics:
    """Metrics for imbalanced datasets"""
    
    @staticmethod
    def balanced_accuracy_score(y_true, y_pred):
        """Balanced Accuracy"""
        from sklearn.metrics import balanced_accuracy_score
        
        balanced_acc = balanced_accuracy_score(y_true, y_pred)
        regular_acc = accuracy_score(y_true, y_pred)
        
        print("Balanced Accuracy:")
        print(f"  Value: {balanced_acc:.4f}")
        print(f"  Regular Accuracy: {regular_acc:.4f}")
        print(f"  Range: [0, 1]")
        print(f"  Higher is better")
        print(f"  Average of recall for each class")
        print(f"  Better for imbalanced data")
        
        return balanced_acc
    
    @staticmethod
    def matthews_correlation_coefficient(y_true, y_pred):
        """Matthews Correlation Coefficient"""
        from sklearn.metrics import matthews_corrcoef
        
        mcc = matthews_corrcoef(y_true, y_pred)
        
        print("Matthews Correlation Coefficient:")
        print(f"  Value: {mcc:.4f}")
        print(f"  Range: [-1, 1]")
        print(f"  Higher is better")
        print(f"  1 = perfect prediction")
        print(f"  0 = random prediction")
        print(f"  -1 = inverse prediction")
        print(f"  Good for imbalanced data")
        
        return mcc

# ============================================
# 6. CUSTOM METRICS
# ============================================

class CustomMetrics:
    """Custom metric implementations"""
    
    @staticmethod
    def custom_regression_metric(y_true, y_pred):
        """Example custom regression metric"""
        # Mean Absolute Percentage Error with handling
        errors = np.abs((y_true - y_pred) / (y_true + 1e-10))
        mape = np.mean(errors) * 100
        
        # Symmetric MAPE
        smape = np.mean(2 * np.abs(y_true - y_pred) / (np.abs(y_true) + np.abs(y_pred) + 1e-10)) * 100
        
        print("Custom Regression Metrics:")
        print(f"  MAPE:  {mape:.2f}%")
        print(f"  sMAPE: {smape:.2f}%")
        
        return mape, smape
    
    @staticmethod
    def custom_classification_metric(y_true, y_pred, tp, fp, fn, tn):
        """Example custom classification metric"""
        # Youden's J statistic
        sensitivity = tp / (tp + fn) if (tp + fn) > 0 else 0
        specificity = tn / (tn + fp) if (tn + fp) > 0 else 0
        youdens_j = sensitivity + specificity - 1
        
        # F-beta score (beta=2, emphasizes recall)
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0
        f2 = (1 + 2**2) * (precision * recall) / (2**2 * precision + recall) if (2**2 * precision + recall) > 0 else 0
        
        print("Custom Classification Metrics:")
        print(f"  Youden's J: {youdens_j:.4f}")
        print(f"  F2 Score:    {f2:.4f} (emphasizes recall)")
        
        return youdens_j, f2

# ============================================
# SUMMARY
# ============================================

"""
METRICS SUMMARY:

REGRESSION:
- MSE: Mean Squared Error (sensitive to outliers)
- RMSE: Root Mean Squared Error (same units)
- MAE: Mean Absolute Error (robust to outliers)
- R²: Coefficient of Determination
- MAPE: Mean Absolute Percentage Error

CLASSIFICATION:
- Accuracy: Overall correctness
- Precision: TP / (TP + FP)
- Recall: TP / (TP + FN)
- F1: Harmonic mean of precision and recall
- ROC AUC: Area under ROC curve
- PR AUC: Area under PR curve

CLUSTERING:
- Silhouette: [-1, 1] (higher better)
- Calinski-Harabasz: [0, ∞] (higher better)
- Davies-Bouldin: [0, ∞] (lower better)
- ARI: External metric
- NMI: External metric
"""

if __name__ == "__main__":
    print("=" * 50)
    print("ML METRICS COMPLETE GUIDE")
    print("=" * 50)
    
    # Example usage
    y_true_reg = np.array([1, 2, 3, 4, 5])
    y_pred_reg = np.array([1.1, 2.2, 2.9, 4.1, 4.8])
    
    print("\nRegression Metrics:")
    RegressionMetricsGuide.calculate_all_regression_metrics(y_true_reg, y_pred_reg)
    
    y_true_clf = np.array([0, 1, 1, 0, 1, 0, 1, 1])
    y_pred_clf = np.array([0, 1, 1, 0, 0, 1, 1, 1])
    y_pred_proba = np.array([0.1, 0.9, 0.8, 0.2, 0.4, 0.6, 0.9, 0.85])
    
    print("\nClassification Metrics:")
    cm, tn, fp, fn, tp = ClassificationMetricsGuide.confusion_matrix_analysis(y_true_clf, y_pred_clf)
    ClassificationMetricsGuide.calculate_all_classification_metrics(y_true_clf, y_pred_clf, y_pred_proba)
