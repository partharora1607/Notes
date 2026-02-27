"""
============================================
DATA PREPROCESSING - COMPLETE DEEP DIVE
============================================

This file covers:
- Handling missing values
- Feature scaling (Standardization, Normalization)
- Encoding categorical variables
- Feature transformation
- Outlier detection and handling
- Data splitting
"""

import numpy as np
import pandas as pd
from sklearn.preprocessing import (
    StandardScaler, MinMaxScaler, RobustScaler, Normalizer,
    LabelEncoder, OneHotEncoder, OrdinalEncoder,
    PolynomialFeatures, PowerTransformer, QuantileTransformer
)
from sklearn.impute import SimpleImputer, KNNImputer
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. HANDLING MISSING VALUES
# ============================================

class MissingValuesGuide:
    """Complete guide to handling missing values"""
    
    @staticmethod
    def simple_imputation():
        """Simple Imputation strategies"""
        # Create data with missing values
        X = np.array([[1, 2], [np.nan, 3], [7, 6], [8, np.nan]])
        
        # Mean imputation
        imputer_mean = SimpleImputer(strategy='mean')
        X_mean = imputer_mean.fit_transform(X)
        print("Mean Imputation:")
        print(X_mean)
        
        # Median imputation
        imputer_median = SimpleImputer(strategy='median')
        X_median = imputer_median.fit_transform(X)
        print("\nMedian Imputation:")
        print(X_median)
        
        # Most frequent (for categorical)
        imputer_mode = SimpleImputer(strategy='most_frequent')
        X_mode = imputer_mode.fit_transform(X)
        print("\nMode Imputation:")
        print(X_mode)
        
        # Constant value
        imputer_constant = SimpleImputer(strategy='constant', fill_value=0)
        X_constant = imputer_constant.fit_transform(X)
        print("\nConstant Imputation (0):")
        print(X_constant)
        
        return imputer_mean, X_mean
    
    @staticmethod
    def knn_imputation():
        """K-Nearest Neighbors Imputation"""
        X = np.array([[1, 2], [np.nan, 3], [7, 6], [8, np.nan], [3, 4]])
        
        # KNN Imputation
        imputer_knn = KNNImputer(n_neighbors=2)
        X_knn = imputer_knn.fit_transform(X)
        
        print("KNN Imputation:")
        print(X_knn)
        
        return imputer_knn, X_knn
    
    @staticmethod
    def pandas_missing_values():
        """Pandas methods for missing values"""
        df = pd.DataFrame({
            'A': [1, 2, np.nan, 4, 5],
            'B': [1.1, np.nan, 3.3, 4.4, 5.5],
            'C': ['a', 'b', np.nan, 'd', 'e']
        })
        
        print("Original DataFrame:")
        print(df)
        print(f"\nMissing values:\n{df.isnull().sum()}")
        
        # Drop rows with any missing values
        df_dropped = df.dropna()
        print(f"\nAfter dropna(): {len(df_dropped)} rows")
        
        # Fill with forward fill
        df_ffill = df.fillna(method='ffill')
        print("\nForward fill:")
        print(df_ffill)
        
        # Fill with backward fill
        df_bfill = df.fillna(method='bfill')
        print("\nBackward fill:")
        print(df_bfill)
        
        # Fill with specific value
        df_filled = df.fillna(0)
        print("\nFill with 0:")
        print(df_filled)
        
        return df

# ============================================
# 2. FEATURE SCALING
# ============================================

class FeatureScalingGuide:
    """Complete guide to feature scaling"""
    
    @staticmethod
    def standard_scaler():
        """StandardScaler (Z-score normalization)"""
        X = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]])
        
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        print("StandardScaler (Z-score normalization):")
        print(f"  Formula: (x - mean) / std")
        print(f"  Mean: {X_scaled.mean(axis=0)}")
        print(f"  Std:  {X_scaled.std(axis=0)}")
        print(f"  Scaled data:\n{X_scaled}")
        
        return scaler, X_scaled
    
    @staticmethod
    def min_max_scaler():
        """MinMaxScaler (0-1 normalization)"""
        X = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]])
        
        scaler = MinMaxScaler()
        X_scaled = scaler.fit_transform(X)
        
        print("MinMaxScaler (0-1 normalization):")
        print(f"  Formula: (x - min) / (max - min)")
        print(f"  Range: [0, 1]")
        print(f"  Min: {X_scaled.min(axis=0)}")
        print(f"  Max: {X_scaled.max(axis=0)}")
        print(f"  Scaled data:\n{X_scaled}")
        
        return scaler, X_scaled
    
    @staticmethod
    def robust_scaler():
        """RobustScaler (median and IQR)"""
        X = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12], [100, 200, 300]])
        
        scaler = RobustScaler()
        X_scaled = scaler.fit_transform(X)
        
        print("RobustScaler (median and IQR):")
        print(f"  Formula: (x - median) / IQR")
        print(f"  Robust to outliers")
        print(f"  Scaled data:\n{X_scaled}")
        
        return scaler, X_scaled
    
    @staticmethod
    def normalizer():
        """Normalizer (row-wise normalization)"""
        X = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
        
        normalizer = Normalizer()
        X_normalized = normalizer.fit_transform(X)
        
        print("Normalizer (row-wise):")
        print(f"  Normalizes each row to unit norm")
        print(f"  Normalized data:\n{X_normalized}")
        
        return normalizer, X_normalized

# ============================================
# 3. ENCODING CATEGORICAL VARIABLES
# ============================================

class CategoricalEncodingGuide:
    """Complete guide to encoding categorical variables"""
    
    @staticmethod
    def label_encoding():
        """Label Encoding (for ordinal data)"""
        categories = ['low', 'medium', 'high', 'low', 'high']
        
        encoder = LabelEncoder()
        encoded = encoder.fit_transform(categories)
        
        print("Label Encoding:")
        print(f"  Original: {categories}")
        print(f"  Encoded:  {encoded}")
        print(f"  Classes:  {encoder.classes_}")
        
        # Inverse transform
        decoded = encoder.inverse_transform([0, 1, 2])
        print(f"  Decoded:  {decoded}")
        
        return encoder, encoded
    
    @staticmethod
    def one_hot_encoding():
        """One-Hot Encoding (for nominal data)"""
        categories = [['red'], ['blue'], ['green'], ['red'], ['blue']]
        
        encoder = OneHotEncoder(sparse=False)
        encoded = encoder.fit_transform(categories)
        
        print("One-Hot Encoding:")
        print(f"  Original: {categories}")
        print(f"  Encoded shape: {encoded.shape}")
        print(f"  Encoded:\n{encoded}")
        print(f"  Categories: {encoder.categories_}")
        
        return encoder, encoded
    
    @staticmethod
    def ordinal_encoding():
        """Ordinal Encoding"""
        categories = [['low'], ['medium'], ['high'], ['low'], ['high']]
        
        encoder = OrdinalEncoder(categories=[['low', 'medium', 'high']])
        encoded = encoder.fit_transform(categories)
        
        print("Ordinal Encoding:")
        print(f"  Original: {categories}")
        print(f"  Encoded:  {encoded.flatten()}")
        
        return encoder, encoded

# ============================================
# 4. FEATURE TRANSFORMATION
# ============================================

class FeatureTransformationGuide:
    """Feature transformation methods"""
    
    @staticmethod
    def polynomial_features():
        """Polynomial Features"""
        X = np.array([[1, 2], [3, 4], [5, 6]])
        
        # Create polynomial features
        poly = PolynomialFeatures(degree=2, include_bias=False)
        X_poly = poly.fit_transform(X)
        
        print("Polynomial Features (degree=2):")
        print(f"  Original shape: {X.shape}")
        print(f"  Polynomial shape: {X_poly.shape}")
        print(f"  Feature names: {poly.get_feature_names_out(['x1', 'x2'])}")
        print(f"  Polynomial features:\n{X_poly}")
        
        return poly, X_poly
    
    @staticmethod
    def power_transformer():
        """Power Transformer (Box-Cox, Yeo-Johnson)"""
        # Generate skewed data
        X = np.random.exponential(scale=2, size=(100, 1))
        
        # Yeo-Johnson (works with negative values)
        transformer = PowerTransformer(method='yeo-johnson')
        X_transformed = transformer.fit_transform(X)
        
        print("Power Transformer (Yeo-Johnson):")
        print(f"  Original mean: {X.mean():.4f}, std: {X.std():.4f}")
        print(f"  Transformed mean: {X_transformed.mean():.4f}, std: {X_transformed.std():.4f}")
        
        return transformer, X_transformed
    
    @staticmethod
    def quantile_transformer():
        """Quantile Transformer"""
        X = np.random.exponential(scale=2, size=(100, 1))
        
        transformer = QuantileTransformer(output_distribution='normal', random_state=42)
        X_transformed = transformer.fit_transform(X)
        
        print("Quantile Transformer:")
        print(f"  Maps to uniform/normal distribution")
        print(f"  Transformed mean: {X_transformed.mean():.4f}, std: {X_transformed.std():.4f}")
        
        return transformer, X_transformed

# ============================================
# 5. OUTLIER DETECTION AND HANDLING
# ============================================

class OutlierHandlingGuide:
    """Outlier detection and handling"""
    
    @staticmethod
    def iqr_method():
        """IQR (Interquartile Range) method"""
        data = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 100])
        
        Q1 = np.percentile(data, 25)
        Q3 = np.percentile(data, 75)
        IQR = Q3 - Q1
        
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        
        outliers = data[(data < lower_bound) | (data > upper_bound)]
        cleaned = data[(data >= lower_bound) & (data <= upper_bound)]
        
        print("IQR Method for Outlier Detection:")
        print(f"  Q1: {Q1:.2f}, Q3: {Q3:.2f}, IQR: {IQR:.2f}")
        print(f"  Lower bound: {lower_bound:.2f}, Upper bound: {upper_bound:.2f}")
        print(f"  Outliers: {outliers}")
        print(f"  Cleaned data: {cleaned}")
        
        return outliers, cleaned
    
    @staticmethod
    def z_score_method():
        """Z-score method"""
        data = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 100])
        
        mean = np.mean(data)
        std = np.std(data)
        z_scores = np.abs((data - mean) / std)
        
        # Threshold: 3 standard deviations
        outliers = data[z_scores > 3]
        cleaned = data[z_scores <= 3]
        
        print("Z-Score Method for Outlier Detection:")
        print(f"  Mean: {mean:.2f}, Std: {std:.2f}")
        print(f"  Z-scores: {z_scores}")
        print(f"  Outliers (|z| > 3): {outliers}")
        print(f"  Cleaned data: {cleaned}")
        
        return outliers, cleaned

# ============================================
# 6. DATA SPLITTING
# ============================================

class DataSplittingGuide:
    """Data splitting strategies"""
    
    @staticmethod
    def train_test_split_example():
        """Train-Test Split"""
        X = np.array([[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]])
        y = np.array([1, 2, 3, 4, 5])
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        print("Train-Test Split:")
        print(f"  Original size: {len(X)}")
        print(f"  Train size: {len(X_train)}")
        print(f"  Test size: {len(X_test)}")
        
        return X_train, X_test, y_train, y_test
    
    @staticmethod
    def stratified_split():
        """Stratified Split (for classification)"""
        from sklearn.datasets import make_classification
        
        X, y = make_classification(n_samples=100, n_features=4, n_classes=2, random_state=42)
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )
        
        print("Stratified Train-Test Split:")
        print(f"  Train class distribution: {np.bincount(y_train)}")
        print(f"  Test class distribution:  {np.bincount(y_test)}")
        
        return X_train, X_test, y_train, y_test

# ============================================
# 7. COLUMN TRANSFORMER
# ============================================

class ColumnTransformerGuide:
    """Column Transformer for different preprocessing per column"""
    
    @staticmethod
    def column_transformer_example():
        """Apply different transformers to different columns"""
        from sklearn.datasets import make_classification
        
        # Create mixed data
        X_num, y = make_classification(n_samples=100, n_features=3, random_state=42)
        X_cat = np.random.choice(['A', 'B', 'C'], size=(100, 2))
        X = np.hstack([X_num, X_cat])
        
        # Define transformers
        numeric_features = [0, 1, 2]
        categorical_features = [3, 4]
        
        preprocessor = ColumnTransformer(
            transformers=[
                ('num', StandardScaler(), numeric_features),
                ('cat', OneHotEncoder(), categorical_features)
            ]
        )
        
        X_transformed = preprocessor.fit_transform(X)
        
        print("Column Transformer:")
        print(f"  Original shape: {X.shape}")
        print(f"  Transformed shape: {X_transformed.shape}")
        print(f"  Transformers: {preprocessor.named_transformers_.keys()}")
        
        return preprocessor, X_transformed

# ============================================
# SUMMARY
# ============================================

"""
PREPROCESSING SUMMARY:

Missing Values:
- SimpleImputer: Mean, median, mode, constant
- KNNImputer: K-nearest neighbors
- dropna(): Remove missing
- fillna(): Fill missing

Scaling:
- StandardScaler: Z-score (mean=0, std=1)
- MinMaxScaler: 0-1 range
- RobustScaler: Median and IQR (robust to outliers)
- Normalizer: Row-wise normalization

Encoding:
- LabelEncoder: Ordinal encoding
- OneHotEncoder: Binary encoding
- OrdinalEncoder: Ordinal with categories

Transformation:
- PolynomialFeatures: Polynomial features
- PowerTransformer: Box-Cox, Yeo-Johnson
- QuantileTransformer: Uniform/normal distribution

Outliers:
- IQR method: Q1 - 1.5*IQR, Q3 + 1.5*IQR
- Z-score: |z| > 3

Splitting:
- train_test_split: Basic split
- stratify: Preserve class distribution
"""

if __name__ == "__main__":
    print("=" * 50)
    print("DATA PREPROCESSING COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. Feature Scaling:")
    FeatureScalingGuide.standard_scaler()
    
    print("\n2. Categorical Encoding:")
    CategoricalEncodingGuide.one_hot_encoding()
    
    print("\n3. Missing Values:")
    MissingValuesGuide.simple_imputation()
