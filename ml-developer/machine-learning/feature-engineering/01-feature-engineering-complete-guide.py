"""
============================================
FEATURE ENGINEERING - COMPLETE DEEP DIVE
============================================

This file covers:
- Feature creation
- Feature selection
- Feature transformation
- Dimensionality reduction
- Feature interaction
- Domain-specific features
"""

import numpy as np
import pandas as pd
from sklearn.feature_selection import (
    SelectKBest, f_classif, chi2, mutual_info_classif,
    RFE, RFECV, SelectFromModel
)
from sklearn.decomposition import PCA, TruncatedSVD
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import PolynomialFeatures
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. FEATURE CREATION
# ============================================

class FeatureCreation:
    """Create new features from existing ones"""
    
    @staticmethod
    def mathematical_operations():
        """Mathematical feature creation"""
        df = pd.DataFrame({
            'x1': [1, 2, 3, 4, 5],
            'x2': [10, 20, 30, 40, 50],
            'x3': [100, 200, 300, 400, 500]
        })
        
        # Sum
        df['sum'] = df['x1'] + df['x2'] + df['x3']
        
        # Product
        df['product'] = df['x1'] * df['x2']
        
        # Ratio
        df['ratio'] = df['x2'] / df['x1']
        
        # Difference
        df['diff'] = df['x2'] - df['x1']
        
        # Power
        df['x1_squared'] = df['x1'] ** 2
        
        # Square root
        df['x2_sqrt'] = np.sqrt(df['x2'])
        
        print("Mathematical Feature Creation:")
        print(df)
        
        return df
    
    @staticmethod
    def polynomial_features_example():
        """Polynomial features"""
        X = np.array([[1, 2], [3, 4], [5, 6]])
        
        poly = PolynomialFeatures(degree=2, include_bias=False)
        X_poly = poly.fit_transform(X)
        
        print("Polynomial Features:")
        print(f"  Original: {X.shape}")
        print(f"  Polynomial: {X_poly.shape}")
        print(f"  Features: {poly.get_feature_names_out(['x1', 'x2'])}")
        
        return poly, X_poly
    
    @staticmethod
    def interaction_features():
        """Create interaction features"""
        df = pd.DataFrame({
            'age': [25, 30, 35, 40, 45],
            'income': [50000, 60000, 70000, 80000, 90000],
            'education': [12, 14, 16, 18, 20]
        })
        
        # Interaction: age * income
        df['age_income'] = df['age'] * df['income']
        
        # Interaction: age / income (normalized)
        df['age_per_income'] = df['age'] / (df['income'] / 1000)
        
        print("Interaction Features:")
        print(df)
        
        return df

# ============================================
# 2. FEATURE SELECTION
# ============================================

class FeatureSelectionGuide:
    """Complete guide to feature selection"""
    
    @staticmethod
    def univariate_selection():
        """Univariate feature selection"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        # Select k best features
        selector = SelectKBest(score_func=f_classif, k=5)
        X_selected = selector.fit_transform(X, y)
        
        print("Univariate Feature Selection:")
        print(f"  Original features: {X.shape[1]}")
        print(f"  Selected features: {X_selected.shape[1]}")
        print(f"  Selected indices: {selector.get_support(indices=True)}")
        print(f"  Feature scores: {selector.scores_}")
        
        return selector, X_selected
    
    @staticmethod
    def recursive_feature_elimination():
        """Recursive Feature Elimination"""
        from sklearn.datasets import make_classification
        from sklearn.linear_model import LogisticRegression
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        model = LogisticRegression(random_state=42)
        rfe = RFE(model, n_features_to_select=5)
        X_selected = rfe.fit_transform(X, y)
        
        print("Recursive Feature Elimination:")
        print(f"  Selected features: {X_selected.shape[1]}")
        print(f"  Feature rankings: {rfe.ranking_}")
        print(f"  Selected features: {rfe.support_}")
        
        return rfe, X_selected
    
    @staticmethod
    def model_based_selection():
        """Model-based feature selection"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        # Use Random Forest feature importance
        model = RandomForestClassifier(random_state=42)
        model.fit(X, y)
        
        # Select features based on importance
        selector = SelectFromModel(model, threshold='median')
        X_selected = selector.fit_transform(X, y)
        
        print("Model-based Feature Selection:")
        print(f"  Original features: {X.shape[1]}")
        print(f"  Selected features: {X_selected.shape[1]}")
        print(f"  Feature importances: {model.feature_importances_}")
        
        return selector, X_selected

# ============================================
# 3. DIMENSIONALITY REDUCTION
# ============================================

class DimensionalityReduction:
    """Dimensionality reduction techniques"""
    
    @staticmethod
    def pca_example():
        """Principal Component Analysis"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        # Apply PCA
        pca = PCA(n_components=3)
        X_pca = pca.fit_transform(X)
        
        print("Principal Component Analysis (PCA):")
        print(f"  Original shape: {X.shape}")
        print(f"  PCA shape: {X_pca.shape}")
        print(f"  Explained variance ratio: {pca.explained_variance_ratio_}")
        print(f"  Cumulative explained variance: {pca.explained_variance_ratio_.cumsum()}")
        
        return pca, X_pca
    
    @staticmethod
    def truncated_svd():
        """Truncated SVD"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=100, n_features=10, random_state=42)
        
        svd = TruncatedSVD(n_components=3, random_state=42)
        X_svd = svd.fit_transform(X)
        
        print("Truncated SVD:")
        print(f"  Original shape: {X.shape}")
        print(f"  SVD shape: {X_svd.shape}")
        print(f"  Explained variance ratio: {svd.explained_variance_ratio_}")
        
        return svd, X_svd

# ============================================
# 4. DOMAIN-SPECIFIC FEATURES
# ============================================

class DomainSpecificFeatures:
    """Domain-specific feature engineering"""
    
    @staticmethod
    def time_features():
        """Time-based features"""
        dates = pd.date_range('2023-01-01', periods=365, freq='D')
        df = pd.DataFrame({'date': dates})
        
        # Extract time features
        df['year'] = df['date'].dt.year
        df['month'] = df['date'].dt.month
        df['day'] = df['date'].dt.day
        df['day_of_week'] = df['date'].dt.dayofweek
        df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
        df['quarter'] = df['date'].dt.quarter
        
        print("Time-based Features:")
        print(df.head(10))
        
        return df
    
    @staticmethod
    def text_features():
        """Text-based features"""
        texts = [
            "Hello world",
            "Machine learning is great",
            "Python programming",
            "Data science"
        ]
        
        df = pd.DataFrame({'text': texts})
        
        # Text features
        df['length'] = df['text'].str.len()
        df['word_count'] = df['text'].str.split().str.len()
        df['char_count'] = df['text'].str.replace(' ', '').str.len()
        df['uppercase_count'] = df['text'].str.findall(r'[A-Z]').str.len()
        df['digit_count'] = df['text'].str.findall(r'\d').str.len()
        
        print("Text-based Features:")
        print(df)
        
        return df

# ============================================
# SUMMARY
# ============================================

"""
FEATURE ENGINEERING SUMMARY:

Feature Creation:
- Mathematical operations (sum, product, ratio)
- Polynomial features
- Interaction features
- Domain-specific features

Feature Selection:
- Univariate selection
- Recursive feature elimination
- Model-based selection
- Remove redundant features

Dimensionality Reduction:
- PCA: Principal components
- SVD: Singular value decomposition
- Reduce features while preserving information

Best Practices:
- Create features based on domain knowledge
- Remove highly correlated features
- Use feature importance for selection
- Validate feature engineering on validation set
"""

if __name__ == "__main__":
    print("=" * 50)
    print("FEATURE ENGINEERING COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. Feature Creation:")
    FeatureCreation.mathematical_operations()
    
    print("\n2. Feature Selection:")
    FeatureSelectionGuide.univariate_selection()
    
    print("\n3. Dimensionality Reduction:")
    DimensionalityReduction.pca_example()
