# Task 10 — DaemonSet Deployment

**Objective:** Run a Pod on every node.

## Requirements

1. Create a namespace named `monitoring`.
2. Deploy a DaemonSet using `busybox` or `node-exporter`.
3. Verify that exactly one Pod runs on each node.
4. Update the DaemonSet image.
5. Observe the rolling update behavior.

## Files

| File | Purpose |
| :--- | :--- |
| [`monitoring-namespace.yaml`](monitoring-namespace.yaml) | Creates the `monitoring` namespace |
| [`busybox-daemonset-v1.yaml`](busybox-daemonset-v1.yaml) | `monitoring-agent` DaemonSet — `busybox:1.36` |
| [`busybox-daemonset-v2.yaml`](busybox-daemonset-v2.yaml) | Same DaemonSet with the image bumped to `busybox:1.37` |

## Manifests

`busybox-daemonset-v1.yaml`

```yaml
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: monitoring-agent
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: monitoring-agent
  template:
    metadata:
      labels:
        app: monitoring-agent
    spec:
      containers:
        - name: monitoring-agent
          image: busybox:1.36
          command:
            - sh
            - -c
            - "while true; do echo monitoring-agent; sleep 30; done"
```

`busybox-daemonset-v2.yaml` differs only in the image:

```diff
-          image: busybox:1.36
+          image: busybox:1.37
```

## Steps

### 1. Create the namespace and the DaemonSet

```bash
kubectl apply -f monitoring-namespace.yaml
kubectl apply -f busybox-daemonset-v1.yaml
```

### 2. Verify one Pod per node

```bash
kubectl get pods -n monitoring -o wide
kubectl get daemonset -n monitoring
kubectl get nodes
```

`-o wide` shows the `NODE` column, so the Pod count and node list should match one-to-one
(`DESIRED = CURRENT = READY = number of schedulable nodes`).

### 3. Update the image and observe the rolling update

```bash
kubectl apply -f busybox-daemonset-v2.yaml
kubectl get pods -n monitoring -w
kubectl rollout status daemonset/monitoring-agent -n monitoring
```

The old Pod is terminated and replaced per node, one node at a time.

## Cleanup

```bash
kubectl delete -f monitoring-namespace.yaml
```

## Notes

- A DaemonSet has no `replicas` field: the controller schedules exactly one Pod per eligible node and
  automatically adds or removes Pods as nodes join or leave the cluster.
- busybox exits immediately with no long-running process, so the `while true; do ...; sleep 30; done`
  command is what keeps the container alive — without it the Pod would crash-loop.
- The default update strategy is `RollingUpdate` with `maxUnavailable: 1`, which is why nodes are
  updated sequentially; `OnDelete` is the alternative (Pods are replaced only when deleted manually).
- On a single-node cluster (kind / minikube) only one Pod appears. Control-plane nodes are skipped
  unless the Pod tolerates their taints, e.g.:

  ```yaml
  tolerations:
    - key: node-role.kubernetes.io/control-plane
      operator: Exists
      effect: NoSchedule
  ```
