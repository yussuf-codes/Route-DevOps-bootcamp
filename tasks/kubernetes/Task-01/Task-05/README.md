# Task 05 — Label Selection and Filtering

**Objective:** Work with labels and selectors.

## Requirements

1. Create two Pods with different labels: Pod A `app=frontend`, Pod B `app=backend`.
2. Use `kubectl get pods` to list only the frontend Pods, then only the backend Pods.
3. Add the additional label `tier=web` to one Pod using kubectl.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`pods.yaml`](pods.yaml) | `backend-pod` and `frontend-pod` in a single multi-document file |

## Manifests

`pods.yaml`

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: backend-pod
  namespace: assignment
  labels:
    app: backend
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
---
apiVersion: v1
kind: Pod
metadata:
  name: frontend-pod
  namespace: assignment
  labels:
    app: frontend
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

### 1. Create the namespace and both Pods

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f pods.yaml
```

### 2. Filter Pods by label

```bash
kubectl get pods -n assignment
kubectl get pods -l app=frontend -n assignment
kubectl get pods -l app=backend -n assignment
```

### 3. Add the `tier=web` label to one Pod and verify

```bash
kubectl label pod frontend-pod tier=web -n assignment
kubectl get pod frontend-pod --show-labels -n assignment
```

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- Multiple objects can live in one file separated by `---`; `kubectl apply -f pods.yaml` creates both.
- `-l` / `--selector` supports equality (`app=frontend`), inequality (`app!=frontend`) and set-based
  selectors (`app in (frontend,backend)`).
- `kubectl label` fails if the label already exists — use `--overwrite` to change it, and
  `kubectl label pod frontend-pod tier- -n assignment` (trailing dash) to remove it.
- Labels are what controllers and Services use to find Pods; annotations are for non-identifying
  metadata and cannot be used as selectors.
