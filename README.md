# ShopSphere – E-Commerce Microservices Application

A full-stack e-commerce application built with **Java, Spring Boot Microservices, Spring Cloud, and React**.

## Live Demo

- **Live Website:** https://shopspherebyabhi.vercel.app
- **GitHub Repository:** https://github.com/abhishekchulbulkar96-cpu/shopSphere-e-commerce-microservices-application

---

## Project Overview

ShopSphere is a microservices-based e-commerce application for product browsing and management, user registration and authentication, inventory management, and order processing.

The frontend is built with React and Vite. It communicates with the backend through a centralized Spring Cloud API Gateway. The backend is divided into independently deployable Spring Boot services.

The deployed application uses Render for backend services, Vercel for the frontend, and Neon PostgreSQL for persistence. Product image configuration uses Cloudinary.

## System Architecture

```mermaid
flowchart TB
    U[Customer / Admin] --> FE[React + Vite Frontend]
    FE --> GW[Spring Cloud API Gateway]

    GW --> PS[Product Service]
    GW --> IS[Inventory Service]
    GW --> OS[Order Service]
    GW --> AS[Auth Service]

    ES[Eureka Server] -. Service registration / discovery .-> PS
    ES -. Service registration / discovery .-> IS
    ES -. Service registration / discovery .-> OS
    ES -. Service registration / discovery .-> AS
    ES -. Service registration / discovery .-> GW

    OS -->|OpenFeign| PS
    OS -->|OpenFeign| IS
    PS -->|OpenFeign| IS

    PS --> DB[(Neon PostgreSQL)]
    IS --> DB
    OS --> DB
    AS --> DB

    PS --> CL[Cloudinary]
```

**Request flow:** The user interacts with the React frontend. API requests are sent to the API Gateway, which routes them to the relevant backend service. Secured endpoints use JWT authentication and role-based authorization. Services communicate with one another using OpenFeign where required.

> In the production Gateway configuration, routes target the deployed Render service URLs directly. Eureka is included for service registration/discovery in the microservices architecture.

## Backend Project Structure

The backend source code is under `Backend/`.

```text
Backend/
├── Api-gateway/
│   └── src/main/
│       ├── java/com/abhi/
│       │   ├── ApiGatewayApplication.java
│       │   └── gateway/security/
│       │       ├── JwtAuthenticationFilter.java
│       │       ├── JwtService.java
│       │       └── SecurityConfig.java
│       └── resources/
│           ├── application.properties
│           └── application-prod.properties
│
├── Product-service/
│   └── src/main/
│       ├── java/com/abhi/
│       │   ├── ProductServiceApplication.java
│       │   ├── client/InventoryClient.java
│       │   ├── config/
│       │   ├── controller/ProductController.java
│       │   ├── dto/
│       │   ├── entity/Product.java
│       │   ├── exception/
│       │   ├── repository/ProductRepository.java
│       │   └── service/
│       └── resources/
│           ├── application.properties
│           └── application-prod.properties
│
├── inventory-service/
│   └── src/main/
│       ├── java/com/abhi/
│       │   ├── InventoryServiceApplication.java
│       │   ├── controller/InventoryController.java
│       │   ├── dto/InventoryRequest.java
│       │   ├── entity/Inventory.java
│       │   ├── exception/
│       │   ├── repository/InventoryRepository.java
│       │   └── service/
│       └── resources/
│           ├── application.properties
│           └── application-prod.properties
│
├── order-service/
│   └── src/main/
│       ├── java/com/abhi/
│       │   ├── OrderServiceApplication.java
│       │   ├── client/
│       │   ├── config/
│       │   ├── controller/OrderController.java
│       │   ├── dto/
│       │   ├── entity/Order.java
│       │   ├── exception/
│       │   ├── repository/OrderRepository.java
│       │   └── service/
│       └── resources/
│           ├── application.properties
│           └── application-prod.properties
│
├── auth-service/
│   └── src/main/
│       ├── java/com/abhi/
│       │   ├── AuthServiceApplication.java
│       │   ├── auth/sceurity/JwtAuthenticationFilter.java
│       │   ├── config/
│       │   ├── controller/AuthController.java
│       │   ├── dto/
│       │   ├── entiry/User.java
│       │   ├── repository/UserRepository.java
│       │   └── service/
│       └── resources/
│           ├── application.properties
│           └── application-prod.properties
│
└── eureka-server/
    └── src/main/
        ├── java/com/abhi/EurekaServerApplication.java
        └── resources/
            ├── application.properties
            └── application-prod.properties
```

Each Spring Boot service has its own Maven `pom.xml` and Dockerfile where configured.

## Frontend Project Structure

The frontend is under `frontend/`.

```text
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── AdminLayout.jsx
│   │   ├── AdminRoute.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ...
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── MyOrders.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ...
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Microservices and Responsibilities

| Component | Responsibility |
|---|---|
| API Gateway | Central entry point; routes frontend API requests to backend services and applies gateway security |
| Product Service | Product APIs, product data, and product image integration |
| Inventory Service | Stock records and product availability |
| Order Service | Order creation and order management; communicates with Product and Inventory services |
| Auth Service | User registration, login, and JWT-based authentication |
| Eureka Server | Service registration and discovery |

## Technology Stack

**Backend**
- Java
- Spring Boot
- Spring Data JPA and Hibernate
- Spring Security
- REST APIs

**Microservices and resilience**
- Spring Cloud
- Netflix Eureka
- Spring Cloud API Gateway
- OpenFeign
- Resilience4j Circuit Breaker

**Frontend**
- React
- Vite
- JavaScript
- React Router
- Axios
- Bootstrap
- HTML and CSS

**Database and image storage**
- PostgreSQL (Neon)
- Cloudinary for product images

**Development and deployment**
- Maven, Git, GitHub, Docker
- Postman, Swagger / OpenAPI
- Render (backend), Vercel (frontend)
- UptimeRobot (availability monitoring)

## Key Features

- Product browsing and product management
- User registration and login
- JWT-based authentication and role-based access
- Shopping cart and wishlist
- Inventory and stock availability management
- Order placement and order management
- Admin pages for managing products, orders, and customers
- Inter-service REST communication using OpenFeign
- Service registration with Eureka
- Centralized API routing through API Gateway
- Circuit breaker and fallback handling for service communication
- PostgreSQL persistence and Cloudinary product image integration

## Deployment

| Part | Hosting |
|---|---|
| React + Vite frontend | Vercel |
| Spring Boot backend services | Render |
| Relational database | Neon PostgreSQL |
| Product images | Cloudinary |
| Availability monitoring | UptimeRobot |

**Live application:** https://shopspherebyabhi.vercel.app

*Note: Render free-tier services may spin down after inactivity, so the first request can take longer while a service starts.*

## Testing

- REST API checks using Postman
- API documentation through Swagger / OpenAPI
- Authentication and authorization checks
- Product and inventory endpoint checks
- End-to-end order placement verification

## Development Note

The frontend was developed with AI-assisted guidance and integrated with the backend REST APIs. The backend services, integrations, deployment configuration, and end-to-end flows were developed and tested as part of this project.

---

## Author

**Abhishek Chulbulkar**  
Java Backend Developer

- GitHub: https://github.com/abhishekchulbulkar96-cpu
- LinkedIn: https://linkedin.com/in/abhishekchulbulkar
