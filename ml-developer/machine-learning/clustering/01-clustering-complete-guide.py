"""
============================================
CLUSTERING - COMPLETE DEEP DIVE
============================================

This file covers:
- What is Clustering
- K-Means Clustering
- Hierarchical Clustering
- DBSCAN
- Mean Shift
- Evaluation Metrics
- Choosing number of clusters
"""

import numpy as np
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans, AgglomerativeClustering, DBSCAN, MeanShift
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    silhouette_score, calinski_harabasz_score, davies_bouldin_score,
    adjusted_rand_score, normalized_mutual_info_score
)
from sklearn.datasets import make_blobs, make_moons, make_circles
import warnings
warnings.filterwarnings('ignore')

# ============================================
# 1. WHAT IS CLUSTERING?
# ============================================

"""
CLUSTERING: Unsupervised learning - Group similar data points

Types:
- Partitioning: K-Means, K-Medoids
- Hierarchical: Agglomerative, Divisive
- Density-based: DBSCAN, OPTICS
- Model-based: Gaussian Mixture Models

Use Cases:
- Customer segmentation
- Image segmentation
- Anomaly detection
- Data compression
"""

# ============================================
# 2. K-MEANS CLUSTERING
# ============================================

class KMeansGuide:
    """
    K-MEANS: Partition data into k clusters
    
    Algorithm:
    1. Initialize k centroids randomly
    2. Assign each point to nearest centroid
    3. Update centroids to mean of assigned points
    4. Repeat until convergence
    
    Parameters:
    - n_clusters: Number of clusters (k)
    - init: Initialization method ('k-means++', 'random')
    - max_iter: Maximum iterations
    - n_init: Number of initializations
    """
    
    @staticmethod
    def kmeans_clustering(n_clusters=3):
        """K-Means Clustering"""
        # Generate sample data
        X, y_true = make_blobs(
            n_samples=300, centers=n_clusters, n_features=2,
            random_state=42, cluster_std=0.60
        )
        
        # Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Apply K-Means
        kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
        y_pred = kmeans.fit_predict(X_scaled)
        
        # Cluster centers
        centers = kmeans.cluster_centers_
        
        print(f"K-Means (k={n_clusters}):")
        print(f"Number of iterations: {kmeans.n_iter_}")
        print(f"Inertia: {kmeans.inertia_:.2f}")
        print(f"Cluster centers:\n{centers}")
        
        # Evaluation
        silhouette = silhouette_score(X_scaled, y_pred)
        print(f"Silhouette Score: {silhouette:.4f}")
        
        return kmeans, X_scaled, y_pred, centers
    
    @staticmethod
    def find_optimal_k(max_k=10):
        """Find optimal number of clusters using Elbow Method"""
        # Generate data
        X, _ = make_blobs(n_samples=300, centers=4, n_features=2, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        inertias = []
        silhouette_scores = []
        k_range = range(2, max_k + 1)
        
        for k in k_range:
            kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
            kmeans.fit(X_scaled)
            inertias.append(kmeans.inertia_)
            silhouette_scores.append(silhouette_score(X_scaled, kmeans.labels_))
            print(f"k={k}: Inertia={kmeans.inertia_:.2f}, Silhouette={silhouette_scores[-1]:.4f}")
        
        # Elbow method: find point where inertia decreases slowly
        # Silhouette method: find k with highest silhouette score
        best_k_silhouette = k_range[np.argmax(silhouette_scores)]
        print(f"\nBest k (Silhouette): {best_k_silhouette}")
        
        return k_range, inertias, silhouette_scores, best_k_silhouette
    
    @staticmethod
    def kmeans_initialization():
        """Compare initialization methods"""
        X, _ = make_blobs(n_samples=300, centers=3, n_features=2, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        methods = ['k-means++', 'random']
        for init in methods:
            kmeans = KMeans(n_clusters=3, init=init, random_state=42, n_init=10)
            kmeans.fit(X_scaled)
            print(f"Initialization: {init:12s} - Inertia: {kmeans.inertia_:.2f}")

# ============================================
# 3. HIERARCHICAL CLUSTERING
# ============================================

class HierarchicalClusteringGuide:
    """
    HIERARCHICAL CLUSTERING: Builds tree of clusters
    
    Types:
    - Agglomerative: Bottom-up (start with individual points)
    - Divisive: Top-down (start with all points)
    
    Linkage:
    - 'ward': Minimizes variance
    - 'complete': Maximum distance
    - 'average': Average distance
    - 'single': Minimum distance
    """
    
    @staticmethod
    def agglomerative_clustering(n_clusters=3, linkage='ward'):
        """Agglomerative Hierarchical Clustering"""
        # Generate data
        X, _ = make_blobs(n_samples=300, centers=n_clusters, n_features=2, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Apply clustering
        clustering = AgglomerativeClustering(
            n_clusters=n_clusters,
            linkage=linkage
        )
        y_pred = clustering.fit_predict(X_scaled)
        
        print(f"Agglomerative Clustering (linkage={linkage}):")
        print(f"Number of clusters: {len(np.unique(y_pred))}")
        
        # Evaluation
        silhouette = silhouette_score(X_scaled, y_pred)
        print(f"Silhouette Score: {silhouette:.4f}")
        
        return clustering, X_scaled, y_pred
    
    @staticmethod
    def compare_linkage_methods():
        """Compare different linkage methods"""
        X, _ = make_blobs(n_samples=300, centers=3, n_features=2, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        linkages = ['ward', 'complete', 'average', 'single']
        for linkage in linkages:
            clustering = AgglomerativeClustering(n_clusters=3, linkage=linkage)
            y_pred = clustering.fit_predict(X_scaled)
            silhouette = silhouette_score(X_scaled, y_pred)
            print(f"Linkage: {linkage:10s} - Silhouette: {silhouette:.4f}")

# ============================================
# 4. DBSCAN (DENSITY-BASED)
# ============================================

class DBSCANGuide:
    """
    DBSCAN: Density-Based Spatial Clustering
    
    Parameters:
    - eps: Maximum distance for neighborhood
    - min_samples: Minimum points to form cluster
    
    Advantages:
    - Finds clusters of arbitrary shape
    - Handles noise/outliers
    - No need to specify number of clusters
    
    Disadvantages:
    - Sensitive to eps and min_samples
    - Struggles with varying densities
    """
    
    @staticmethod
    def dbscan_clustering(eps=0.5, min_samples=5):
        """DBSCAN Clustering"""
        # Generate non-spherical data
        X, y_true = make_moons(n_samples=300, noise=0.1, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Apply DBSCAN
        dbscan = DBSCAN(eps=eps, min_samples=min_samples)
        y_pred = dbscan.fit_predict(X_scaled)
        
        # Number of clusters (excluding noise)
        n_clusters = len(set(y_pred)) - (1 if -1 in y_pred else 0)
        n_noise = list(y_pred).count(-1)
        
        print(f"DBSCAN (eps={eps}, min_samples={min_samples}):")
        print(f"Number of clusters: {n_clusters}")
        print(f"Number of noise points: {n_noise}")
        
        # Evaluation (only if not all noise)
        if n_clusters > 1:
            silhouette = silhouette_score(X_scaled, y_pred)
            print(f"Silhouette Score: {silhouette:.4f}")
        
        return dbscan, X_scaled, y_pred
    
    @staticmethod
    def dbscan_parameter_tuning():
        """Find optimal DBSCAN parameters"""
        X, _ = make_moons(n_samples=300, noise=0.1, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        eps_values = [0.1, 0.2, 0.3, 0.4, 0.5]
        min_samples_values = [3, 5, 7, 10]
        
        best_score = -1
        best_params = None
        
        for eps in eps_values:
            for min_samples in min_samples_values:
                dbscan = DBSCAN(eps=eps, min_samples=min_samples)
                y_pred = dbscan.fit_predict(X_scaled)
                
                n_clusters = len(set(y_pred)) - (1 if -1 in y_pred else 0)
                
                if n_clusters > 1:
                    silhouette = silhouette_score(X_scaled, y_pred)
                    print(f"eps={eps:.1f}, min_samples={min_samples:2d}: "
                          f"clusters={n_clusters:2d}, silhouette={silhouette:.4f}")
                    
                    if silhouette > best_score:
                        best_score = silhouette
                        best_params = (eps, min_samples)
        
        if best_params:
            print(f"\nBest parameters: eps={best_params[0]:.1f}, min_samples={best_params[1]}")
        
        return best_params

# ============================================
# 5. MEAN SHIFT
# ============================================

class MeanShiftGuide:
    """
    MEAN SHIFT: Non-parametric clustering
    
    Finds modes (peaks) in data density
    
    Parameters:
    - bandwidth: Kernel bandwidth
    - bin_seeding: Use bin seeding for speed
    """
    
    @staticmethod
    def mean_shift_clustering(bandwidth=None):
        """Mean Shift Clustering"""
        # Generate data
        X, _ = make_blobs(n_samples=300, centers=4, n_features=2, random_state=42)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # Apply Mean Shift
        meanshift = MeanShift(bandwidth=bandwidth, bin_seeding=True)
        y_pred = meanshift.fit_predict(X_scaled)
        
        n_clusters = len(np.unique(y_pred))
        cluster_centers = meanshift.cluster_centers_
        
        print(f"Mean Shift (bandwidth={bandwidth}):")
        print(f"Number of clusters found: {n_clusters}")
        print(f"Number of cluster centers: {len(cluster_centers)}")
        
        # Evaluation
        if n_clusters > 1:
            silhouette = silhouette_score(X_scaled, y_pred)
            print(f"Silhouette Score: {silhouette:.4f}")
        
        return meanshift, X_scaled, y_pred, cluster_centers

# ============================================
# 6. CLUSTERING EVALUATION METRICS
# ============================================

class ClusteringMetrics:
    """Clustering evaluation metrics"""
    
    @staticmethod
    def calculate_all_metrics(X, y_pred, y_true=None):
        """Calculate all clustering metrics"""
        metrics = {}
        
        # Silhouette Score (higher is better, range: -1 to 1)
        silhouette = silhouette_score(X, y_pred)
        metrics['silhouette'] = silhouette
        
        # Calinski-Harabasz Index (higher is better)
        calinski = calinski_harabasz_score(X, y_pred)
        metrics['calinski_harabasz'] = calinski
        
        # Davies-Bouldin Index (lower is better)
        davies_bouldin = davies_bouldin_score(X, y_pred)
        metrics['davies_bouldin'] = davies_bouldin
        
        print("Clustering Metrics:")
        print(f"  Silhouette Score:      {silhouette:.4f} (higher is better)")
        print(f"  Calinski-Harabasz:    {calinski:.4f} (higher is better)")
        print(f"  Davies-Bouldin Index:  {davies_bouldin:.4f} (lower is better)")
        
        # External metrics (if true labels available)
        if y_true is not None:
            ari = adjusted_rand_score(y_true, y_pred)
            nmi = normalized_mutual_info_score(y_true, y_pred)
            metrics['ari'] = ari
            metrics['nmi'] = nmi
            print(f"  Adjusted Rand Index:   {ari:.4f} (higher is better)")
            print(f"  Normalized MI:         {nmi:.4f} (higher is better)")
        
        return metrics
    
    @staticmethod
    def silhouette_analysis(X, y_pred, n_clusters):
        """Detailed silhouette analysis"""
        from sklearn.metrics import silhouette_samples
        
        silhouette_avg = silhouette_score(X, y_pred)
        sample_silhouette_values = silhouette_samples(X, y_pred)
        
        print(f"Average Silhouette Score: {silhouette_avg:.4f}")
        print(f"Number of clusters: {n_clusters}")
        
        # Per-cluster silhouette scores
        for i in range(n_clusters):
            cluster_silhouette = sample_silhouette_values[y_pred == i]
            print(f"  Cluster {i}: Mean={cluster_silhouette.mean():.4f}, "
                  f"Std={cluster_silhouette.std():.4f}")

# ============================================
# 7. COMPARING CLUSTERING ALGORITHMS
# ============================================

class ClusteringComparison:
    """Compare different clustering algorithms"""
    
    @staticmethod
    def compare_on_different_datasets():
        """Compare algorithms on different data shapes"""
        datasets = {
            'Blobs': make_blobs(n_samples=300, centers=4, n_features=2, random_state=42),
            'Moons': make_moons(n_samples=300, noise=0.1, random_state=42),
            'Circles': make_circles(n_samples=300, noise=0.1, factor=0.5, random_state=42)
        }
        
        algorithms = {
            'K-Means': KMeans(n_clusters=4, random_state=42, n_init=10),
            'Agglomerative': AgglomerativeClustering(n_clusters=4),
            'DBSCAN': DBSCAN(eps=0.3, min_samples=5)
        }
        
        results = {}
        
        for dataset_name, (X, y_true) in datasets.items():
            scaler = StandardScaler()
            X_scaled = scaler.fit_transform(X)
            
            print(f"\n{dataset_name} Dataset:")
            results[dataset_name] = {}
            
            for algo_name, algo in algorithms.items():
                try:
                    y_pred = algo.fit_predict(X_scaled)
                    n_clusters = len(set(y_pred)) - (1 if -1 in y_pred else 0)
                    
                    if n_clusters > 1:
                        silhouette = silhouette_score(X_scaled, y_pred)
                        results[dataset_name][algo_name] = {
                            'n_clusters': n_clusters,
                            'silhouette': silhouette
                        }
                        print(f"  {algo_name:15s} - Clusters: {n_clusters:2d}, "
                              f"Silhouette: {silhouette:.4f}")
                    else:
                        print(f"  {algo_name:15s} - Failed to find clusters")
                except Exception as e:
                    print(f"  {algo_name:15s} - Error: {str(e)}")
        
        return results

# ============================================
# 8. COMPLETE CLUSTERING WORKFLOW
# ============================================

class CompleteClusteringWorkflow:
    """Complete clustering workflow"""
    
    @staticmethod
    def complete_workflow():
        """End-to-end clustering example"""
        # 1. Generate/load data
        X, y_true = make_blobs(
            n_samples=300, centers=4, n_features=2,
            random_state=42, cluster_std=0.60
        )
        
        # 2. Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        # 3. Find optimal k (for K-Means)
        print("Finding optimal k:")
        k_range, inertias, silhouette_scores, best_k = KMeansGuide.find_optimal_k(max_k=8)
        
        # 4. Apply K-Means with optimal k
        print(f"\nApplying K-Means with k={best_k}:")
        kmeans, X_scaled, y_pred, centers = KMeansGuide.kmeans_clustering(n_clusters=best_k)
        
        # 5. Evaluate clustering
        print("\nClustering Evaluation:")
        ClusteringMetrics.calculate_all_metrics(X_scaled, y_pred, y_true)
        
        # 6. Compare with other algorithms
        print("\nComparing Algorithms:")
        ClusteringComparison.compare_on_different_datasets()
        
        return kmeans, X_scaled, y_pred, y_true

# ============================================
# SUMMARY
# ============================================

"""
CLUSTERING ALGORITHMS:

1. K-Means
   - Simple, fast
   - Requires k
   - Assumes spherical clusters
   - Sensitive to initialization

2. Hierarchical
   - No need to specify k
   - Creates dendrogram
   - Can be slow for large data
   - Different linkage methods

3. DBSCAN
   - Finds arbitrary shapes
   - Handles noise
   - No need to specify k
   - Sensitive to parameters

4. Mean Shift
   - Non-parametric
   - Finds modes
   - Can be slow
   - Bandwidth selection important

EVALUATION METRICS:
- Silhouette Score: -1 to 1 (higher better)
- Calinski-Harabasz: Higher better
- Davies-Bouldin: Lower better
- ARI: External metric (needs labels)
- NMI: External metric (needs labels)
"""

if __name__ == "__main__":
    print("=" * 50)
    print("CLUSTERING COMPLETE GUIDE")
    print("=" * 50)
    
    # Run examples
    print("\n1. K-Means Clustering:")
    KMeansGuide.kmeans_clustering(n_clusters=3)
    
    print("\n2. Finding Optimal k:")
    KMeansGuide.find_optimal_k(max_k=8)
    
    print("\n3. DBSCAN:")
    DBSCANGuide.dbscan_clustering(eps=0.3, min_samples=5)
    
    print("\n4. Complete Workflow:")
    CompleteClusteringWorkflow.complete_workflow()
