.PHONY: help up down restart logs api-shell psql generate generate-host generate-all api-types api-types-3000 migrate reset test build lint format studio

COMPOSE_FILE = apps/backend/docker-compose.yml

help:
	@echo "Common targets:"
	@echo "  make up         - start postgres + api (dev)"
	@echo "  make down       - stop containers"
	@echo "  make restart    - restart containers"
	@echo "  make logs       - tail api logs"
	@echo "  make api-shell  - shell inside api container"
	@echo "  make psql       - psql inside postgres container"
	@echo "  make generate   - prisma generate (in api container)"
	@echo "  make generate-host - prisma generate (on host, for IDE types)"
	@echo "  make generate-all  - generate in container + host"
	@echo "  make api-types    - generate frontend types from backend Swagger (:3001)"
	@echo "  make api-types-3000 - generate frontend types from backend Swagger (:3000)"
	@echo "  make migrate    - prisma migrate dev (NAME=...)"
	@echo "  make reset      - prisma migrate reset (DANGEROUS)"
	@echo "  make test       - run jest on host"

up:
	docker compose -f $(COMPOSE_FILE) up --build

down:
	docker compose -f $(COMPOSE_FILE) down

restart:
	docker compose -f $(COMPOSE_FILE) restart

logs:
	docker compose -f $(COMPOSE_FILE) logs -f api

api-shell:
	docker compose -f $(COMPOSE_FILE) exec api sh

psql:
	docker compose -f $(COMPOSE_FILE) exec postgres psql -U postgres -d skill_trainer

generate:
	docker compose -f $(COMPOSE_FILE) exec api pnpm --filter backend run db:generate

generate-host:
	pnpm --filter backend run db:generate

generate-all: generate generate-host

api-types:
	pnpm --filter frontend run api:types

api-types-3000:
	pnpm --filter frontend run api:types:3000

create-migration:
	docker compose -f $(COMPOSE_FILE) exec api pnpm --filter backend run db:migrate -- --name $(NAME)

migrate:
	docker compose -f $(COMPOSE_FILE) exec api pnpm --filter backend run db:migrate:deploy

reset:
	docker compose -f $(COMPOSE_FILE) exec api pnpm --filter backend run db:reset

studio:
	docker compose -f $(COMPOSE_FILE) exec api pnpm --filter backend run db:studio -- --hostname 0.0.0.0 --port 5555

test:
	pnpm --filter backend run test

build:
	pnpm --filter backend run build

lint:
	pnpm --filter backend run lint

format:
	pnpm --filter backend run format
