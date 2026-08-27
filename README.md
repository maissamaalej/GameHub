# 🎮 Game Hub

**Game Hub** is an e-commerce web application dedicated to video games and gaming products.
The application integrates an **AI-powered product recommendation feature** to provide personalized recommendations based on the user's interactions and product data.

The project uses a **React frontend**, a **Spring Boot backend**, and a **MySQL database**. The application is deployed on **Azure App Service** using an automated **GitHub Actions CI/CD pipeline**.

---

## ✨ Features

* 🛒 E-commerce platform for gaming products
* 🔎 Product browsing and search
* 📦 Product management
* 🛍️ Shopping cart and e-commerce functionalities
* 👤 User management
* 🤖 **AI-powered product recommendations**
* 📊 Personalized product suggestions
* 🔐 Backend REST API with Spring Boot
* 💾 MySQL database
* ☁️ Deployment on Azure App Service
* ⚙️ Automated CI/CD with GitHub Actions

---

## 🏗️ Architecture

```text
                    ┌──────────────────────┐
                    │       User           │
                    │      Browser         │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    React Frontend    │
                    │      Game Hub UI      │
                    └──────────┬───────────┘
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │   Spring Boot API    │
                    │      Backend         │
                    ├──────────────────────┤
                    │ Business Logic       │
                    │ Product Management   │
                    │ Recommendation AI    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    MySQL Database    │
                    │                      │
                    │ Users                │
                    │ Products             │
                    │ Orders               │
                    │ Recommendations      │
                    └──────────────────────┘


              ☁️ Azure Cloud
        ┌───────────────────────────────┐
        │        Azure App Service      │
        │                               │
        │   React + Spring Boot         │
        └───────────────┬───────────────┘
                        │
                        │ CI/CD
                        ▼
              ┌───────────────────────┐
              │    GitHub Actions     │
              │                       │
              │ Build → Test → Deploy │
              └───────────────────────┘
```

---

## 🧰 Technologies

### Frontend

* **React**
* JavaScript / HTML / CSS
* REST API communication

### Backend

* **Java**
* **Spring Boot**
* Spring Web
* REST APIs
* Maven

### Database

* **MySQL**

### Artificial Intelligence

The application includes an **AI-based recommendation system** that analyzes available product information and user-related data to generate relevant gaming product recommendations.

### DevOps & Cloud

* **Microsoft Azure**
* **Azure App Service**
* **GitHub Actions**
* CI/CD pipeline
* Git & GitHub

---

## 📁 Project Structure

```text
game-hub/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   │
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .github/
│   └── workflows/
│       └── ...
│
└── README.md
```

---

# 🤖 AI Product Recommendation

One of the main features of Game Hub is its **AI-powered product recommendation system**.

The recommendation feature is designed to help users discover products that may be relevant to their interests.

The recommendation process can be represented as:

```text
User
  │
  ▼
User interactions / Product data
  │
  ▼
AI Recommendation Engine
  │
  ▼
Product analysis
  │
  ▼
Recommended Products
  │
  ▼
React Frontend
```

The AI functionality is integrated with the Spring Boot backend and exposed through REST APIs to the React frontend.

---

# 🔄 CI/CD Pipeline

Game Hub uses **GitHub Actions** to automate the build, test, and deployment process.

The general workflow is:

```text
Developer
    │
    ▼
Git Push
    │
    ▼
GitHub Repository
    │
    ▼
GitHub Actions
    │
    ├── Checkout source code
    │
    ├── Install dependencies
    │
    ├── Build Backend
    │
    ├── Build Frontend
    │
    ├── Run Tests
    │
    └── Deploy
           │
           ▼
    Azure App Service
```

This allows changes pushed to the repository to be automatically validated and deployed to the cloud environment.

---

# ☁️ Azure Deployment

The application is deployed using **Azure App Service**.

The deployment architecture is:

```text
GitHub
   │
   │ Push
   ▼
GitHub Actions
   │
   │ Build & Test
   ▼
Deployment Package
   │
   ▼
Azure App Service
   │
   ├── Application
   └── REST API
```

Azure App Service provides the cloud hosting environment for the application without requiring the management of the underlying server infrastructure.

---

# ⚙️ Environment Variables

Sensitive configuration values should **not** be committed to GitHub.

For example:

```properties
DB_URL=your_mysql_database_url
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password

AI_API_KEY=your_ai_api_key
```

For production deployment, these values should be configured through **Azure App Service application settings** or GitHub Actions secrets.

> ⚠️ Never commit passwords, API keys, database credentials, or other secrets to the repository.

---

# 🚀 Running the Project Locally

## Prerequisites

Make sure you have installed:

* Java 17+
* Maven
* Node.js
* npm
* MySQL
* Git

---

## 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd game-hub
```

---

## 2. Configure MySQL

Create a MySQL database:

```sql
CREATE DATABASE game_hub;
```

Configure the database connection in the Spring Boot configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/game_hub
spring.datasource.username=your_username
spring.datasource.password=your_password
```

---

## 3. Start the Backend

Navigate to the backend directory:

```bash
cd backend
```

Run:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

The backend will be available at:

```text
http://localhost:8080
```

---

## 4. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The frontend will normally be available at:

```text
http://localhost:3000
```

---

# 🔐 Security

The project follows basic security practices:

* Secrets are stored outside the source code.
* Database credentials should not be committed.
* API keys should be stored using environment variables or secret managers.
* Production configuration is separated from local development configuration.
* GitHub Actions secrets are used for CI/CD credentials.

---

# 📦 Deployment Workflow

To deploy a new version:

```text
1. Develop feature
       ↓
2. Git commit
       ↓
3. Git push
       ↓
4. GitHub Actions triggered
       ↓
5. Build frontend/backend
       ↓
6. Run tests
       ↓
7. Deployment
       ↓
8. Azure App Service
       ↓
9. New version available
```

---

# 🧪 Testing

Backend tests can be executed with:

```bash
mvn test
```

Frontend tests can be executed with:

```bash
npm test
```

The CI/CD pipeline can automatically execute these tests before deployment.

---

# 🌐 Production Environment

**Cloud Provider:** Microsoft Azure
**Hosting:** Azure App Service
**CI/CD:** GitHub Actions
**Backend:** Spring Boot
**Frontend:** React
**Database:** MySQL

---

# 🎯 Project Goals

The main objectives of Game Hub are:

* Provide a modern gaming e-commerce experience.
* Simplify product discovery.
* Integrate AI into an e-commerce platform.
* Provide personalized product recommendations.
* Automate application deployment.
* Demonstrate the use of cloud infrastructure and CI/CD practices.

---

# 👩‍💻 Development

Game Hub was developed as a full-stack application combining:

```text
React
   +
Spring Boot
   +
MySQL
   +
AI Recommendation
   +
GitHub Actions
   +
Azure App Service
```
