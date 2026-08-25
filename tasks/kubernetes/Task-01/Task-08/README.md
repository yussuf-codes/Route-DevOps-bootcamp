# Task 08 — Deployment Creation with RollingUpdate Strategy

**Objective:** Deploy applications using Deployments.

## Requirements

1. Create a Deployment named `web-deployment`.
2. Use image `nginx:1.21`.
3. Replicas: `4`.
4. Configure `RollingUpdate` with `maxSurge: 1` and `maxUnavailable: 1`.
5. Verify Deployment and Pods status.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`web-deployment-v1.yaml`](web-deployment-v1.yaml) | `web-deployment` — 4 replicas, `nginx:1.21`, RollingUpdate |

## Manifests

`web-deployment-v1.yaml`

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-deployment
  namespace: assignment
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 1
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: nginx:1.21
          resources:
            requests:
              memory: "128Mi"
              cpu: "500m"
            limits:
              memory: "256Mi"
              cpu: "1000m"
          ports:
            - containerPort: 80
```

## Steps

### 1. Create the namespace and the Deployment

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f web-deployment-v1.yaml
```

### 2. Verify the Deployment

```bash
kubectl get deployments -n assignment
```

```text
NAME             READY   UP-TO-DATE   AVAILABLE   AGE
web-deployment   2/4     4            2           3s
```

Three seconds after creation only 2 of the 4 Pods are ready; all 4 are `UP-TO-DATE` (they already run
the newest Pod template) and the Deployment reaches `4/4` once the remaining containers start.

### 3. Verify the Pods

```bash
kubectl get pods -n assignment
kubectl get replicasets -n assignment
```

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- A Deployment does not create Pods directly: it creates a ReplicaSet per Pod-template revision, and
  that ReplicaSet creates the Pods (`web-deployment-<template-hash>-<random>`).
- `maxSurge: 1` allows one Pod above the desired 4 during a rollout, `maxUnavailable: 1` allows one
  Pod below it — so a rollout replaces roughly one Pod at a time and the app stays available.
- `RollingUpdate` is the default strategy; the alternative is `Recreate`, which kills all old Pods
  first and causes downtime.
- Both values also accept percentages, e.g. `maxSurge: 25%`.
