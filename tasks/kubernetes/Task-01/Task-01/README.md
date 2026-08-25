# Task 01 — Namespace Creation and Validation

**Objective:** Practice namespace creation and verification.

## Requirements

1. Create the namespaces `development` and `production`.
2. List all namespaces and verify they exist.
3. Set the default namespace context to `development`.
4. Confirm that new resources are created in `development` without using `-n`.

## Files

| File | Purpose |
| :--- | :--- |
| [`development-namespace.yaml`](development-namespace.yaml) | `development` namespace |
| [`production-namespace.yaml`](production-namespace.yaml) | `production` namespace |

## Manifests

`development-namespace.yaml`

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: development
```

`production-namespace.yaml`

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: production
```

## Steps

### 1. Create the namespaces

```bash
kubectl apply -f development-namespace.yaml
kubectl apply -f production-namespace.yaml
```

### 2. List all namespaces

```bash
kubectl get namespaces
```

### 3. Set `development` as the default namespace of the current context

```bash
kubectl config set-context --current --namespace=development
```

### 4. Confirm the active namespace

```bash
kubectl config view --minify --output 'jsonpath={..namespace}'; echo
```

From this point on every new resource is created in `development`, so `-n development` is no longer
needed on `kubectl` commands.

## Cleanup

```bash
kubectl config set-context --current --namespace=default

kubectl delete -f development-namespace.yaml
kubectl delete -f production-namespace.yaml
```

## Notes

- `kubectl config set-context --current` writes to the kubeconfig, so the selected namespace persists
  across terminal sessions until it is reset.
- Deleting a namespace deletes every resource inside it, which is why the following tasks use a
  throwaway namespace instead of `default`.
- `kubectl get ns` is the short form of `kubectl get namespaces`.
