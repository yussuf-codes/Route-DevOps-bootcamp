# Kubernetes — Assignment 01

Solutions for the Kubernetes assignment 01: namespaces, Pods, labels and selectors,
ReplicaSets, Deployments (RollingUpdate + rollback) and DaemonSets.

Everything is done **declaratively** with `kubectl apply -f` unless a task explicitly asks for an
imperative command, and every task folder is self-contained: it ships its own namespace manifest so
it can be created and cleaned up on its own.

## Contents

| Task | Topic | Key objects |
| :--- | :--- | :--- |
| [Task 01](Task-01/README.md) | Namespace creation and validation | `development`, `production` namespaces |
| [Task 02](Task-02/README.md) | Pod creation using YAML | `nginx-pod` |
| [Task 03](Task-03/README.md) | Pod creation with `kubectl run` and dry-run | `cli-pod` |
| [Task 04](Task-04/README.md) | Pod inspection and metadata analysis | `kubectl describe`, `kubectl explain` |
| [Task 05](Task-05/README.md) | Label selection and filtering | `frontend-pod`, `backend-pod` |
| [Task 06](Task-06/README.md) | ReplicaSet creation and self-healing | `nginx-rs` |
| [Task 07](Task-07/README.md) | Scaling a ReplicaSet | `nginx-rs` (3 → 5 → 2) |
| [Task 08](Task-08/README.md) | Deployment with RollingUpdate strategy | `web-deployment` |
| [Task 09](Task-09/README.md) | Deployment update and rollback | `web-deployment` (1.21 → 1.22 → 1.21) |
| [Task 10](Task-10/README.md) | DaemonSet deployment | `monitoring-agent` |

## Conventions

- **Namespaces:** Task 01 uses `development` / `production`, Task 10 uses `monitoring`, and every
  other task runs inside a dedicated `assignment` namespace.
- **Cleanup:** deleting the namespace deletes every resource inside it, so each task ends with a
  single `kubectl delete -f <namespace>.yaml`.
- **Requests / limits** are declared on most workloads to keep the local cluster stable.
- Each task README lists the requirements, the manifests, the commands in the order they were run,
  and the captured output.

## Quick start

```bash
# run a single task
cd Task-02
kubectl apply -f assignment-namespace.yaml
kubectl apply -f nginx-pod.yaml
kubectl get pods -n assignment

# clean up
kubectl delete -f assignment-namespace.yaml
```

## Outputs still to capture

These commands were run but their terminal output is not pasted in yet — drop it into the matching
`README.md` to make the write-up complete:

- **Task 01** — `kubectl get namespaces`, `kubectl config view --minify ...`
- **Task 02** — `kubectl get pods -n assignment`
- **Task 03** — `kubectl get pods` (imperative Pod and the dry-run Pod)
- **Task 04** — node name (`kubectl get pod nginx-pod -n assignment -o wide`) and `kubectl explain pod.spec.containers`
- **Task 05** — the `kubectl get pods -l ...` and `--show-labels` listings
- **Task 07** — `kubectl get pods -n assignment -o wide`
- **Task 09** — `kubectl rollout status`, `kubectl rollout history`, `kubectl rollout undo`
- **Task 10** — `kubectl get pods -n monitoring -o wide` and the rolling-update watch
