# Task 09 — Deployment Update and Rollback

**Objective:** Manage application versions.

## Requirements

1. Update the Deployment image to `nginx:1.22`.
2. Watch the rollout progress.
3. View rollout history.
4. Roll back to the previous version.
5. Verify the rollback succeeded.

## Files

| File | Purpose |
| :--- | :--- |
| [`assignment-namespace.yaml`](assignment-namespace.yaml) | Creates the `assignment` namespace |
| [`web-deployment-v1.yaml`](web-deployment-v1.yaml) | Revision 1 — `nginx:1.21` |
| [`web-deployment-v2.yaml`](web-deployment-v2.yaml) | Revision 2 — `nginx:1.22` |

The two manifests differ only in the container image.

## Manifest diff

```diff
       containers:
         - name: web
-          image: nginx:1.21
+          image: nginx:1.22
```

## Steps

### 1. Deploy the initial version (`nginx:1.21`)

```bash
kubectl apply -f assignment-namespace.yaml
kubectl apply -f web-deployment-v1.yaml
```

### 2. Update the image to `nginx:1.22` and watch the rollout

```bash
kubectl apply -f web-deployment-v2.yaml
kubectl get deployments -n assignment -w
```

```text
NAME             READY   UP-TO-DATE   AVAILABLE   AGE
web-deployment   2/4     4            2           3s
```

### 3. Roll back to `nginx:1.21`

```bash
kubectl apply -f web-deployment-v1.yaml
kubectl get deployments -n assignment -w
```

Re-applying the previous manifest is the GitOps-style rollback: the Deployment rolls out a template
that is identical to the old one, so the running image is `nginx:1.21` again.

### 4. Rollout history and the kubectl-native rollback

```bash
kubectl rollout status deployment/web-deployment -n assignment
kubectl rollout history deployment/web-deployment -n assignment
kubectl rollout undo deployment/web-deployment -n assignment
kubectl rollout status deployment/web-deployment -n assignment
```

### 5. Verify the running image

```bash
kubectl describe deployment web-deployment -n assignment | grep -i image
kubectl get pods -n assignment -o jsonpath='{.items[*].spec.containers[*].image}'; echo
```

## Cleanup

```bash
kubectl delete -f assignment-namespace.yaml
```

## Notes

- Only changes to the **Pod template** create a new revision — scaling a Deployment does not.
- `kubectl rollout undo` goes back one revision; `--to-revision=N` targets a specific one from
  `kubectl rollout history`.
- `kubectl rollout status` blocks until the rollout finishes, which makes it the command to use in
  CI/CD pipelines instead of `-w`.
- Old ReplicaSets are kept (see `kubectl get rs -n assignment`) so a rollback is instant; the number
  retained is controlled by `spec.revisionHistoryLimit`.
- Annotate a rollout to get a readable history entry:
  `kubectl annotate deployment web-deployment kubernetes.io/change-cause="bump nginx to 1.22" -n assignment`.
