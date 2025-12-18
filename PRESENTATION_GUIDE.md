# PowerPoint Presentation Guide & Answers

## 📊 PowerPoint Structure (10-15 slides)

### Slide 1: Title Slide
**Content:**
- **Title**: "Online Flower Shopping System"
- **Subtitle**: "A Web-Based E-Commerce Solution for Flower Delivery"
- **Your Name & Student ID**
- **Course**: Best Programming Practices and Design
- **Date**

---

### Slide 2: Problem Statement (Requirement 1)
**Title**: "Real-Life Problem Addressed"

**Content:**
- **Problem**: 
  - Customers in Kigali need a convenient way to order flowers online
  - Current limitations: Must visit physical shops, limited delivery options, no online payment integration
  - Need for scheduled delivery dates and Mobile Money payment

- **Target Users**:
  - **Primary**: Customers who want to order flowers online
  - **Secondary**: Florists/shop owners managing orders

- **Solution**: Web-based platform allowing customers to browse, order, schedule delivery, and pay via Mobile Money

---

### Slide 3: Software Design Approach
**Title**: "Software Design Methodology"

**Content:**
- **Approach Used**: **Layered Architecture (3-Tier Architecture)**
  - **Presentation Layer**: React frontend (user interface)
  - **Business Logic Layer**: Express.js API (order processing, validation)
  - **Data Layer**: In-memory storage (upgradeable to database)

- **Design Principles Applied**:
  - Separation of Concerns
  - Single Responsibility Principle
  - Dependency Injection (Repository Pattern)

---

### Slide 4: Activity Diagram
**Title**: "Customer Order Flow - Activity Diagram"

**Visual**: Draw or use tool to create activity diagram showing:
```
[Start] → [Browse Flowers] → [Add to Cart] → [View Cart]
→ [Proceed to Checkout] → [Fill Delivery Details] → [Enter MoMo Payment]
→ [Place Order] → [Order Confirmation] → [Redirect to Home] → [End]
```

**Explanation**:
- Shows complete user journey from browsing to order completion
- Includes decision points (cart empty? → Browse Flowers)
- Shows parallel activities (validation, payment processing)

---

### Slide 5: Data Flow Diagram (DFD Level 1)
**Title**: "System Data Flow"

**Visual**: DFD showing:
```
Customer → [Frontend UI] → [API Gateway] → [Order Service]
                                    ↓
                            [Validation Service]
                                    ↓
                            [Repository Layer] → [Data Storage]
                                    ↓
                            [Response] → Customer
```

**External Entities**: Customer, Payment Gateway (MoMo)
**Processes**: Order Processing, Validation, Payment Processing
**Data Stores**: Orders Database, Product Catalog

---

### Slide 6: Sequence Diagram
**Title**: "Place Order Sequence"

**Visual**: Sequence diagram showing interactions:
```
Customer → Frontend → API Controller → Order Service → Repository → Database
                ↓           ↓              ↓              ↓
                ← Response ← Validation ← Order ID ← Save Order
```

**Actors**: Customer, Frontend, Backend API, Database
**Messages**: HTTP POST request, validation, order creation, response

---

### Slide 7: Programming Language & Technology Stack
**Title**: "Technology Choices"

**Content:**
- **Frontend**: 
  - **React 18** (UI framework)
  - **TypeScript** (type safety)
  - **Vite** (build tool)

- **Backend**:
  - **Node.js** (runtime)
  - **Express.js** (web framework)
  - **TypeScript** (type safety)

- **Why These Choices**:
  - TypeScript provides type safety and reduces errors
  - React is modern, component-based, and widely used
  - Node.js allows JavaScript on both frontend and backend
  - Express.js is lightweight and flexible

---

### Slide 8: Best Programming Practices
**Title**: "Coding Standards & Best Practices"

**Content:**
- **Code Organization**:
  - ✅ Separated into layers: Routes → Controllers → Services → Repositories
  - ✅ Each file has single responsibility
  - ✅ Clear folder structure (`src/routes`, `src/controllers`, etc.)

- **Code Quality**:
  - ✅ **ESLint** configured for code linting
  - ✅ **TypeScript** for type safety
  - ✅ **Zod** for runtime validation
  - ✅ Consistent naming conventions (camelCase for variables, PascalCase for types)

- **Error Handling**:
  - ✅ Centralized error handler middleware
  - ✅ Proper HTTP status codes (200, 201, 400, 500)
  - ✅ User-friendly error messages

- **Documentation**:
  - ✅ Code comments where needed
  - ✅ README files with setup instructions
  - ✅ Type definitions for all data structures

---

### Slide 9: Version Control System
**Title**: "Version Control with Git & GitHub"

**Content:**
- **VCS Used**: **Git** with **GitHub**

- **Configuration**:
  - ✅ `.gitignore` file to exclude node_modules, dist, .env files
  - ✅ Repository structure organized
  - ✅ Ready for commit and push

- **Best Practices Applied**:
  - Feature-based branching (can use: `main`, `develop`, `feature/checkout`)
  - Meaningful commit messages
  - Regular commits for each feature

- **Integration**:
  - Repository can be connected to GitHub
  - Can track issues and project management
  - Enables collaboration and version history

**Note**: Show your GitHub repository URL if you've pushed it

---

### Slide 10: Design Pattern Implementation
**Title**: "Repository Pattern"

**Content:**
- **Pattern Used**: **Repository Pattern**

- **Implementation**:
  ```typescript
  // Repository abstracts data access
  class OrderRepository {
    async findAll(): Promise<Order[]>
    async save(order: Order): Promise<void>
  }
  
  // Service uses repository, not direct database
  class OrderService {
    constructor(private repository: OrderRepository) {}
    async create(input: OrderInput): Promise<Order>
  }
  ```

- **Benefits**:
  - ✅ Separation of concerns (business logic vs data access)
  - ✅ Easy to switch from in-memory to database
  - ✅ Testable (can mock repository)
  - ✅ Maintainable (changes to storage don't affect business logic)

- **Location in Code**: `backend/src/repositories/orderRepository.ts`

---

### Slide 11: Testing Plan
**Title**: "Testing Strategy"

**Content:**
- **Unit Testing**:
  - ✅ Jest framework configured
  - ✅ Test file: `backend/tests/orderService.test.ts`
  - ✅ Tests order creation, validation, ID generation

- **Integration Testing**:
  - ✅ API endpoint testing (POST /api/orders)
  - ✅ Health check endpoint (GET /api/health)
  - ✅ Error handling tests (400 for invalid data)

- **Manual Testing Checklist**:
  - ✅ Browse flowers → Add to cart
  - ✅ Checkout form validation
  - ✅ Order creation with MoMo payment
  - ✅ Error handling (empty cart, invalid data)

- **Test Coverage**:
  - Order service logic tested
  - API endpoints tested manually
  - Frontend components tested in browser

---

### Slide 12: Dockerization
**Title**: "Containerization with Docker"

**Content:**
- **Docker Files Created**:
  - ✅ `backend/Dockerfile` - Backend API container
  - ✅ `frontend/Dockerfile` - Frontend React container
  - ✅ `docker-compose.yml` - Multi-container orchestration

- **Docker Compose Services**:
  ```yaml
  services:
    api:      # Backend API (port 4000)
    web:      # Frontend (port 5173)
    db:       # PostgreSQL database (port 5432)
  ```

- **Benefits**:
  - ✅ Consistent environment across machines
  - ✅ Easy deployment
  - ✅ Isolated dependencies
  - ✅ Scalable architecture

- **How to Run**:
  ```bash
  docker-compose up --build
  ```

---

### Slide 13: System Architecture Overview
**Title**: "Complete System Architecture"

**Visual**: High-level architecture diagram showing:
- Frontend (React) → Backend API (Express) → Data Storage
- Docker containers
- External services (MoMo payment)

**Components**:
- User Interface Layer
- API Gateway
- Business Logic Layer
- Data Access Layer
- Database Layer

---

### Slide 14: Key Features Implemented
**Title**: "Features & Functionality"

**Content:**
- ✅ **Flower Catalog**: 8 different bouquets with images and prices
- ✅ **Shopping Cart**: Add/remove items, quantity management
- ✅ **Checkout System**: Customer details, delivery scheduling
- ✅ **Mobile Money Integration**: MoMo payment field (default: 0791352816)
- ✅ **Order Management**: Order creation, status tracking
- ✅ **Responsive Design**: Works on different screen sizes
- ✅ **Rwandan Franc (RWF)**: Currency formatting

---

### Slide 15: Conclusion & Future Enhancements
**Title**: "Summary & Future Work"

**Content:**
- **What Was Achieved**:
  - Complete working e-commerce system
  - Clean code architecture
  - Best practices implemented
  - Dockerized application

- **Future Enhancements**:
  - Connect to real database (PostgreSQL/MySQL)
  - Real MoMo payment gateway integration
  - Admin dashboard for order management
  - Email notifications
  - Order tracking system
  - User authentication

- **Lessons Learned**:
  - Importance of clean architecture
  - Value of design patterns
  - Testing is crucial
  - Docker simplifies deployment

---

## 📝 How to Answer Questions (Based on Marking Guidelines)

### Question 1: "Explain your topic and case study"
**Answer:**
"My project is an **Online Flower Shopping System** that addresses the real-life problem of customers needing a convenient way to order flowers online in Kigali. The case study involves two main users: (1) **Customers** who want to browse flower bouquets, add items to cart, schedule delivery dates, and pay via Mobile Money, and (2) **Florists/Admins** who need to manage orders and inventory. The system solves the problem of limited online ordering options and provides a modern e-commerce experience with Mobile Money payment integration."

---

### Question 2: "What software design approach did you use?"
**Answer:**
"I used a **Layered Architecture (3-Tier Architecture)** approach:
- **Presentation Layer**: React frontend for user interface
- **Business Logic Layer**: Express.js API for order processing and validation
- **Data Access Layer**: Repository pattern for data management

I also applied **Separation of Concerns** and **Single Responsibility Principle** by organizing code into distinct layers: Routes handle HTTP requests, Controllers process requests, Services contain business logic, and Repositories manage data access. This makes the code maintainable, testable, and easy to extend."

---

### Question 3: "Why did you choose this programming language?"
**Answer:**
"I chose **TypeScript with React and Node.js** because:
1. **TypeScript** provides type safety, catching errors at compile time rather than runtime
2. **React** is a modern, component-based framework that makes UI development efficient and maintainable
3. **Node.js** allows using JavaScript on both frontend and backend, reducing context switching
4. **Express.js** is lightweight, flexible, and has excellent middleware support
5. This stack is widely used in industry, making it valuable for real-world applications

The combination provides a full-stack solution with type safety, modern tooling, and excellent developer experience."

---

### Question 4: "What best programming practices did you follow?"
**Answer:**
"I followed several best practices:

1. **Code Organization**: Separated code into layers (Routes → Controllers → Services → Repositories) with clear folder structure

2. **Code Quality Tools**: 
   - ESLint for linting
   - TypeScript for type checking
   - Prettier for code formatting

3. **Validation**: Used Zod schema validation for runtime type checking and input validation

4. **Error Handling**: Centralized error handler middleware with proper HTTP status codes

5. **Naming Conventions**: Consistent camelCase for variables, PascalCase for types/classes

6. **Documentation**: README files, code comments, and type definitions

7. **DRY Principle**: Reusable components and functions, no code duplication

8. **Single Responsibility**: Each module/class has one clear purpose"

---

### Question 5: "How did you use version control?"
**Answer:**
"I used **Git** as my version control system with **GitHub** for remote repository hosting:

1. **Configuration**: Created `.gitignore` to exclude unnecessary files (node_modules, dist, .env)

2. **Repository Structure**: Organized commits by feature (e.g., 'Add checkout form', 'Implement MoMo payment')

3. **Best Practices**:
   - Meaningful commit messages
   - Feature-based branching strategy
   - Regular commits for each completed feature

4. **Integration**: Repository is ready to be pushed to GitHub for collaboration and version tracking

This allows me to track changes, collaborate with others, and maintain a history of all code modifications."

---

### Question 6: "What design pattern did you implement?"
**Answer:**
"I implemented the **Repository Pattern** in my application:

**What it is**: The Repository Pattern abstracts data access logic, separating business logic from data storage.

**Where I used it**: In `backend/src/repositories/orderRepository.ts`, I created an `OrderRepository` class that handles all database operations (save, findAll).

**Benefits**:
- **Separation of Concerns**: Business logic (in Service layer) doesn't know about storage details
- **Testability**: Can easily mock the repository for testing
- **Flexibility**: Can switch from in-memory storage to database without changing business logic
- **Maintainability**: Changes to storage implementation don't affect other layers

**Example**: The `OrderService` uses `OrderRepository` to save orders, but doesn't know if data is stored in memory or a database."

---

### Question 7: "Describe your testing plan"
**Answer:**
"My testing plan includes three levels:

1. **Unit Testing**:
   - Used **Jest** framework
   - Test file: `backend/tests/orderService.test.ts`
   - Tests order creation, ID generation, status assignment
   - Tests validation logic

2. **Integration Testing**:
   - Tested API endpoints (POST /api/orders, GET /api/orders, GET /api/health)
   - Tested error handling (400 for invalid data, 500 for server errors)
   - Verified CORS configuration

3. **Manual Testing**:
   - Tested complete user flow: Browse → Add to cart → Checkout → Place order
   - Tested form validation (empty fields, invalid dates)
   - Tested MoMo payment field
   - Tested error messages and success notifications

**Test Cases Covered**:
- ✅ Valid order creation
- ✅ Invalid order rejection
- ✅ Empty cart handling
- ✅ API connectivity
- ✅ Frontend-backend integration"

---

### Question 8: "How did you dockerize your application?"
**Answer:**
"I dockerized my application using Docker and Docker Compose:

1. **Dockerfiles Created**:
   - `backend/Dockerfile`: Multi-stage build for Node.js API
   - `frontend/Dockerfile`: Build and serve React application

2. **Docker Compose Configuration**:
   - Created `docker-compose.yml` with three services:
     - `api`: Backend API service (port 4000)
     - `web`: Frontend web service (port 5173)
     - `db`: PostgreSQL database service (port 5432)

3. **Benefits**:
   - **Consistency**: Same environment on any machine
   - **Isolation**: Each service runs in its own container
   - **Easy Deployment**: One command (`docker-compose up`) runs everything
   - **Scalability**: Can easily scale services independently

4. **How to Run**:
   ```bash
   docker-compose up --build
   ```

This ensures the application runs consistently across development, testing, and production environments."

---

## 🎯 Presentation Tips

1. **Keep slides concise**: 5-7 bullet points per slide maximum
2. **Use visuals**: Diagrams, screenshots, code snippets
3. **Practice timing**: 10-15 minutes for presentation
4. **Be ready for questions**: Know your code structure
5. **Show live demo**: If possible, demonstrate the working application
6. **Highlight key achievements**: Clean code, design patterns, testing

---

## 📋 Checklist Before Presentation

- [ ] All 8 requirements addressed in slides
- [ ] Diagrams created (Activity, DFD, Sequence)
- [ ] Code is clean and well-organized
- [ ] Tests are written and passing
- [ ] Docker files are ready
- [ ] GitHub repository is set up (if required)
- [ ] Application runs successfully
- [ ] README files are complete
- [ ] Presentation is practiced

---

Good luck with your presentation! 🎉


