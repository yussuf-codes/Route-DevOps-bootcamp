# Task 03 — Pod Creation with `kubectl run` and Dry-Run

**Objective:** Generate Pod manifests using kubectl.

## Requirements

1. Use `kubectl run` to create a Pod named `cli-pod` with image `nginx`.
2. Use dry-run to generate the YAML file without creating the Pod.
3. Save the YAML to `cli-pod.yaml`.
4. Modify the file to add the label `source: cli`.
5. Apply the file and verify the Pod.

## Files

| File | Purpose |
| :--- | :--- |
| [`cli-pod.yaml`](cli-pod.yaml) | Manifest generated with `--dry-run=client`, with the `source: cli` label added |

## Steps

### 1. Create the Pod imperatively

```bash
kubectl run cli-pod --image=nginx
kubectl get pods
kubectl delete pod cli-pod
```

The Pod is deleted again so the same name can be reused by the generated manifest.

### 2. Generate the manifest without creating the Pod

```bash
kubectl run cli-pod --image=nginx --dry-run=client -o yaml > cli-pod.yaml
```

`--dry-run=client` renders the object locally and never sends it to the API server.

### 3. Add the `source: cli` label, then apply and verify

```bash
kubectl apply -f cli-pod.yaml
kubectl get pods
```

`cli-pod.yaml` (after adding `source: cli` plus resource requests/limits)

```yaml
apiVersion: v1
kind: Pod
metadata:
  labels:
    run: cli-pod
    source: cli
  name: cli-pod
spec:
  containers:
    - image: nginx
      name: cli-pod
      resources:
        requests:
          cpu: "128m"
          memory: "128Mi"
        limits:
          cpu: "256m"
          memory: "256Mi"
  dnsPolicy: ClusterFirst
  restartPolicy: Always
status: {}
```

## Cleanup

```bash
kubectl delete -f cli-pod.yaml
```

## Notes

- `kubectl run` adds the `run: cli-pod` label automatically; `source: cli` was added by hand.
- The generated YAML also contains `creationTimestamp: null` and `status: {}` placeholders — both are
  ignored by the API server and can be kept or removed.
- This manifest has no `namespace:` field, so the Pod lands in the namespace of the current context
  (see [Task 01](../Task-01/README.md)).
- `--dry-run=server` is the other option: the API server validates the object without persisting it.
- Generating YAML with `kubectl run ... --dry-run=client -o yaml` is the standard trick for writing
  manifests fast (and for the CKA exam).
