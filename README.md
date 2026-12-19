# 🛍 E-commerce App — Spring Boot + Angular

Full-stack e-commerce application with JWT authentication, role-based access
(`CUSTOMER` / `ADMIN`), product catalog, shopping cart, and orders.

| Layer    | Stack |
|----------|-------|
| Backend  | Java 17 · Spring Boot 3.2 · Spring Security (JWT) · Spring Data JPA · MySQL 8 · Flyway · springdoc-openapi |
| Frontend | Angular 17 (standalone) · TypeScript · Bootstrap 5 |
| Database | MySQL 8 (schema managed by Flyway) |

---

## 📁 Repository layout

shop-project/
├── shop-backend/ Spring Boot REST API (port 8080)
└── shop-ui/ Angular SPA (port 4200)


Detailed docs:

- [`shop-backend/README.md`](shop-backend/README.md)
- [`shop-ui/README.md`](shop-ui/README.md)

---

## 🚀 Quick start

### Prerequisites

- Java 17+
- Maven (or use the bundled `./mvnw`)
- Node.js 18+ and npm
- MySQL 8 running on `localhost:3306`

### 1. Start the backend

```bash
cd shop-backend

# Create the database (Flyway creates the tables)
mysql -uroot -proot -e "CREATE DATABASE IF NOT EXISTS ecommerce;"

./mvnw spring-boot:run