# EMS Frontend — Employee Management System

React.js based Employee Management System frontend.

## GitHub Repository
https://github.com/pandimuneeswaran1223/ems-frontend

## Tech Stack
- React.js
- Axios
- React Router DOM
- JWT Authentication
- Docker + Nginx

## Pull Image

```bash
docker pull pandimuneeswaran1206/ems-frontend:latest
```

## Run Container

```bash
docker run -d \
  -p 3000:80 \
  --name ems-frontend \
  pandimuneeswaran1206/ems-frontend:latest
```

## Custom API URL

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://yourserver:8080/api \
  --build-arg VITE_AUTH_BASE_URL=http://yourserver:8080/api/auth \
  -t pandimuneeswaran1206/ems-frontend:latest .
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_BASE_URL | Backend API URL | http://localhost:8080/api |
| VITE_AUTH_BASE_URL | Auth API URL | http://localhost:8080/api/auth |

## Requirements
- Docker Desktop
- EMS Backend running on port 8080

## Access
```
http://localhost:3000
```

## Default Login
```
Username : admin
Password : (set in backend ADMIN_PASSWORD)
```

> Note: Default configuration connects to 
> backend at http://localhost:8080
> For custom backend URL, rebuild the image
> with --build-arg flags