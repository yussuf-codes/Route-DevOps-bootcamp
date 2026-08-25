# Task 04 — Pod Inspection and Metadata Analysis

**Objective:** Inspect Pod details using kubectl.

> **Prerequisite:** the `nginx-pod` from [Task 02](../Task-02/README.md) must be running in the
> `assignment` namespace. This task only runs read-only commands, so it has no manifests of its own.

## Requirements

1. Describe the `nginx-pod`.
2. Identify the node name, Pod IP, labels and annotations.
3. Use `kubectl explain pod.spec.containers` to explore container fields.

## Steps

### 1. Describe the Pod

```bash
kubectl describe pod nginx-pod -n assignment
```

Output (trimmed to the requested fields):

```text
Name:             nginx-pod
IP:               10.244.0.44
Labels:           app=web
                  environment=development
Annotations:      <none>
```

### 2. Metadata identified

| Field | Value |
| :--- | :--- |
| Pod name | `nginx-pod` |
| Pod IP | `10.244.0.44` |
| Labels | `app=web`, `environment=development` |
| Annotations | `<none>` |
| Node name | `kubectl get pod nginx-pod -n assignment -o wide` |

### 3. Explore the container schema

```bash
kubectl explain pod.spec.containers
```

`kubectl explain` prints the API schema straight from the cluster — field names, types and
descriptions — which is faster than searching the docs. Add `--recursive` to dump the whole subtree.

## Notes

- The Pod IP is cluster-internal and changes every time the Pod is recreated, which is exactly why
  Services exist.
- `kubectl describe` also shows the assigned node, the QoS class, the container state and the recent
  scheduling / image-pull events.
- Machine-readable alternatives: `kubectl get pod nginx-pod -n assignment -o yaml` or
  `-o jsonpath='{.spec.nodeName}{"\n"}'`.
