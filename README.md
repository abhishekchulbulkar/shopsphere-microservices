# ShopSphere – E-Commerce Microservices Application

ShopSphere is a full-stack e-commerce application built using **Spring Boot Microservices** and **React**. It provides product management, user authentication, shopping cart, order processing and inventory management through a distributed service architecture.

## Architecture

flowchart TB
    U["User"] --> FE["React + Vite Frontend"]
    FE -->|"HTTP / Axios"| GW["API Gateway :8080"]

    GW --> AUTH["Auth Service :8084"]
    GW --> PROD["Product Service :8081"]
    GW --> INV["Inventory Service :8082"]
    GW --> ORD["Order Service :8083"]

    ER["Eureka Server :8761"] -.-> AUTH
    ER -.-> PROD
    ER -.-> INV
    ER -.-> ORD
    ER -.-> GW

    ORD <-->|"OpenFeign"| INV
    PROD <-->|"Service communication"| INV

    AUTH --> DB[("Oracle Database")]
    PROD --> DB
    INV --> DB
    ORD --> DB

    PROD --> CL["Cloudinary Image Storage"]

    ORD -.-> RES["Resilience4j Circuit Breaker"]

The application follows a microservices architecture, with independent backend services communicating through REST APIs and OpenFeign.

### Backend Services

| Service | Responsibility |
|---|---|
| API Gateway | Central entry point for client requests and routing |
| Eureka Server | Service discovery and registration |
| Auth Service | User authentication, registration and JWT security |
| Product Service | Product catalog and product image management |
| Inventory Service | Product stock and inventory management |
| Order Service | Order creation and order processing |

### Technology Stack

**Backend**
- Java 25
- Spring Boot
- Spring Security
- Spring Data JPA / Hibernate
- Spring Cloud Netflix Eureka
- Spring Cloud Gateway
- OpenFeign
- Resilience4j
- JWT Authentication
- Oracle Database
- Maven

**Frontend**
- React
- Vite
- JavaScript
- Axios
- React Router
- Bootstrap
- Lucide React

**Additional Tools**
- Cloudinary for product image management
- Git and GitHub
- Eclipse IDE
- Visual Studio Code

## Project Structure

```text
e-commerce-microservices/
│
├── Backend/
│   ├── Api-gateway/
│   ├── Product-service/
│   ├── auth-service/
│   ├── eureka-server/
│   ├── inventory-service/
│   └── order-service/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── product-images/
├── .gitignore
└── README.md
```

## Key Features

- User registration and login
- JWT-based authentication and authorization
- Role-based access control
- Product browsing and product details
- Product categories and product management
- Shopping cart and checkout
- Order management and order history
- Inventory and stock availability management
- Product image management using Cloudinary
- Admin dashboard
- Microservice communication using OpenFeign
- Service discovery using Eureka
- API routing through Spring Cloud Gateway
- Fault tolerance using Resilience4j

## Microservices Communication

- React frontend communicates with backend services through the API Gateway.
- Eureka Server provides service registration and discovery.
- OpenFeign enables communication between backend microservices.
- Resilience4j provides circuit breaker and fault-tolerance capabilities.
- JWT secures protected application endpoints.

## Getting Started

### Prerequisites

- Java JDK 25
- Maven
- Node.js and npm
- Oracle Database
- Git

### Backend Setup

1. Clone the repository.

```bash
git clone https://github.com/abhishekchulbulkar96-cpu/e-commerce-microservices.git
```

2. Configure the Oracle Database connection and required environment variables in the respective service configurations.

3. Start the services in the following order:

   1. Eureka Server
   2. API Gateway
   3. Auth Service
   4. Product Service
   5. Inventory Service
   6. Order Service

4. Open each service directory and run:

```bash
./mvnw spring-boot:run
```

On Windows Command Prompt, use:

```bash
mvnw.cmd spring-boot:run
```

### Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

## Database Configuration

The backend services use Oracle Database. Configure database credentials and connection properties in the respective service configuration files.

Do not commit actual database passwords, JWT secrets, or Cloudinary API credentials.

## Future Enhancements

- Payment gateway integration
- Order tracking and notifications
- Advanced product search and filtering
- Deployment using Docker and cloud infrastructure

## Author

**Abhishek Chulbulkar**

GitHub: [abhishekchulbulkar96-cpu](https://github.com/abhishekchulbulkar96-cpu)

---

*ShopSphere – A Full-Stack E-Commerce Application Built with Spring Boot Microservices and React.*
