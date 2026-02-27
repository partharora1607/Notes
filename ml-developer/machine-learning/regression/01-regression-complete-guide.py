"""
============================================
REGRESSION - COMPLETE DEEP DIVE
============================================

This file covers:
- What is Regression
- Linear Regression
- Polynomial Regression
- Ridge Regression
- Lasso Regression
- Elastic Net
- Decision Tree Regression
- Random Forest Regression
- Support Vector Regression
- Evaluation Metrics
- Implementation with Scikit-learn
"""

import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.svm import SVR
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. WHAT IS REGRESSION?
# ============================================

"""
REGRESSION: Predict continuous numerical values

Types:
- Linear Regression: Straight line relationship
- Polynomial Regression: Curved relationship
- Ridge/Lasso: Regularized regression
- Tree-based: Decision trees, Random forests
- Support Vector: SVR

Use Cases:
- House price prediction
- Stock price prediction
- Temperature forecasting
- Sales forecasting
- Risk assessment
"""

# ============================================
# 2. LINEAR REGRESSION
# ============================================

class LinearRegressionGuide:
    """
    LINEAR REGRESSION: y = mx + b (simple) or y = b0 + b1*x1 + b2*x2 + ... (multiple)
    
    Assumptions:
    1. Linear relationship
    2. Independence of observations
    3. Homoscedasticity (constant variance)
    4. Normality of residuals
    """
    
    @staticmethod
    def simple_linear_regression():
        """Simple Linear Regression: One feature"""
        # Generate sample data
        np.random.seed(42)
        X = np.random.rand(100, 1) * 10
        y = 2.5 * X.flatten() + 1.5 + np.random.randn(100) * 2
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Create and train model
        model = LinearRegression()
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        
        # Coefficients
        print(f"Slope (m): {model.coef_[0]:.2f}")
        print(f"Intercept (b): {model.intercept_:.2f}")
        
        # Metrics
        mse = mean_squared_error(y_test, y_pred)
        rmse = np.sqrt(mse)
        mae = mean_absolute_error(y_test, y_pred)
        r2 = r2_score(y_test, y_pred)
        
        print(f"MSE: {mse:.2f}")
        print(f"RMSE: {rmse:.2f}")
        print(f"MAE: {mae:.2f}")
        print(f"R² Score: {r2:.2f}")
        
        return model, X_test, y_test, y_pred
    
    @staticmethod
    def multiple_linear_regression():
        """Multiple Linear Regression: Multiple features"""
        # Generate sample data
        np.random.seed(42)
        n_samples = 100
        X = np.random.rand(n_samples, 3) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] - 0.8 * X[:, 2] + 
             3.0 + np.random.randn(n_samples) * 2)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Scale features
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Create and train model
        model = LinearRegression()
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        # Coefficients
        print("Coefficients:")
        for i, coef in enumerate(model.coef_):
            print(f"  Feature {i+1}: {coef:.2f}")
        print(f"Intercept: {model.intercept_:.2f}")
        
        # Metrics
        r2 = r2_score(y_test, y_pred)
        print(f"R² Score: {r2:.2f}")
        
        return model, X_test_scaled, y_test, y_pred

# ============================================
# 3. POLYNOMIAL REGRESSION
# ============================================

class PolynomialRegressionGuide:
    """
    POLYNOMIAL REGRESSION: y = b0 + b1*x + b2*x² + b3*x³ + ...
    
    Use when: Relationship is non-linear but can be modeled with polynomial
    """
    
    @staticmethod
    def polynomial_regression(degree=2):
        """Polynomial Regression"""
        # Generate non-linear data
        np.random.seed(42)
        X = np.linspace(-3, 3, 100).reshape(-1, 1)
        y = 0.5 * X.flatten()**2 + X.flatten() + 2 + np.random.randn(100) * 0.5
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Create polynomial features
        poly_features = PolynomialFeatures(degree=degree)
        X_train_poly = poly_features.fit_transform(X_train)
        X_test_poly = poly_features.transform(X_test)
        
        # Train model
        model = LinearRegression()
        model.fit(X_train_poly, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_poly)
        
        # Metrics
        r2 = r2_score(y_test, y_pred)
        print(f"Polynomial Degree: {degree}")
        print(f"R² Score: {r2:.2f}")
        
        return model, poly_features, X_test, y_test, y_pred

# ============================================
# 4. RIDGE REGRESSION (L2 REGULARIZATION)
# ============================================

class RidgeRegressionGuide:
    """
    RIDGE REGRESSION: Adds L2 penalty (sum of squared coefficients)
    
    Cost Function: MSE + α * Σ(coefficients²)
    
    Benefits:
    - Prevents overfitting
    - Handles multicollinearity
    - Shrinks coefficients toward zero
    """
    
    @staticmethod
    def ridge_regression(alpha=1.0):
        """Ridge Regression with L2 regularization"""
        # Generate data
        np.random.seed(42)
        X = np.random.rand(100, 5) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] - 0.8 * X[:, 2] + 
             3.0 + np.random.randn(100) * 2)
        
        # Split and scale
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train Ridge model
        model = Ridge(alpha=alpha)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        # Compare with Linear Regression
        linear_model = LinearRegression()
        linear_model.fit(X_train_scaled, y_train)
        linear_pred = linear_model.predict(X_test_scaled)
        
        print(f"Ridge (α={alpha}) R²: {r2_score(y_test, y_pred):.2f}")
        print(f"Linear R²: {r2_score(y_test, linear_pred):.2f}")
        print(f"Ridge Coefficients: {model.coef_}")
        print(f"Linear Coefficients: {linear_model.coef_}")
        
        return model, X_test_scaled, y_test, y_pred
    
    @staticmethod
    def ridge_alpha_tuning():
        """Find optimal alpha for Ridge"""
        # Generate data
        np.random.seed(42)
        X = np.random.rand(100, 5) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] + np.random.randn(100) * 2)
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Test different alpha values
        alphas = [0.01, 0.1, 1.0, 10.0, 100.0]
        scores = []
        
        for alpha in alphas:
            model = Ridge(alpha=alpha)
            model.fit(X_train_scaled, y_train)
            score = model.score(X_test_scaled, y_test)
            scores.append(score)
            print(f"Alpha: {alpha:6.2f}, R²: {score:.4f}")
        
        # Find best alpha
        best_alpha = alphas[np.argmax(scores)]
        print(f"\nBest Alpha: {best_alpha}")
        
        return best_alpha, alphas, scores

# ============================================
# 5. LASSO REGRESSION (L1 REGULARIZATION)
# ============================================

class LassoRegressionGuide:
    """
    LASSO REGRESSION: Adds L1 penalty (sum of absolute coefficients)
    
    Cost Function: MSE + α * Σ|coefficients|
    
    Benefits:
    - Feature selection (sets some coefficients to zero)
    - Prevents overfitting
    - Good for high-dimensional data
    """
    
    @staticmethod
    def lasso_regression(alpha=1.0):
        """Lasso Regression with L1 regularization"""
        # Generate data with some irrelevant features
        np.random.seed(42)
        X = np.random.rand(100, 10) * 10
        # Only first 3 features are relevant
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] - 0.8 * X[:, 2] + 
             3.0 + np.random.randn(100) * 2)
        
        # Split and scale
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train Lasso model
        model = Lasso(alpha=alpha)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        # Check which features were selected (non-zero coefficients)
        selected_features = np.where(model.coef_ != 0)[0]
        print(f"Selected Features: {selected_features}")
        print(f"Number of Features Selected: {len(selected_features)}/10")
        print(f"R² Score: {r2_score(y_test, y_pred):.2f}")
        print(f"Coefficients: {model.coef_}")
        
        return model, X_test_scaled, y_test, y_pred

# ============================================
# 6. ELASTIC NET REGRESSION
# ============================================

class ElasticNetGuide:
    """
    ELASTIC NET: Combines L1 and L2 regularization
    
    Cost Function: MSE + α * (l1_ratio * L1 + (1 - l1_ratio) * L2)
    
    Benefits:
    - Combines benefits of Ridge and Lasso
    - Good when features > samples
    - Handles correlated features better than Lasso
    """
    
    @staticmethod
    def elastic_net_regression(alpha=1.0, l1_ratio=0.5):
        """Elastic Net Regression"""
        # Generate data
        np.random.seed(42)
        X = np.random.rand(100, 10) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] - 0.8 * X[:, 2] + 
             3.0 + np.random.randn(100) * 2)
        
        # Split and scale
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train Elastic Net model
        model = ElasticNet(alpha=alpha, l1_ratio=l1_ratio)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        print(f"Elastic Net (α={alpha}, l1_ratio={l1_ratio})")
        print(f"R² Score: {r2_score(y_test, y_pred):.2f}")
        print(f"Non-zero Coefficients: {np.sum(model.coef_ != 0)}/10")
        
        return model, X_test_scaled, y_test, y_pred

# ============================================
# 7. DECISION TREE REGRESSION
# ============================================

class DecisionTreeRegressionGuide:
    """
    DECISION TREE REGRESSION: Non-linear, tree-based model
    
    How it works:
    - Splits data based on feature values
    - Predicts average of target in leaf nodes
    
    Parameters:
    - max_depth: Maximum tree depth
    - min_samples_split: Minimum samples to split
    - min_samples_leaf: Minimum samples in leaf
    """
    
    @staticmethod
    def decision_tree_regression(max_depth=5):
        """Decision Tree Regression"""
        # Generate non-linear data
        np.random.seed(42)
        X = np.random.rand(100, 2) * 10
        y = (X[:, 0]**2 + X[:, 1]**2 + np.random.randn(100) * 2)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = DecisionTreeRegressor(max_depth=max_depth, random_state=42)
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        
        # Feature importance
        print(f"Decision Tree (max_depth={max_depth})")
        print(f"R² Score: {r2_score(y_test, y_pred):.2f}")
        print(f"Feature Importances: {model.feature_importances_}")
        
        return model, X_test, y_test, y_pred

# ============================================
# 8. RANDOM FOREST REGRESSION
# ============================================

class RandomForestRegressionGuide:
    """
    RANDOM FOREST REGRESSION: Ensemble of decision trees
    
    How it works:
    - Builds multiple trees on random subsets
    - Averages predictions from all trees
    
    Benefits:
    - Reduces overfitting
    - Handles non-linear relationships
    - Feature importance
    """
    
    @staticmethod
    def random_forest_regression(n_estimators=100, max_depth=5):
        """Random Forest Regression"""
        # Generate data
        np.random.seed(42)
        X = np.random.rand(200, 5) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1]**2 - 0.8 * X[:, 2] + 
             3.0 + np.random.randn(200) * 2)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Train model
        model = RandomForestRegressor(
            n_estimators=n_estimators,
            max_depth=max_depth,
            random_state=42
        )
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        
        # Feature importance
        print(f"Random Forest (n_estimators={n_estimators}, max_depth={max_depth})")
        print(f"R² Score: {r2_score(y_test, y_pred):.2f}")
        print("Feature Importances:")
        for i, importance in enumerate(model.feature_importances_):
            print(f"  Feature {i+1}: {importance:.4f}")
        
        return model, X_test, y_test, y_pred

# ============================================
# 9. SUPPORT VECTOR REGRESSION (SVR)
# ============================================

class SupportVectorRegressionGuide:
    """
    SUPPORT VECTOR REGRESSION: Uses support vectors
    
    Parameters:
    - kernel: 'linear', 'poly', 'rbf', 'sigmoid'
    - C: Regularization parameter
    - epsilon: Margin of tolerance
    """
    
    @staticmethod
    def svr_regression(kernel='rbf', C=1.0, epsilon=0.1):
        """Support Vector Regression"""
        # Generate data
        np.random.seed(42)
        X = np.random.rand(100, 1) * 10
        y = np.sin(X.flatten()) * 5 + np.random.randn(100) * 0.5
        
        # Split and scale
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Train model
        model = SVR(kernel=kernel, C=C, epsilon=epsilon)
        model.fit(X_train_scaled, y_train)
        
        # Predictions
        y_pred = model.predict(X_test_scaled)
        
        print(f"SVR (kernel={kernel}, C={C}, epsilon={epsilon})")
        print(f"R² Score: {r2_score(y_test, y_pred):.2f}")
        print(f"Number of Support Vectors: {len(model.support_)}")
        
        return model, X_test_scaled, y_test, y_pred

# ============================================
# 10. REGRESSION EVALUATION METRICS
# ============================================

class RegressionMetrics:
    """All regression evaluation metrics"""
    
    @staticmethod
    def calculate_all_metrics(y_true, y_pred):
        """Calculate all regression metrics"""
        # Mean Squared Error (MSE)
        mse = mean_squared_error(y_true, y_pred)
        
        # Root Mean Squared Error (RMSE)
        rmse = np.sqrt(mse)
        
        # Mean Absolute Error (MAE)
        mae = mean_absolute_error(y_true, y_pred)
        
        # R² Score (Coefficient of Determination)
        r2 = r2_score(y_true, y_pred)
        
        # Mean Absolute Percentage Error (MAPE)
        mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100
        
        # Explained Variance Score
        from sklearn.metrics import explained_variance_score
        evs = explained_variance_score(y_true, y_pred)
        
        print("Regression Metrics:")
        print(f"  MSE:  {mse:.4f}")
        print(f"  RMSE: {rmse:.4f}")
        print(f"  MAE:  {mae:.4f}")
        print(f"  R²:   {r2:.4f}")
        print(f"  MAPE: {mape:.2f}%")
        print(f"  EVS:  {evs:.4f}")
        
        return {
            'mse': mse,
            'rmse': rmse,
            'mae': mae,
            'r2': r2,
            'mape': mape,
            'evs': evs
        }
    
    @staticmethod
    def residual_analysis(y_true, y_pred):
        """Analyze residuals"""
        residuals = y_true - y_pred
        
        print("Residual Analysis:")
        print(f"  Mean: {np.mean(residuals):.4f}")
        print(f"  Std:  {np.std(residuals):.4f}")
        print(f"  Min:  {np.min(residuals):.4f}")
        print(f"  Max:  {np.max(residuals):.4f}")
        
        # Check for normality (simplified)
        from scipy import stats
        _, p_value = stats.normaltest(residuals)
        print(f"  Normality p-value: {p_value:.4f}")
        
        return residuals

# ============================================
# 11. COMPLETE REGRESSION EXAMPLE
# ============================================

class CompleteRegressionExample:
    """Complete regression workflow"""
    
    @staticmethod
    def complete_workflow():
        """End-to-end regression example"""
        # 1. Generate/load data
        np.random.seed(42)
        X = np.random.rand(200, 4) * 10
        y = (2.5 * X[:, 0] + 1.5 * X[:, 1] - 0.8 * X[:, 2] + 
             1.2 * X[:, 3] + 3.0 + np.random.randn(200) * 2)
        
        # 2. Split data
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # 3. Scale features
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # 4. Train multiple models
        models = {
            'Linear Regression': LinearRegression(),
            'Ridge (α=1.0)': Ridge(alpha=1.0),
            'Lasso (α=1.0)': Lasso(alpha=1.0),
            'Elastic Net': ElasticNet(alpha=1.0, l1_ratio=0.5),
            'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42)
        }
        
        results = {}
        for name, model in models.items():
            model.fit(X_train_scaled, y_train)
            y_pred = model.predict(X_test_scaled)
            r2 = r2_score(y_test, y_pred)
            rmse = np.sqrt(mean_squared_error(y_test, y_pred))
            results[name] = {'r2': r2, 'rmse': rmse}
            print(f"{name:20s} - R²: {r2:.4f}, RMSE: {rmse:.4f}")
        
        # 5. Select best model
        best_model_name = max(results, key=lambda x: results[x]['r2'])
        print(f"\nBest Model: {best_model_name}")
        
        return results, best_model_name

# ============================================
# SUMMARY
# ============================================

"""
REGRESSION ALGORITHMS:

1. Linear Regression
   - Simple, interpretable
   - Assumes linear relationship
   - Fast training

2. Polynomial Regression
   - Handles non-linear relationships
   - Can overfit easily

3. Ridge Regression
   - L2 regularization
   - Prevents overfitting
   - All features retained

4. Lasso Regression
   - L1 regularization
   - Feature selection
   - Some coefficients become zero

5. Elastic Net
   - Combines L1 and L2
   - Best of both worlds

6. Decision Tree
   - Non-linear
   - Interpretable
   - Can overfit

7. Random Forest
   - Ensemble method
   - Reduces overfitting
   - Feature importance

8. SVR
   - Handles non-linear
   - Robust to outliers
   - Can be slow

EVALUATION METRICS:
- MSE: Mean Squared Error
- RMSE: Root Mean Squared Error
- MAE: Mean Absolute Error
- R²: Coefficient of Determination
- MAPE: Mean Absolute Percentage Error
"""

if __name__ == "__main__":
    print("=" * 50)
    print("REGRESSION COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. Linear Regression:")
    LinearRegressionGuide.simple_linear_regression()
    
    print("\n2. Ridge Regression:")
    RidgeRegressionGuide.ridge_regression(alpha=1.0)
    
    print("\n3. Lasso Regression:")
    LassoRegressionGuide.lasso_regression(alpha=0.1)
    
    print("\n4. Random Forest:")
    RandomForestRegressionGuide.random_forest_regression()
    
    print("\n5. Complete Workflow:")
    CompleteRegressionExample.complete_workflow()
