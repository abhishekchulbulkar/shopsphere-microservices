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

The diagram below shows the main application flow, service-to-service calls, service discovery, image storage, and database connections. Port numbers are the local development ports configured for the services.

```mermaid
flowchart TB
    USER(["Customer / Admin"])
    FE["React + Vite Frontend"]
    HTTP(["HTTP / Axios"])
    GW["API Gateway :8080"]
    EUREKA["Eureka Server :8761"]

    subgraph SERVICES["Spring Boot Microservices"]
        direction LR
        AUTH["Auth Service :8084"]
        PRODUCT["Product Service :8081"]
        ORDER["Order Service :8083"]
        INVENTORY["Inventory Service :8082"]
    end

    subgraph INTEGRATIONS["Service Integrations"]
        direction LR
        CLOUD["Cloudinary Image Storage"]
        CB["Resilience4j Circuit Breaker"]
        FEIGN(["OpenFeign"])
    end

    DB[("Neon PostgreSQL")]

    USER --> FE
    FE --> HTTP --> GW

    GW --> AUTH
    GW --> PRODUCT
    GW --> ORDER
    GW --> INVENTORY

    EUREKA -. "registration / discovery" .-> GW
    EUREKA -. "registration / discovery" .-> AUTH
    EUREKA -. "registration / discovery" .-> PRODUCT
    EUREKA -. "registration / discovery" .-> ORDER
    EUREKA -. "registration / discovery" .-> INVENTORY

    PRODUCT -->|"product image upload / retrieval"| CLOUD
    ORDER --> FEIGN
    FEIGN -->|"Feign client calls"| PRODUCT
    FEIGN -->|"Feign client calls"| INVENTORY
    PRODUCT -->|"stock availability call"| INVENTORY
    ORDER -. "protected by" .-> CB

    AUTH -->|"user data"| DB
    PRODUCT -->|"product data"| DB
    INVENTORY -->|"stock data"| DB
    ORDER -->|"order data"| DB

    classDef client fill:#073763,stroke:#4ea5e9,color:#ffffff,stroke-width:1.5px;
    classDef gateway fill:#075985,stroke:#38bdf8,color:#ffffff,stroke-width:2px;
    classDef service fill:#0b3b66,stroke:#60a5fa,color:#ffffff,stroke-width:1.5px;
    classDef discovery fill:#164e63,stroke:#22d3ee,color:#ffffff,stroke-width:1.5px;
    classDef integration fill:#312e81,stroke:#a5b4fc,color:#ffffff;
    classDef database fill:#14532d,stroke:#4ade80,color:#ffffff,stroke-width:1.5px;

    class USER,FE,HTTP client;
    class GW gateway;
    class AUTH,PRODUCT,ORDER,INVENTORY service;
    class EUREKA discovery;
    class CLOUD,CB,FEIGN integration;
    class DB database;
```

**How the request moves through the system**

1. A customer or admin uses the React + Vite frontend.
2. The frontend sends HTTP requests through Axios to the API Gateway.
3. The Gateway routes each request to the relevant microservice. Auth Service handles registration and login and issues JWTs used for protected requests.
4. Order Service calls Product and Inventory services through OpenFeign. Product Service also checks stock through Inventory Service where required.
5. Resilience4j provides circuit-breaker handling for configured service calls.
6. Eureka supports service registration and discovery. In the current Render production Gateway configuration, service routes use the deployed Render URLs directly.
7. Auth, Product, Inventory, and Order services persist their data in the configured Neon PostgreSQL database. Product Service uses Cloudinary for product images.

> **Deployment note:** The ports shown in the diagram are local development ports. In production, Render assigns service ports through its environment, and the frontend is hosted on Vercel.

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
