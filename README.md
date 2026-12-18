# Inventory Management System (Dockerized)

A web-based inventory system for a feeds store: **product records**, **stock monitoring** (low / out-of-stock highlighting) and **stock transactions** (stock in / stock out with full history).

Stack: Node.js + Express (web service) · PostgreSQL 16 (database service) · Docker & Docker Compose.

```
Web browser  ──►  web container (Express, :3000)  ──►  db container (PostgreSQL, :5432)
 localhost:8080         inventory_web          Compose network        inventory_db ──► volume "pgdata"
```

## Prerequisites
- Docker Desktop (or Docker Engine) with the Compose plugin
- Verify: `docker --version` and `docker compose version`

## Run it
```bash
git clone <your-repo-url>
cd <repo-folder>

cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env
# open .env and set your own POSTGRES_PASSWORD and DB_PASSWORD (they must match)

docker compose up --build -d
```
Open **http://localhost:8080**. The database schema and four sample products are created automatically on first start.

Health check (proves web ↔ database communication): http://localhost:8080/health → `{"status":"ok","database":"connected"}`

## Pages
| Page | URL |
|---|---|
| Dashboard (totals, low stock, recent transactions) | `/index.html` |
| Products (add / edit / delete, stock highlighting) | `/products.html` |
| Transactions (record stock in / out, history) | `/transactions.html` |

## Environment variables
Defined in `.env` (git-ignored). `.env.example` shows every variable.
| Variable | Purpose |
|---|---|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | Create the database in the `db` container |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | How the `web` container connects (host is the service name `db`) |
| `WEB_PORT` | Host port mapped to container port 3000 (default 8080) |

## Docker commands
```bash
# Build / run
docker build -t inventory-web .                 # build the web image only
docker compose up --build -d                    # build + start web and db
docker images                                   # list images
docker ps                                       # running containers
docker ps -a                                    # all containers
docker compose ps                               # compose services

# Logs / inspect
docker logs inventory_web
docker compose logs -f
docker inspect inventory_web

# Lifecycle
docker stop inventory_web
docker start inventory_web
docker restart inventory_web
docker rm -f inventory_web                      # remove one container
docker compose down                             # stop + remove containers (data is kept)
docker compose down -v                          # ALSO delete the database volume (data lost)

# Volumes
docker volume ls
docker volume inspect <project>_pgdata

# Talk to the database directly
docker exec -it inventory_db psql -U <POSTGRES_USER> -d <POSTGRES_DB> -c "SELECT productname, stock_quantity FROM products;"
```

## Demonstrating data persistence
1. Add a product or record a transaction in the browser.
2. `docker compose down` (containers removed) then `docker compose up -d`.
3. Refresh the browser: the data is still there, because it lives in the named volume `pgdata`.
4. `docker compose down -v` then `up -d` resets the database to the sample data.

## Project structure
```
backend/
  server.js                      Express app, serves the pages and the API routes
  dbClient.js                    PostgreSQL connection pool (Singleton) + transaction helper
  controller/                    Routes (products, admin products, admin transactions)
  service/inventoryService.js    Facade: stock in / stock out process
  persistence/                   Repository layer (all SQL lives here)
public/                          Frontend (HTML/CSS/JS)
db/init.sql                      Tables + sample data (runs on first start)
Dockerfile  docker-compose.yml  .env.example  .dockerignore
```

## Troubleshooting
- **Port already in use** → change `WEB_PORT` in `.env`.
- **Password authentication failed** after changing the password → the old volume still has the old password. Run `docker compose down -v` and start again.
- **Web container restarts** → run `docker compose logs web`; usually a wrong value in `.env`.
