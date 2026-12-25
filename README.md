# User Management System

A full-stack User Management System built with **ASP.NET Core Web API and React**. The application provides secure authentication, role-based access control and user management functionality.

## Features

- User authentication using JWT (JSON Web Tokens).
- Role-based authorization (Admin and Member).
- User creation, updating, deletion and searching.
- Secure password hashing using ASP.NET Core Identity.
- Temporary passwords for newly created users.
- Mandatory password change for users with temporary passwords.
- Change password functionality.
- Protected API endpoints.
- SQL Server database integration using Entity Framework Core.

## Technologies Used

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- ASP.NET Core Identity
- Entity Framework Core
- SQL Server
- JWT Authentication

### Frontend
- React
- JavaScript
- Vite
- Axios
- CSS

## Project Structure

```text
UserManagement/
│
├── admin_dashboard/          # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── .env.example
│   └── ...
│
├── UserManagement/           # ASP.NET Core backend
│   ├── Controllers/
│   ├── Data/
│   ├── DTOs/
│   ├── Migrations/
│   ├── Models/
│   ├── Services/
│   ├── Program.cs
│   └── appsettings.json
│
├── .gitignore
└── README.md
```

## Prerequisites

Make sure the following are installed:

- [Visual Studio](https://visualstudio.microsoft.com/) with ASP.NET and web development workload.
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).
- [Node.js and npm](https://nodejs.org/).
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads).

## Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
cd UserManagement
```

## Backend Setup

### 2. Configure SQL Server

The application uses SQL Server with Entity Framework Core.

Create a database connection string appropriate for your local SQL Server instance.

The connection string is configured through Visual Studio User Secrets rather than being stored in the repository.

### 3. Configure Visual Studio User Secrets

Open a terminal in the backend project directory:

```bash
cd UserManagement
```

If the project does not already have a `UserSecretsId`, initialize it:

```bash
dotnet user-secrets init
```

Configure the database connection string:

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

**Generating a JWT Secret**

On Windows PowerShell, generate a secure 256-bit key:

```powershell
[Convert]::ToBase64String(
    [Security.Cryptography.RandomNumberGenerator]::GetBytes(32)
)
```

Use the generated value for `Jwt:Key`.

Keep your User Secrets private. Never commit JWT keys, administrator passwords or other credentials to GitHub.

### 4. Database Migration

Apply the existing Entity Framework Core migrations:

```bash
dotnet ef database update
```

If the EF Core CLI tool is not installed:

```bash
dotnet tool install --global dotnet-ef
```

### 5. Run the Backend

From the backend project directory:

```bash
dotnet restore
dotnet build
dotnet run
```

Alternatively, open the backend project in Visual Studio and run it using HTTPS.

The API runs at:

```text
https://localhost:7296
```

Swagger documentation is available in the Development environment.

## Frontend Setup

### 6. Configure Environment Variables

Navigate to the React application:

```bash
cd admin_dashboard
```

Create a `.env` file in the frontend root directory.

Copy the contents of `.env.example` and configure the API URL:

```env
VITE_API_URL=https://localhost:7296/api
```

Adjust the URL if your backend uses a different address.

### 7. Install Dependencies

```bash
npm install
```

### 8. Run the React Application

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

Ensure the frontend origin matches the CORS configuration in the backend.

## Security

- Passwords are securely hashed using ASP.NET Core Identity.
- JWT authentication protects API endpoints.
- Role-based authorization restricts administrative functionality.
- Users with temporary passwords must change their passwords.
- Sensitive configuration is stored using Visual Studio User Secrets.
- Environment files and build artifacts are excluded through `.gitignore`.

## License

This project is available for educational and portfolio purposes.