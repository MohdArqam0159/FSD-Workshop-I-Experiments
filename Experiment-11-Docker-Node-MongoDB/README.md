# Experiment 11 - Dockerizing Node.js and MongoDB

## Build
```bash
npm install
docker build -t fsd-student-api .
```

## Run
Pass a MongoDB URI at runtime (Atlas is easiest; local MongoDB must be reachable from the container).
```bash
docker run --name student-api -p 3000:3000 -e MONGODB_URI="YOUR_MONGODB_URI" fsd-student-api
```
Open `http://localhost:3000/`.

## Verify
```bash
docker ps
docker logs student-api
docker stop student-api
docker rm student-api
```
Do not put credentials in the Dockerfile or commit `.env`.
