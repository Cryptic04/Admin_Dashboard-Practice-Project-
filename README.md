# User Management System

A full-stack User Management System built using **ASP.NET Core Web API, React, and SQL Server**. The application provides secure user authentication, role-based authorization, and administrative user management functionality.

## Features

### Authentication and Security
- User authentication using JWT (JSON Web Tokens).
- Secure password hashing using ASP.NET Core Identity.
- Role-based authorization (Admin and Member).
- Protected API endpoints.
- Temporary passwords for newly created users.
- Mandatory password change for users with temporary passwords.
- Change password functionality.
- Secure configuration using Visual Studio User Secrets.

### User Management
- Create new users.
- Update existing user details.
- Delete users.
- Retrieve registered users.
- Search users by name, email, or role.
- Assign user roles.
- Automatically generate temporary passwords for newly created users.

## Technologies Used

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- ASP.NET Core Identity
- Entity Framework Core
- Microsoft SQL Server
- JWT Authentication

### Frontend
- React
- JavaScript
- Vite
- Axios
- CSS

### Development Tools
- Visual Studio
- Git and GitHub
- Swagger / OpenAPI

## Project Structure

```text
Admin_Dashboard(Practice Project)/
│
├── UserManagement/                 # ASP.NET Core backend
│   ├── Controllers/
│   ├── Data/
│   ├── DTOs/
│   ├── Migrations/
│   ├── Models/
│   ├── Services/
│   ├── Program.cs
│   ├── appsettings.json
│   └── UserManagement.csproj
│
├── src/                            # React frontend
│   ├── components/
│   ├── context/
│   └── services/
│
├── public/
├── docs/
│   └── screenshots/
│
├── admin_dashboard.slnx             # Visual Studio solution
├── package.json
├── package-lock.json
├── vite.config.js
├── .env.example
├── .gitignore
├── README.md
└── CHANGELOG.md
```

The Visual Studio solution contains both the React frontend and ASP.NET Core backend projects.

## Prerequisites

Make sure the following are installed:

- Visual Studio with the ASP.NET and web development workload.
- .NET 10 SDK.
- Node.js and npm.
- Microsoft SQL Server.
- Git.

## Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
cd Admin_Dashboard
```

Replace the repository URL with your actual GitHub repository URL. The directory name may differ depending on the name you give the repository.

## Backend Setup

### 2. Configure SQL Server

The application uses Microsoft SQL Server with Entity Framework Core.

Create or identify a SQL Server instance and prepare a database connection string.

The connection string is configured through Visual Studio User Secrets instead of being stored in the repository.

### 3. Configure Visual Studio User Secrets

Navigate to the backend project directory:

```bash
cd UserManagement
```

The project already has a `UserSecretsId`. If you are setting it up in a different environment and the ID is missing, initialize User Secrets:

```bash
dotnet user-secrets init
```

Configure your SQL Server connection string:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_SQL_SERVER_CONNECTION_STRING"
```

Configure the JWT signing key:

```bash
dotnet user-secrets set "Jwt:Key" "YOUR_BASE64_ENCODED_SECRET"
```

Configure the initial administrator account:

```bash
dotnet user-secrets set "AdminBootstrap:FullName" "System Administrator"
dotnet user-secrets set "AdminBootstrap:Email" "admin@example.com"
dotnet user-secrets set "AdminBootstrap:Password" "YOUR_STRONG_PASSWORD"
```

#### Generating a JWT Secret

On Windows PowerShell, generate a secure 256-bit key:

```powershell
[Convert]::ToBase64String(
    [Security.Cryptography.RandomNumberGenerator]::GetBytes(32)
)
```

Use the generated value for `Jwt:Key`.

**Important:** Keep your User Secrets private. Never commit JWT signing keys, administrator passwords, database credentials, or other sensitive configuration to GitHub.

### 4. Apply Database Migrations

Make sure the Entity Framework Core CLI tool is installed:

```bash
dotnet tool install --global dotnet-ef
```

If it is already installed, you do not need to install it again.

Apply the existing migrations:

```bash
dotnet ef database update
```

This creates or updates the database using the existing Entity Framework Core migrations.

### 5. Run the Backend

From the `UserManagement` directory:

```bash
dotnet restore
dotnet build
dotnet run
```

Alternatively, open `admin_dashboard.slnx` in Visual Studio and run the ASP.NET Core backend project.

The API is configured to run at:

```text
https://localhost:7296
```

Swagger/OpenAPI documentation is available when the backend is running in the Development environment.

## Frontend Setup

### 6. Configure Environment Variables

Navigate back to the repository root:

```bash
cd ..
```

Create a `.env` file in the React frontend root directory.

Copy the contents of `.env.example` and configure the API URL:

```env
VITE_API_URL=https://localhost:7296/api
```

Adjust the URL if your backend uses a different address.

### 7. Install Dependencies

From the React frontend root directory:

```bash
npm install
```

### 8. Run the React Application

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

Ensure the frontend origin matches the CORS configuration in the backend.

## Running Both Applications

The frontend and backend run as separate applications.

1. Start the ASP.NET Core backend.
2. Start the React development server.
3. Open the React application in your browser.
4. The frontend communicates with the backend through HTTP API requests using Axios.

## API Documentation

The backend exposes RESTful API endpoints for authentication and user management.

API documentation can be explored through Swagger/OpenAPI when the backend is running in the Development environment.

Main API functionality includes:

| Area | Functionality |
|---|---|
| Authentication | User login |
| Authentication | Change password |
| User Management | Retrieve users |
| User Management | Create users |
| User Management | Update users |
| User Management | Delete users |

## Application Screenshots

Screenshots demonstrating the application's functionality will be available here.

### Login Page

![Login Page](docs/screenshots/login.png)

### User Dashboard

![User Dashboard](docs/screenshots/dashboard.png)

### Create User

![Create User](docs/screenshots/create-user.png)

### Edit User

![Edit User](docs/screenshots/edit-user.png)

### Change Password

![Change Password](docs/screenshots/change-password.png)

### Search Users

![Search Users](docs/screenshots/search-users.png)

## Security

The application implements several security measures:

- Passwords are hashed using ASP.NET Core Identity.
- JWT authentication protects API endpoints.
- Role-based authorization restricts administrative functionality.
- Users with temporary passwords must change their passwords.
- Sensitive configuration is stored using Visual Studio User Secrets.
- Environment files and build artifacts are excluded through `.gitignore`.

## Future Improvements

Potential improvements include:

- Automated unit and integration testing.
- Improved API documentation.
- Pagination for large user datasets.
- Deployment to a cloud hosting environment.

## License

No license has currently been specified for this project.

This project is available for educational and portfolio purposes.
