
# ShopSphere – E-Commerce Microservices Application

A full-stack e-commerce application built using Java, Spring Boot Microservices, Spring Cloud, and React.

## Live Demo

**Website:** https://shopspherebyabhi.vercel.app

**GitHub Repository:** https://github.com/abhishekchulbulkar96-cpu/e-commerce-microservices

---

## Project Overview

ShopSphere is a microservices-based e-commerce platform designed to manage products, inventory, users, authentication, and orders.

The backend is developed using Spring Boot and Spring Cloud. The frontend uses React and Vite and communicates with backend services through a centralized API Gateway.

The application is deployed using Render, Vercel, and Neon PostgreSQL.

## Architecture

The application consists of the following services:

| Service | Responsibility |
|---|---|
| Product Service | Product management and product APIs |
| Inventory Service | Stock management and availability |
| Order Service | Order creation and order management |
| Auth Service | User registration, login and authentication |
| Eureka Server | Service discovery |
| API Gateway | Centralized API routing and security |

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Cloud
- Spring Data JPA
- Hibernate
- Spring Security
- JWT Authentication
- REST APIs

### Microservices
- Netflix Eureka
- Spring Cloud API Gateway
- OpenFeign
- Resilience4j Circuit Breaker

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Bootstrap

The frontend was developed with AI-assisted guidance, with integration to the backend REST APIs.

### Database
- PostgreSQL
- Neon Database

### Tools and Deployment
- Git and GitHub
- Maven
- Docker
- Postman
- Swagger / OpenAPI
- Render (Backend Deployment)
- Vercel (Frontend Deployment)
- UptimeRobot (Availability Monitoring)

## Key Features

- Product listing and product management
- User registration and login
- JWT-based authentication
- Role-based authorization for Admin and User
- Inventory and stock management
- Order creation and management
- Inter-service communication using OpenFeign
- Service discovery using Eureka
- Centralized API routing through API Gateway
- Circuit breaker and fallback handling
- PostgreSQL database integration
- Cloud deployment and backend monitoring

## Architecture and Request Flow

1. Users interact with the React frontend.
2. Frontend requests are sent to the API Gateway.
3. Gateway routes requests to the appropriate microservice.
4. JWT authentication and authorization protect secured endpoints.
5. Product, Inventory and Order services communicate through OpenFeign.
6. Eureka provides service registration and discovery.
7. Services persist application data in PostgreSQL.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend Microservices | Render |
| Database | Neon PostgreSQL |
| Monitoring | UptimeRobot |

**Live Application:**  
https://shopspherebyabhi.vercel.app

Note: Render free-tier services may experience cold starts after periods of inactivity.

## Testing

- REST API testing using Postman
- API documentation using Swagger/OpenAPI
- Authentication and authorization testing
- Product and inventory API testing
- End-to-end order placement testing

## Learning and Development

This project helped me gain practical experience in:

- Building Spring Boot microservices
- Implementing secure REST APIs
- Understanding distributed service communication
- Integrating React with backend APIs
- Database integration and cloud deployment
- Debugging application and deployment issues

---

## Author

**Abhishek Chulbulkar**

Java Backend Developer

- GitHub: https://github.com/abhishekchulbulkar96-cpu
- LinkedIn: https://linkedin.com/in/abhishekchulbulkar

