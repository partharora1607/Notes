/**
 * ============================================
 * KUBERNETES (K8S)
 * ============================================
 * 
 * 1. What is Kubernetes
 * 2. K8s Architecture
 * 3. Pods
 * 4. Nodes
 * 5. Deployments
 * 6. Services
 * 7. ConfigMaps
 * 8. Secrets
 * 9. Ingress
 * 10. Helm
 * 11. Auto-scaling
 * 12. Rolling Updates
 */

// ============================================
// 1. WHAT IS KUBERNETES
// ============================================

/**
 * KUBERNETES:
 * 
 * Container orchestration platform.
 * 
 * Definition:
 * - Open-source platform
 * - Automate container deployment
 * - Scale and manage containers
 * - Self-healing
 * - Load balancing
 * 
 * Benefits:
 * - Automatic scaling
 * - Self-healing
 * - Rolling updates
 * - Service discovery
 * - Resource management
 */

// ============================================
// 2. K8S ARCHITECTURE
// ============================================

/**
 * KUBERNETES ARCHITECTURE:
 * 
 * Master Node (Control Plane):
 * - API Server
 * - etcd (database)
 * - Scheduler
 * - Controller Manager
 * 
 * Worker Nodes:
 * - Kubelet
 * - Kube-proxy
 * - Container runtime
 * 
 * Components:
 * - Pods (smallest unit)
 * - Services (networking)
 * - Deployments (replica management)
 * - ConfigMaps (configuration)
 * - Secrets (sensitive data)
 */

// ============================================
// 3. PODS
// ============================================

/**
 * PODS:
 * 
 * Smallest deployable unit in K8s.
 * Contains one or more containers.
 * Share network and storage.
 */

// Pod Definition
const podYaml = `
apiVersion: v1
kind: Pod
metadata:
  name: myapp-pod
  labels:
    app: myapp
spec:
  containers:
  - name: myapp
    image: myapp:1.0
    ports:
    - containerPort: 3000
    env:
    - name: NODE_ENV
      value: "production"
`;

// ============================================
// 4. NODES
// ============================================

/**
 * NODES:
 * 
 * Worker machines in K8s cluster.
 * Can be physical or virtual.
 * 
 * Node Components:
 * - Kubelet (agent)
 * - Kube-proxy (networking)
 * - Container runtime
 */

// ============================================
// 5. DEPLOYMENTS
// ============================================

/**
 * DEPLOYMENTS:
 * 
 * Manage replica sets of pods.
 * Declarative updates.
 * Rolling updates.
 * Rollback capability.
 */

// Deployment Definition
const deploymentYaml = `
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: myapp:1.0
        ports:
        - containerPort: 3000
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
`;

// ============================================
// 6. SERVICES
// ============================================

/**
 * SERVICES:
 * 
 * Expose pods to network.
 * Load balancing.
 * Service discovery.
 * 
 * Types:
 * - ClusterIP (internal)
 * - NodePort (external via node)
 * - LoadBalancer (cloud LB)
 * - ExternalName (external service)
 */

// Service Definition
const serviceYaml = `
apiVersion: v1
kind: Service
metadata:
  name: myapp-service
spec:
  selector:
    app: myapp
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer
`;

// ============================================
// 7. CONFIGMAPS
// ============================================

/**
 * CONFIGMAPS:
 * 
 * Store configuration data.
 * Non-sensitive data.
 * Mount as files or env vars.
 */

// ConfigMap Definition
const configMapYaml = `
apiVersion: v1
kind: ConfigMap
metadata:
  name: myapp-config
data:
  database_url: "postgresql://localhost:5432/mydb"
  api_key: "public-key"
  log_level: "info"
`;

// Use ConfigMap in Pod
const podWithConfigMap = `
apiVersion: v1
kind: Pod
metadata:
  name: myapp-pod
spec:
  containers:
  - name: myapp
    image: myapp:1.0
    envFrom:
    - configMapRef:
        name: myapp-config
`;

// ============================================
// 8. SECRETS
// ============================================

/**
 * SECRETS:
 * 
 * Store sensitive data.
 * Encrypted at rest.
 * Base64 encoded.
 */

// Secret Definition
const secretYaml = `
apiVersion: v1
kind: Secret
metadata:
  name: myapp-secret
type: Opaque
data:
  username: YWRtaW4=  # base64 encoded
  password: cGFzc3dvcmQ=  # base64 encoded
`;

// Use Secret in Pod
const podWithSecret = `
apiVersion: v1
kind: Pod
metadata:
  name: myapp-pod
spec:
  containers:
  - name: myapp
    image: myapp:1.0
    env:
    - name: DB_USERNAME
      valueFrom:
        secretKeyRef:
          name: myapp-secret
          key: username
`;

// ============================================
// 9. INGRESS
// ============================================

/**
 * INGRESS:
 * 
 * Expose HTTP/HTTPS routes.
 * Load balancing.
 * SSL termination.
 * Name-based routing.
 */

// Ingress Definition
const ingressYaml = `
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: myapp-ingress
spec:
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: myapp-service
            port:
              number: 80
`;

// ============================================
// 10. HELM
// ============================================

/**
 * HELM:
 * 
 * Package manager for K8s.
 * Charts (packages).
 * Templates.
 * Values (configuration).
 */

// Helm Chart Structure
const helmChartStructure = `
myapp/
  Chart.yaml
  values.yaml
  templates/
    deployment.yaml
    service.yaml
    configmap.yaml
`;

// Install Helm Chart
const helmInstall = `
helm install myapp ./myapp
helm upgrade myapp ./myapp
helm uninstall myapp
`;

// ============================================
// 11. AUTO-SCALING
// ============================================

/**
 * AUTO-SCALING:
 * 
 * Horizontal Pod Autoscaler (HPA):
 * - Scale based on CPU/memory
 * - Custom metrics
 * 
 * Vertical Pod Autoscaler (VPA):
 * - Adjust resource requests
 * 
 * Cluster Autoscaler:
 * - Add/remove nodes
 */

// HPA Definition
const hpaYaml = `
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: myapp-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp-deployment
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
`;

// ============================================
// 12. ROLLING UPDATES
// ============================================

/**
 * ROLLING UPDATES:
 * 
 * Update pods gradually.
 * Zero downtime.
 * Automatic rollback on failure.
 */

// Rolling Update Strategy
const rollingUpdateYaml = `
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-deployment
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    spec:
      containers:
      - name: myapp
        image: myapp:2.0  # Updated version
`;

// ============================================
// SUMMARY
// ============================================

/**
 * KUBERNETES SUMMARY:
 * 
 * 1. K8s: Container orchestration platform
 * 2. Pods: Smallest deployable unit
 * 3. Deployments: Manage replica sets
 * 4. Services: Expose pods to network
 * 5. ConfigMaps/Secrets: Configuration management
 * 6. Ingress: HTTP/HTTPS routing
 * 7. Helm: Package manager
 * 8. Auto-scaling: HPA, VPA, Cluster Autoscaler
 * 9. Rolling Updates: Zero-downtime deployments
 */