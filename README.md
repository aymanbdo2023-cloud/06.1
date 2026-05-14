# 06.1 — Docker + Express Demo

A minimal Node.js/Express app containerized with Docker.

## Project Structure

| File | Purpose |
|------|---------|
| `server.js` | Express server — serves current time at `GET /` on port 3000 |
| `Dockerfile` | Builds a lightweight image using `node:18-alpine` |
| `package.json` | Declares `express` and `dotenv` as dependencies |
| `.dockerignore` | Excludes `node_modules`, `.git`, etc. from the Docker build context |

## Docker Commands

```bash
# Build the image
docker build -t time-app .

# Run a container (detached, port 3000)
docker run -d -p 3000:3000 --name time-container time-app

# List running containers
docker ps

# List images
docker images

# Get a shell inside the running container
docker exec -it time-container sh

# View logs
docker logs time-container

# Stop and remove
docker stop time-container && docker rm time-container
```

