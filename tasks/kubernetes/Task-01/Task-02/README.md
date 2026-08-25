# Task 02 — Pod Creation Using YAML

**Objective:** Create and manage a Pod using a YAML manifest.

## Requirements

1. Write a YAML file for a Pod named `nginx-pod`.
2. Use image `nginx:1.21`.
3. Add the labels `app: web` and `environment: development`.
4. Expose port `80`.
5. Apply the YAML and verify the Pod is running.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`nginx-pod.yaml`](nginx-pod.yaml) | The `nginx-pod` Pod |

## Manifests

`assignment-namespace.yaml`

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: assignment
```

`nginx-pod.yaml`

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  namespace: assignment
  labels:
    app: web
    environment: development
spec:
  containers:
    - name: nginx-container
      image: nginx:1.21
      ports:
        - containerPort: 80
      resources:
        requests:
          cpu: "128m"
          memory: "128Mi"
        limits:
          cpu: "256m"
          memory: "256Mi"
```

## Steps

### 1. Create the namespace and the Pod

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f nginx-pod.yaml
```

### 2. Verify the Pod is running

```bash
kubectl get pods -n assignment
```

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- `containerPort: 80` is documentation only — it records the port the container listens on and does
  not publish anything outside the cluster; that requires a Service.
- The namespace is pinned inside the manifest, so `-n assignment` is only needed on read commands.
- The requests/limits give this Pod a `Burstable` QoS class, visible in `kubectl describe`.
- This Pod is the input for [Task 04](../Task-04/README.md), so keep it running before cleaning up.
