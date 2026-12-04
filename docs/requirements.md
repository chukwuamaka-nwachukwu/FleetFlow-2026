# FleetFlow – Software Requirements Document

## 1. Project Overview

FleetFlow is a cross-platform Fleet Management System designed to help organisations manage their vehicles, drivers, shipments and delivery operations efficiently.

The platform will provide a centralised system where administrators can manage fleet resources, assign drivers and vehicles to shipments, monitor delivery progress and generate operational reports.

FleetFlow will support Android, iOS and Web platforms.

## 2. Project Objectives

The main objectives of FleetFlow are to:

- Simplify vehicle and driver management.
- Improve shipment and delivery management.
- Make vehicle and driver assignments more efficient.
- Prevent double assignments and scheduling conflicts.
- Monitor shipment progress and delivery statuses.
- Improve visibility into fleet operations.
- Provide useful reports for decision-making.

## 3. Target Users

The system is intended for:

### 3.1 Administrator
- Manage vehicles and drivers.
- View all shipments and assignments.
- Monitor fleet activities.
- Access reports and system statistics.
- Manage user accounts and permissions.

### 3.2 Fleet Manager
- Monitor vehicle availability.
- Manage driver assignments.
- Create and manage shipments.
- Monitor delivery progress.
- Manage vehicle maintenance records.

### 3.3 Driver
- View assigned deliveries.
- Access pickup and delivery information.
- Update shipment statuses.
- View delivery instructions.

## 4. Functional Requirements

### 4.1 Authentication and User Management
- The system shall allow authorised users to log in.
- The system shall support role-based access.
- The system shall restrict access to features based on user roles.
- Users shall be able to log out securely.

### 4.2 Dashboard
- The system shall display total registered vehicles.
- The system shall display available and assigned vehicles.
- The system shall display registered drivers.
- The system shall display pending, active and completed shipments.
- The system shall provide an overview of fleet activities.

### 4.3 Vehicle Management
- Administrators and authorised fleet managers shall be able to register vehicles.
- Users shall be able to view vehicle details.
- Users shall be able to update vehicle information.
- Users shall be able to monitor vehicle status.
- The system shall support vehicle maintenance records.

Vehicle statuses shall include:
- Available
- In Use
- Under Maintenance

### 4.4 Driver Management
- Authorised users shall be able to register drivers.
- Users shall be able to view and update driver profiles.
- The system shall store driver contact and licence information.
- The system shall monitor driver availability.
- The system shall display current driver assignments.

### 4.5 Shipment Management
- Authorised users shall be able to create shipments.
- The system shall record shipment details.
- Shipment information shall include pickup location, destination, recipient details, goods description and delivery date.
- Users shall be able to view and update shipment information.
- The system shall maintain shipment status history.

Shipment statuses shall include:
- Pending
- Assigned
- Picked Up
- In Transit
- Delayed
- Delivered
- Cancelled

### 4.6 Vehicle and Driver Assignment
- Authorised users shall be able to assign available vehicles and drivers to shipments.
- The system shall prevent a vehicle from being assigned to multiple active shipments at the same time.
- The system shall prevent a driver from receiving conflicting active assignments.
- The system shall update vehicle and driver availability after assignment.

### 4.7 Shipment Tracking
- Users shall be able to view shipment progress.
- Drivers shall be able to update delivery statuses.
- The system shall display shipment locations and routes where supported.
- The system shall maintain tracking updates.
- For the initial demonstration, simulated location updates may be used instead of physical GPS hardware.

### 4.8 Maintenance Management
- Authorised users shall be able to record vehicle maintenance activities.
- The system shall store maintenance dates and descriptions.
- Vehicles under maintenance shall not be available for new assignments.

### 4.9 Reports and Notifications
- The system shall provide delivery reports.
- Users shall be able to view completed and delayed shipments.
- The system shall provide vehicle and driver activity summaries.
- The system shall display important operational alerts.

## 5. Non-Functional Requirements

### 5.1 Performance
- The application should load screens efficiently.
- API requests should return responses within reasonable time.
- The system should handle multiple users accessing the application.

### 5.2 Security
- User authentication shall be implemented.
- Passwords shall not be stored as plain text.
- Role-based permissions shall be enforced by the backend.
- Sensitive information shall be protected.

### 5.3 Usability
- The application shall have a clean and professional interface.
- Navigation shall be simple and consistent.
- The interface shall adapt to mobile and desktop screen sizes.
- Error messages and loading indicators shall be provided.

### 5.4 Reliability
- The system shall validate user input.
- The system shall prevent conflicting vehicle and driver assignments.
- The system shall handle failed API requests appropriately.
- Important shipment updates shall be stored in the database.

### 5.5 Compatibility
- The application shall support Android devices.
- The application shall support iOS devices.
- The application shall provide a web interface.

## 6. Technology Requirements

| Component | Technology |
|---|---|
| Mobile Frontend | React Native |
| Development Framework | Expo |
| Web Interface | React Native Web |
| Backend | Java with Spring Boot |
| Database | PostgreSQL |
| API Communication | REST API |
| Version Control | Git and GitHub |

## 7. System Architecture

FleetFlow shall use a frontend-backend architecture.

**Frontend:**
The React Native and Expo application will provide the user interface for mobile and web users.

**Backend:**
Spring Boot will handle authentication, business logic, data validation, shipment processing and API requests.

**Database:**
PostgreSQL will store users, vehicles, drivers, shipments, assignments, maintenance records and tracking information.

The frontend and backend will communicate through REST APIs.

## 8. Deployment Requirements

For the initial project demonstration:

- The backend shall run locally on a laptop.
- PostgreSQL shall run locally.
- Mobile devices and the web frontend shall connect to the backend through the same local network.
- The frontend shall support Android, iOS and web access.
- The system shall be demonstrable without requiring paid cloud hosting.

## 9. Project Constraints

- The project is being developed by a team of three.
- Development time and available resources are limited.
- Initial backend demonstrations will use local hosting.
- Real GPS hardware integration is not required for the initial demonstration.
- Some advanced features may be implemented as future improvements.

## 10. Expected Deliverables

The project is expected to deliver:

1. A functional cross-platform FleetFlow frontend.
2. A Spring Boot backend application.
3. A PostgreSQL database.
4. User authentication and role-based access.
5. Vehicle and driver management.
6. Shipment creation and management.
7. Vehicle and driver assignment functionality.
8. Shipment tracking and status updates.
9. Operational reports and alerts.
10. Project documentation and demonstration.

## 11. Future Enhancements

Possible future improvements include:

- Live GPS tracking.
- Advanced route optimisation.
- Automated maintenance reminders.
- Push notifications.
- Fuel consumption monitoring.
- Advanced analytics.
- Cloud deployment.

## 12. Project Status

**Current Status:** In Development

The frontend and backend are being developed collaboratively, with integration and testing planned as the individual modules become available.
