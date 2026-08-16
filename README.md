# K8s WebApp Platform

A small Node.js application built to demonstrate containerization and
progressive deployment on Kubernetes.

## Current status

- Node.js + Express
- REST API
- Docker container
- Non-root container execution

## Application endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Application information |
| `/health` | GET | Liveness check |
| `/ready` | GET | Readiness check |
| `/api/tasks` | GET | List tasks |
| `/api/tasks/:id` | GET | Get task |
| `/api/tasks` | POST | Create task |
| `/api/tasks/:id` | PATCH | Update task |
| `/api/tasks/:id` | DELETE | Delete task |

## Roadmap

- [x] Node.js application
- [x] REST API
- [x] Docker image
- [x] Non-root container
- [ ] Kubernetes Deployment
- [ ] Service
- [ ] Ingress
- [ ] ConfigMap
- [ ] Secrets
- [ ] SecurityContext
- [ ] ServiceAccount / RBAC
- [ ] Health probes
- [ ] Rolling updates
- [ ] Rollbacks
- [ ] Blue/Green deployment
- [ ] Canary deployment
- [ ] CI/CD
