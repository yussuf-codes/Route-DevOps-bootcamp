# Task 06 — ReplicaSet Creation and Self-Healing

**Objective:** Understand ReplicaSet behavior.

## Requirements

1. Create a ReplicaSet named `nginx-rs`.
2. Desired replicas: `3`.
3. Use labels so the ReplicaSet manages its Pods correctly.
4. Verify that 3 Pods are running.
5. Delete one Pod manually and observe the ReplicaSet behavior.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`nginx-rs.yaml`](nginx-rs.yaml) | The `nginx-rs` ReplicaSet with 3 replicas |

## Manifests

`nginx-rs.yaml`

```yaml
apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: nginx-rs
  namespace: assignment
  labels:
    app: web-backend-rs
spec:
  replicas: 3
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

### 1. Create the namespace and the ReplicaSet

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f nginx-rs.yaml
```

### 2. Verify that 3 Pods are running

```bash
kubectl get replicasets -n assignment
```

```text
NAME       DESIRED   CURRENT   READY   AGE
nginx-rs   3         3         3       9s
```

### 3. Delete one Pod and observe the self-healing

```bash
kubectl delete pods nginx-rs-2vsp7 -n assignment
kubectl get pods -n assignment
```

```text
NAME             READY   STATUS    RESTARTS   AGE
nginx-rs-6tbsw   1/1     Running   0          118s
nginx-rs-c24bc   1/1     Running   0          7s
nginx-rs-qq99n   1/1     Running   0          118s
```

The deleted Pod is replaced immediately — `nginx-rs-c24bc` is only 7s old while the other two are
118s old. The ReplicaSet controller continuously reconciles the observed number of matching Pods
with `spec.replicas`.

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- `spec.selector.matchLabels` must match `spec.template.metadata.labels` (`app: web-backend` here) or
  the API server rejects the object.
- The label on the ReplicaSet itself (`app: web-backend-rs`) is only metadata for humans and other
  selectors; it plays no role in adopting Pods.
- Pod names are generated as `nginx-rs-<random-suffix>`, so they change on every recreation — never
  hardcode them.
- In real workloads use a Deployment instead: it manages ReplicaSets for you and adds rollouts and
  rollbacks (see [Task 08](../Task-08/README.md)).
