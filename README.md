# ProductDesk – Product Management System

**ProductDesk** is a web-based Product Management System developed using Java, Spring Boot and MySQL. It provides a simple interface to manage products, maintain inventory records, monitor stock levels and generate product reports.

The application supports complete CRUD operations (Create, Read, Update and Delete) along with inventory statistics and report generation.

---

## Screenshots

### 1. Dashboard

Displays inventory statistics, including total products, total stock, low-stock products and inventory value.

![Dashboard](screenshots/s1.png)

### 2. Add Product

Allows users to add new products by entering product name, category, price and quantity.

![Add Product](screenshots/s2.png)

### 3. Update Product

Allows users to search for an existing product using its Product ID and update its details.

![Update Product](screenshots/s3.png)

### 4. View Products

Displays the available products and their details in a structured table.

![View Products](screenshots/s4.png)

### 5. Delete Product

Allows users to search for a product using its ID and remove it from the inventory.

![Delete Product](screenshots/s5.png)

### 6. Reports

Provides options to filter products by minimum price and category and view products with the highest stock.

![Reports](screenshots/s6.png)

---

## Features

- **Dashboard:** Displays total products, total stock, low-stock products and inventory value.
- **Add Product:** Add new products to the inventory.
- **Update Product:** Modify existing product information.
- **View Products:** Retrieve and display all available products.
- **Delete Product:** Remove products using their Product ID.
- **Automatic Product ID:** Retrieves the next available Product ID from MySQL.
- **Low Stock Monitoring:** Identifies products with a quantity of 5 or less.
- **Price-Based Filtering:** Retrieve products based on minimum price.
- **Category-Based Filtering:** Filter products by category.
- **Top Stock Products:** Retrieve products with the highest stock quantity.
- **Input Validation:** Validates product details before saving.
- **Exception Handling:** Handles invalid inputs and product-not-found errors.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot 4.0.9 | Backend framework |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| MySQL 8.0 | Database management |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive UI components |
| Maven | Project build and dependency management |

---

## Project Architecture

The application follows a layered architecture.

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and API endpoints |
| Service | Contains business logic |
| Repository | Performs database operations |
| Entity | Represents database tables |
| DTO | Transfers product data between application layers |
| Exception | Handles application errors |
| Frontend | Provides the user interface |

### Application Flow

```text
User Interface
      |
      v
Spring Boot Controller
      |
      v
Service Layer
      |
      v
Repository Layer
      |
      v
MySQL Database
```

---

## Database Design

**Database Name:** `product_management_db`

**Table Name:** `Products`

| Column | Data Type | Description |
|---|---|---|
| ProductID | INT | Primary key, auto-increment |
| ProductName | VARCHAR(100) | Name of the product |
| Category | VARCHAR(50) | Product category |
| Price | DECIMAL(10,2) | Product price |
| Quantity | INT | Available stock quantity |

### Create Database

```sql
CREATE DATABASE product_management_db;
```

### Create Products Table

```sql
USE product_management_db;

CREATE TABLE Products (
    ProductID INT AUTO_INCREMENT PRIMARY KEY,
    ProductName VARCHAR(100) NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Quantity INT NOT NULL
);
```

---

## REST API Endpoints

**Base URL:** `/api/v1/products`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all products |
| GET | `/next-id` | Retrieve the next available Product ID |
| GET | `/{productId}` | Retrieve a product by ID |
| POST | `/` | Add a new product |
| PUT | `/{productId}` | Update an existing product |
| DELETE | `/{productId}` | Delete a product |
| GET | `/reports/price?minPrice=1000` | Filter products by minimum price |
| GET | `/reports/category?category=Electronics` | Filter products by category |
| GET | `/reports/top-stock?limit=5` | Retrieve products with the highest stock |

---

## How to Run the Project Locally

### Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK) 21
- MySQL Server 8.0
- MySQL Workbench (optional)
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Samruddhi9912/product-management-system.git
```

### Step 2: Open the Project

```bash
cd product-management-system
```

### Step 3: Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE product_management_db;
```

Create the `Products` table using the SQL statement provided in the Database Design section.

### Step 4: Configure Database Credentials

Open:

`src/main/resources/application.properties`

Configure your MySQL username and password using environment variables.

The project uses the following configuration:

```properties
spring.application.name=productmanagement

spring.datasource.url=jdbc:mysql://localhost:3306/product_management_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.open-in-view=false
```

Set your MySQL password in Windows Command Prompt:

```cmd
set DB_PASSWORD=your_mysql_password
```

Replace `your_mysql_password` with your actual MySQL password.

### Step 5: Build the Project

```cmd
mvnw.cmd clean package -DskipTests
```

### Step 6: Run the Application

```cmd
java -jar target\productmanagement-0.0.1-SNAPSHOT.jar
```

### Step 7: Access the Application

Open your browser and visit:

```text
http://localhost:8080/
```

The ProductDesk dashboard will be displayed.

---

## Future Enhancements

- User authentication and role-based access control.
- Export inventory reports in PDF and Excel formats.
- Advanced product search and filtering.
- Improved inventory analytics and visualizations.
- Cloud-based database and application hosting.

---

## Author

**Samruddhi K S**

USN: 4AL24CS176

Computer Science and Engineering

GitHub: [Samruddhi9912](https://github.com/Samruddhi9912)

**Project Repository:** [Product Management System](https://github.com/Samruddhi9912/product-management-system)

---

## Live Demo

**ProductDesk Website:** [Open Application](https://product-management-system-static.vercel.app/)

**Frontend:** https://product-management-system-static.vercel.app/

**Backend API:** https://productdesk-backend.onrender.com/api/v1/products


*ProductDesk – Simplifying Product and Inventory Management.*