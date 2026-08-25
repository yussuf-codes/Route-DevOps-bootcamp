# Task 07 — Scaling a ReplicaSet

**Objective:** Scale workloads manually.

## Requirements

1. Scale `nginx-rs` to 5 replicas.
2. Scale it back to 2 replicas.
3. Verify the changes after each scaling operation.
4. List Pods with wide output and observe the changes.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`nginx-rs-v0.yaml`](nginx-rs-v0.yaml) | Starting point — `replicas: 3` |
| [`nginx-rs-v1.yaml`](nginx-rs-v1.yaml) | Scaled up — `replicas: 5` |
| [`nginx-rs-v2.yaml`](nginx-rs-v2.yaml) | Scaled down — `replicas: 2` |

The three manifests are identical except for `spec.replicas`, so the scaling stays in version control.

## Manifest

`nginx-rs-v1.yaml` (v0 and v2 differ only in `replicas`)

```yaml
apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: nginx-rs
  namespace: assignment
  labels:
    app: web-backend-rs
spec:
  replicas: 5
  selector:
    matchLabels:
      app: web-backend
  template:
    metadata:
      labels:
        app: web-backend
    spec:
      containers:
        - name: nginx-container
          image: nginx:latest
```

## Steps

### 1. Start from 3 replicas

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f nginx-rs-v0.yaml
```

### 2. Scale up to 5 replicas

```bash
kubectl apply -f nginx-rs-v1.yaml
kubectl get pods -n assignment -w
```

```text
NAME             READY   STATUS    RESTARTS   AGE
nginx-rs-6tbsw   1/1     Running   0          6m38s
nginx-rs-7lw4t   1/1     Running   0          3s
nginx-rs-c24bc   1/1     Running   0          4m47s
nginx-rs-g42dz   1/1     Running   0          3s
nginx-rs-qq99n   1/1     Running   0          6m38s
```

Two new Pods (3s old) are created and the existing three keep running untouched.

### 3. Scale back down to 2 replicas

```bash
kubectl apply -f nginx-rs-v2.yaml
kubectl get pods -n assignment -w
```

```text
NAME             READY   STATUS    RESTARTS   AGE
nginx-rs-c24bc   1/1     Running   0          9m44s
nginx-rs-qq99n   1/1     Running   0          11m
```

Three Pods are terminated and the two oldest survive.

### 4. List Pods with wide output

```bash
kubectl get pods -n assignment -o wide
```

`-o wide` adds the Pod IP and the node each Pod was scheduled on. (`-w` used above is `--watch`,
which streams changes as they happen — a different flag.)

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- Imperative alternative: `kubectl scale replicaset nginx-rs --replicas=5 -n assignment`. The
  declarative form is used here so the desired state stays reviewable in git.
- Scaling never restarts the surviving Pods — only the replica count changes.
- Scaling down removes Pods based on a deletion cost heuristic (unready and newer Pods go first).
