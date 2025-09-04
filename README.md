# plank-jobtest


## How to run the project
``` shell
## docker-compose
docker-compose up -d --build
docker-compose down

## run via k3d
k3d cluster create plank --config k3d-cluster.yaml
k3d cluster delete plank --config k3d-cluster.yaml

# deploy the apps
kubectl create ns plank
kubens plank

kubectl create secret generic postgres-secret --from-env-file=<(grep "^DB" backend/.env) -n plank
kubectl apply -f backend/k8s/db.yaml
kubectl wait --for=condition=ready pods -l app=postgres

k3d image import aleroxac/plank-jobtest/backend:v1 --cluster plank
kubectl create secret generic backend-secret --from-env-file=<(grep "^DB" backend/.env) -n plank
kubectl apply -f backend/k8s/app.yaml
kubectl wait --for=condition=ready pods -l app=backend

k3d image import aleroxac/plank-jobtest/frontend:v1 --cluster plank
kubectl create configmap frontend-config --from-env-file=frontend/.env -n plank
kubectl apply -f frontend/k8s/app.yaml
kubectl wait --for=condition=ready pods -l app=frontend

# htpp://localhost:3000
curl -X POST \
    -H "Content-Type: application/json" \
    --data '{"id":1, "name":"augusto", "email":"acardoso.ti@gmail.com"}' "http://localhost:8000/users"
kubectl exec -it postgres-0 --  bash -c "psql -U postgres -d appdb -c 'select * from users;'"
```
