# WanderLuxe - Trip Tour Package Booking System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Java](https://img.shields.io/badge/Java-1.8-orange)](https://www.java.com/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7.18-brightgreen)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0.33-blue)](https://www.mysql.com/)

A comprehensive full-stack web application for booking tour packages, built with Spring Boot backend and React frontend. Users can browse, search, book, and review tour packages, while administrators can manage packages and bookings.

## 🌟 Features

### For Users
- **Browse Tour Packages**: View all available tour packages with detailed information
- **Search & Filter**: Find packages by destination, category, and price range
- **User Authentication**: Secure login and registration with JWT tokens
- **Booking Management**: Book packages, view booking history, and cancel bookings
- **Wishlist**: Save favorite packages for later
- **Reviews & Ratings**: Leave reviews and ratings for booked packages
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

### For Administrators
- **Package Management**: Add, update, and delete tour packages
- **Booking Oversight**: View and manage all user bookings
- **User Management**: Monitor user accounts and activities
- **Analytics**: View system statistics and revenue reports

## 🏗️ Architecture

The application follows a microservices-inspired architecture with separate frontend and backend services.

### Backend Architecture
- **Spring Boot**: RESTful API server
- **Spring Security**: Authentication and authorization with JWT
- **Spring Data JPA**: Database operations with Hibernate
- **MySQL**: Relational database for data persistence
- **Maven**: Dependency management and build tool

### Frontend Architecture
- **React 18**: Modern JavaScript library for UI
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth transitions

## 📊 System Diagrams

### Class Diagram
```mermaid
classDiagram
    class User {
        -String id
        -String name
        -String email
        -String password
        -String phone
        -String profileImage
        -Role role
        -LocalDateTime createdAt
    }

    class TourPackage {
        -String id
        -String title
        -String destination
        -Double price
        -Integer duration
        -String category
        -Double rating
        -Integer availableSlots
    }

    class Booking {
        -String id
        -String userId
        -String packageId
        -LocalDate travelDate
        -Integer travelers
        -Double totalPrice
        -String bookingStatus
    }

    class Review {
        -String id
        -String userId
        -String packageId
        -Integer rating
        -String comment
    }

    User "1" --> "*" Booking : makes
    User "1" --> "*" Review : writes
    TourPackage "1" --> "*" Booking : contains
    TourPackage "1" --> "*" Review : has
```

### Booking Flow Sequence Diagram
```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant BookingController
    participant BookingService
    participant PackageRepository
    participant BookingRepository

    User->>Frontend: Selects package & dates
    Frontend->>BookingController: POST /api/bookings
    BookingController->>BookingService: createBooking(bookingDto)
    BookingService->>PackageRepository: getPackageById()
    PackageRepository-->>BookingService: Package Details
    BookingService->>BookingService: Check availableSlots >= travelers
    BookingService->>PackageRepository: reserve slots (update)
    BookingService->>BookingRepository: save(new Booking)
    BookingRepository-->>BookingService: saved Booking
    BookingService-->>BookingController: 200 OK (Booking)
    BookingController-->>Frontend: Success Response
    Frontend-->>User: Show Booking Confirmation
```

## 🚀 Installation & Setup

### Prerequisites
- **Java 8** or higher
- **Maven 3.6+**
- **Node.js 16+** and **npm**
- **MySQL 8.0+**
- **Git**

### Database Setup
1. Install MySQL Server
2. Create a database named `tour_booking_db`
3. Update database credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   The backend server will start on `http://localhost:5000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

### Quick Start (Windows)
Run the provided `run.bat` file to start both servers simultaneously:
```bash
run.bat
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Packages
- `GET /api/packages` - Get all packages (with optional filters)
- `GET /api/packages/{id}` - Get package by ID
- `POST /api/packages` - Create new package (Admin only)
- `PUT /api/packages/{id}` - Update package (Admin only)
- `DELETE /api/packages/{id}` - Delete package (Admin only)

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/{id}/cancel` - Cancel booking
- `GET /api/bookings/admin` - Get all bookings (Admin only)

### Reviews
- `GET /api/reviews/package/{packageId}` - Get reviews for a package
- `POST /api/reviews` - Create new review
- `PUT /api/reviews/{id}` - Update review
- `DELETE /api/reviews/{id}` - Delete review

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist` - Add package to wishlist
- `DELETE /api/wishlist/{id}` - Remove from wishlist

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/admin` - Get all users (Admin only)

## 🗂️ Project Structure

```
wanderluxe/
├── backend/
│   ├── src/main/java/com/tours/booking/
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                 # Data transfer objects
│   │   ├── exception/           # Exception handlers
│   │   ├── model/               # JPA entities
│   │   ├── repository/          # Data repositories
│   │   ├── security/            # Security configuration
│   │   └── service/             # Business logic
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API service functions
│   │   └── utils/               # Utility functions
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── docs/
│   └── diagrams.md              # System diagrams
├── download_images.js           # Image download script
├── run.bat                      # Windows launcher script
└── README.md
```

## 🛠️ Technologies Used

### Backend
- **Java 8**
- **Spring Boot 2.7.18**
- **Spring Security**
- **JWT (JSON Web Tokens)**
- **Spring Data JPA**
- **Hibernate**
- **MySQL 8.0.33**
- **Maven**
- **Lombok**

### Frontend
- **React 18.2.0**
- **Vite 4.4.5**
- **React Router DOM 6.18.0**
- **Axios 1.6.0**
- **Tailwind CSS 3.3.5**
- **Framer Motion 10.16.4**
- **Lucide React** (Icons)
- **React Hot Toast** (Notifications)

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🔧 Configuration

### Environment Variables
The application uses the following configuration (in `application.properties`):

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/tour_booking_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=your_password

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Server Configuration
server.port=5000

# JWT Configuration
jwt.secret=your_jwt_secret_key
jwt.expirationMs=86400000
```

### JWT Secret
Generate a secure JWT secret key:
```bash
openssl rand -hex 32
```

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
   ```bash
   cd backend
   mvn clean package
   ```
2. Run the JAR:
   ```bash
   java -jar target/booking-0.0.1-SNAPSHOT.jar
   ```

### Frontend Deployment
1. Build for production:
   ```bash
   cd frontend
   npm run build
   ```
2. Serve the `dist` folder using any static server (nginx, Apache, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow Java naming conventions
- Write comprehensive unit tests
- Update documentation for new features
- Ensure code passes linting checks

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Prajwal** - *Initial work* - [prajwal-2201](https://github.com/prajwal-2201)

## 🙏 Acknowledgments

- Spring Boot community
- React ecosystem
- Open source contributors
- Travel and tourism industry inspiration

## 📞 Support

For support, email prajwal@example.com or create an issue in the repository.

---

**Happy Traveling with WanderLuxe! ✈️**