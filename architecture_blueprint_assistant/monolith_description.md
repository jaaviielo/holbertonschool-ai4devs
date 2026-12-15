Monolithic Architecture – EcoRide
1. Architecture Overview

EcoRide uses a monolithic architecture where all backend business functionalities are developed and deployed as a single application.

The frontend applications communicate with the backend through a centralized API. The backend contains several internal modules responsible for authentication, user management, ride booking, payments, notifications, and environmental impact calculations.

All modules share a centralized PostgreSQL database.

External services are integrated through APIs for mapping, payment processing, and push notifications.

2. Architecture Components
1. Web Application

Provides a browser-based interface for passengers, drivers, and administrators. Users can manage accounts, book rides, track drivers, and access platform information.

2. Mobile Application

Provides mobile access to EcoRide through Android and iOS. It supports ride booking, GPS location sharing, real-time tracking, and push notifications.

3. Backend Monolithic Application

The central backend application receives requests from frontend clients and coordinates all business modules. It handles API requests, business logic, validation, and database operations.

All internal modules are packaged and deployed together as one application.

4. Authentication Module

Handles user registration, login, authentication, authorization, password management, and session security. It ensures that users can only access resources permitted by their roles.

5. User Management Module

Manages passenger, driver, and administrator profiles. It stores personal information, account preferences, and user activity.

6. Driver and Vehicle Module

Manages driver registration, vehicle information, vehicle types, availability, and verification. It supports electric and hybrid vehicle classification.

7. Ride Booking and Matching Module

Handles ride requests, fare estimation, driver assignment, ride acceptance, cancellations, and ride status management. It matches passengers with available drivers based on location and availability.

8. Location Tracking Module

Processes GPS coordinates and manages driver and passenger location updates. It integrates with mapping and geolocation services to support route information and real-time tracking.

9. Payment Module

Calculates final ride charges and manages payment requests, transaction records, and payment status. It communicates with an external payment gateway to process secure transactions.

10. Notification Module

Sends notifications to passengers and drivers regarding booking confirmations, ride assignments, cancellations, ride completion, and payment updates.

11. Environmental Impact Module

Calculates estimated CO2 emissions avoided through sustainable transportation choices. It provides environmental impact statistics to passengers and administrators.

12. Centralized PostgreSQL Database

Stores all application data, including users, drivers, vehicles, rides, payments, notifications, and environmental statistics.

All backend modules access the same database, allowing centralized data management and transactional consistency.

13. External Integrations

EcoRide integrates with external providers:

Maps and Geolocation API: Provides geographical information, routes, and location services.
External Payment Gateway: Processes digital payments securely.
Push Notification Provider: Delivers notifications to mobile devices.
3. Communication Flow
A passenger opens the web or mobile application.
The frontend sends an API request to the monolithic backend.
The authentication module validates the user's identity.
The ride booking module processes the ride request.
The matching module identifies an available driver.
The location module retrieves relevant geographical information.
The payment module calculates the fare and processes payment.
The notification module informs the passenger and driver.
All relevant information is stored in the centralized PostgreSQL database.
4. Advantages
Simple development and deployment process.
Easy communication between internal modules.
Centralized database management.
Lower initial infrastructure complexity.
Easier debugging and testing in smaller deployments.
Supports database transactions across business modules.
5. Disadvantages
The entire application must generally be deployed when one module changes.
Scaling individual modules independently is difficult.
A failure in a critical backend component can affect the entire application.
As the codebase grows, maintenance and development coordination become more complex.
High traffic in one functionality can increase resource consumption for the entire application.
6. Conclusion

The monolithic architecture provides a straightforward starting point for developing EcoRide.

It is suitable for the initial development phase because it reduces infrastructure complexity and allows developers to build and deploy the platform as one application.

However, as the platform expands into multiple cities and supports more concurrent users, independent scaling and deployment may become increasingly important.

These limitations will be evaluated against a microservices architecture in the next stage of the project.
