# CantinaUPT

CantinaUPT is a web app for the canteen of Politehnica University of Timișoara. Students see the menu with prices and portions left, then reserve their food online. The canteen staff manage the menu from the same website.

![Reserving from the daily menu](docs/images/menu.png)

This repository contains both parts of the project: the React website in the main folder and the C# API in `backend/`. The API was moved here from its original repository, **[CANTINA_UPT_API](https://github.com/AD-Costut/CANTINA_UPT_API)**.

**[Try the online demo](https://cantinaupt-4ef94.web.app/)**. It uses sample data. Log in as `student@student.upt.ro`, `admin@upt.ro` or `vizitator@example.com`, with any password.

## Features

- **Two menus:** a daily menu and a standard menu, with a picture, description, price and stock for each dish.
- **Online reservations:** choose the dishes and press **Rezervă!**. The stock goes down and a confirmation email lists the order and the total price.
- **Two prices:** UPT accounts get the lower price. Other visitors see a price that is 20% higher and can't reserve.
- **Menu management:** admins add, edit and delete dishes, and change their pictures.
- **Schedule and contact:** opening hours, address and map.

## Who can do what

| | UPT account | Other account | Admin |
|---|---|---|---|
| See both menus | Yes | Yes | Yes |
| Price | UPT price | UPT price + 20% | Sees both |
| Reserve food | Yes | No | No |
| Manage the menu | No | No | Yes |

A UPT account is one with an `upt.ro` email address, including subdomains such as `student.upt.ro`.

## Screenshots

<table>
  <tr>
    <th width="50%">Login</th>
    <th width="50%">Welcome page</th>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/login.png" alt="Login" width="100%"></td>
    <td width="50%"><img src="docs/images/welcome.png" alt="Welcome page" width="100%"></td>
  </tr>
  <tr>
    <th width="50%">Daily menu</th>
    <th width="50%">Standard menu</th>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/menu.png" alt="Daily menu" width="100%"></td>
    <td width="50%"><img src="docs/images/standard-menu.png" alt="Standard menu" width="100%"></td>
  </tr>
  <tr>
    <th width="50%">Admin menu</th>
    <th width="50%">Adding a dish</th>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/admin.png" alt="Admin menu" width="100%"></td>
    <td width="50%"><img src="docs/images/add-dish.png" alt="Adding a dish" width="100%"></td>
  </tr>
  <tr>
    <th width="50%">Visitor without a UPT account</th>
    <th width="50%">Schedule</th>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/visitor.png" alt="Visitor without a UPT account" width="100%"></td>
    <td width="50%"><img src="docs/images/schedule.png" alt="Schedule" width="100%"></td>
  </tr>
  <tr>
    <th colspan="2">Contact</th>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/images/contact.png" alt="Contact" width="50%"></td>
  </tr>
</table>

The dishes and prices are sample data. The food photos are free to use, from rawpixel, Flickr and Unsplash.

## How a reservation works

1. The website sends the IDs of the chosen dishes, together with the user's token.
2. The API lowers the stock of each dish by one portion.
3. It adds up the total, using the UPT price for `upt.ro` email addresses.
4. It emails the user the order, the total price and the pickup time.

## Built with

| Part | Technologies |
|---|---|
| Website | React 18, React Router, Bootstrap |
| API | C#, ASP.NET Core 6, Entity Framework Core |
| Database | SQL Server |
| Accounts | JWT, PBKDF2 password hashing |
| Hosting | Firebase Hosting, deployed with GitHub Actions |

## Run it locally

You need Node.js, the .NET 6 SDK and SQL Server.

```bash
git clone https://github.com/AD-Costut/CantinaUPT.git
cd CantinaUPT
```

### 1. Create the database

Create an empty database, run [`backend/SqlQueries/CreateLoginTable.sql`](backend/SqlQueries/CreateLoginTable.sql), then create the two menu tables:

```sql
CREATE TABLE DailyMenu (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX) NOT NULL,
    PriceForUPT FLOAT NOT NULL,
    PriceOutsidersUPT FLOAT NOT NULL,
    Picture VARBINARY(MAX) NULL,
    Portions INT NOT NULL
);

CREATE TABLE StandardMenu (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Title NVARCHAR(255) NOT NULL,
    Description NVARCHAR(MAX) NOT NULL,
    PriceForUPT FLOAT NOT NULL,
    PriceOutsidersUPT FLOAT NOT NULL,
    Picture VARBINARY(MAX) NULL,
    Portions INT NOT NULL
);
```

### 2. Add your settings

Create `backend/SSD_POLI_API/appsettings.Local.json`. Git ignores this file, so your passwords stay private.

```json
{
  "Jwt": { "SecretKey": "a long random text, at least 32 characters" },
  "ConnectionStrings": { "DefaultConnection": "your SQL Server connection string" },
  "Smtp": {
    "Server": "smtp.gmail.com",
    "Port": "587",
    "Username": "your email address",
    "Password": "your app password",
    "From": "your email address"
  }
}
```

### 3. Start the API

```bash
cd backend/SSD_POLI_API
dotnet dev-certs https --trust
dotnet run --project SSD_POLI_API.csproj --launch-profile SSD_POLI_API
```

The API runs at `https://localhost:7239`. To make a user an admin, set `isAdmin` to `1` for that user in the `LoginUser` table.

### 4. Start the website

In a second terminal, from the `CantinaUPT` folder:

```bash
npm install
npm start
```

The website opens at `http://localhost:3000`.

## API

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/Login` | Create an account |
| `GET` | `/api/Login` | Sign in and get a token, valid for 1 hour |
| `GET` | `/api/CheckUserIfAdmin` | Check whether the user is an admin |
| `GET` | `/api/DailyMenu` | Get the daily menu |
| `POST` | `/api/DailyMenu` | Add a dish |
| `PUT` | `/api/DailyMenu/CardMenu/{id}` | Edit a dish |
| `PUT` | `/api/DailyMenu/Picture/{id}` | Change a dish's picture |
| `DELETE` | `/api/DailyMenu/delete` | Delete the selected dishes |
| `POST` | `/Daily` | Reserve from the daily menu |
| `POST` | `/Standard` | Reserve from the standard menu |

The standard menu has the same routes under `/api/StandardMenu`. Swagger documentation is at `https://localhost:7239/swagger`.

## Project structure

```text
src/                                React website
├── logIn/, register/               Login and register pages
├── welcome/                        Home page and navigation
├── designFIles/                    Logo and photos
└── menuBar/
    ├── orar.js                     Schedule
    ├── contact.js                  Contact and map
    └── meniu/                      Menus, dish cards, admin windows and API calls

backend/                            C# API
├── SqlQueries/                     Script for the users table
└── SSD_POLI_API/
    ├── Program.cs                  Setup and settings
    ├── ApplicationDbContext.cs     Database tables
    ├── *Model.cs                   User and dish models
    └── Controllers/
        ├── LoginController.cs      Accounts and tokens
        ├── DailyMenuController.cs  Daily menu
        ├── StandardMenuController.cs  Standard menu
        └── OrderFoodMachine.cs     Reservations and emails
```
