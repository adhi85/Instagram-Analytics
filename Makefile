.PHONY: help build up down logs clean dev prod

help:
	@echo "Available commands:"
	@echo "  make build    - Build Docker images"
	@echo "  make up       - Start containers in production mode"
	@echo "  make down     - Stop containers"
	@echo "  make logs     - View container logs"
	@echo "  make clean    - Remove containers, images, and volumes"
	@echo "  make dev      - Start containers in development mode"
	@echo "  make prod     - Start containers in production mode"

build:
	docker compose build

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

clean:
	docker compose down -v --rmi all

dev:
	docker compose -f docker-compose.dev.yml up

prod:
	docker compose up -d
