# System Architecture & UML Diagrams

Below are the Unified Modeling Language (UML) diagrams representing the Trip Tour Package Booking System backend using Mermaid Markdown.

## 1. Class Diagram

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

## 2. Sequence Diagram (Booking Flow)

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

## 3. Use Case Diagram

```mermaid
usecaseDiagram
    actor User
    actor Admin

    usecase "Browse Packages" as UC1
    usecase "Search & Filter" as UC2
    usecase "Book Package" as UC3
    usecase "Cancel Booking" as UC4
    usecase "Leave Review" as UC5
    usecase "Manage Packages" as UC6
    usecase "Manage Bookings" as UC7
    usecase "View Revenue" as UC8

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5

    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC1
```
