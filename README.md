# Full-Stack-Web-App-Template
This is a template project for full stack web app

Tech stack:
- Frontend
	- TypeScript
	- Vite
	- React
	- Tailwind
	- Docker
- Backend
	- TypeScript
	- Express
	- NodeJs
	- Docker
- Nginx

## Way of work
This is dockerized setup meant to run both for development and for release in a single docker container.  
In development container contains both projects in separate directories, each served by its own development server. Both frontend and backend are hot-reloadable.  
In release build container runs only backend which serves frontend precompiled files.  

It is possible to pass environment variables from docker compose file to frontend and backend.  
It backend it is straighforward but for use in frontend all environment variable names need to be prepended with `VITE_`.

## Development

This setup is meant to run in docker container from start. Even for development.
- Run with `docker compose -f docker-compose-dev.yaml up --build`
- Enter `http://localhost:5174/` to see the dashboard
- Enter `http://localhost:3002/api/<ENDPOINT>` to call backend

