<div align="center">

<img src="docs/images/banner.svg" alt="CantinaUPT: choose dishes from the canteen menu, press Rezervă and get a confirmation email" width="100%">

<br>

![React](https://img.shields.io/badge/React-18-0AECAF?style=for-the-badge&logo=react&logoColor=white&labelColor=050560)
![C#](https://img.shields.io/badge/C%23-ASP.NET%20Core%206-0AECAF?style=for-the-badge&logo=dotnet&logoColor=white&labelColor=050560)
![SQL Server](https://img.shields.io/badge/SQL%20Server-Entity%20Framework-0AECAF?style=for-the-badge&labelColor=050560)
![JWT](https://img.shields.io/badge/JWT-accounts-0AECAF?style=for-the-badge&logo=jsonwebtokens&logoColor=white&labelColor=050560)
![Firebase](https://img.shields.io/badge/Firebase-Hosting-0AECAF?style=for-the-badge&logo=firebase&logoColor=white&labelColor=050560)

**[Try it online](https://cantinaupt-4ef94.web.app/)** · **[Three kinds of account](#three-kinds-of-account)** · **[How it works](#how-it-works)** · **[Run it locally](#run-it-locally)** · **[API](#api)**

</div>

CantinaUPT is a web app for the canteen of Politehnica University of Timișoara. Students see what is on the menu today, with prices and portions left, and reserve their food before they arrive. The canteen staff manage the menu from the same website.

## See it work

<div align="center">

<a href="https://cantinaupt-4ef94.web.app/"><img src="docs/images/demo.gif" alt="Choosing two dishes, reserving them, getting the confirmation email, opening the standard menu, then adding a dish as an admin" width="800"></a>

</div>

**[Try the online demo](https://cantinaupt-4ef94.web.app/)** with any password and one of these emails:

| Log in as | Email |
|---|---|
| Student | `student@student.upt.ro` |
| Visitor | `vizitator@example.com` |
| Admin | `admin@upt.ro` |

The demo runs in your browser with sample data, so no real orders are placed and no emails are sent. The full app emails the confirmation shown in the clip.

## Three kinds of account

<table>
<tr>
<td width="33%" valign="top">
<img src="docs/images/account-student.png" alt="A dish with the UPT price and a box to select it" width="100%">
<h3>Student</h3>
Has an <code>upt.ro</code> email address, including <code>student.upt.ro</code>.
<br><br>
<b>Price:</b> UPT price<br>
<b>Can:</b> reserve food
</td>
<td width="33%" valign="top">
<img src="docs/images/account-visitor.png" alt="The same dish with the higher visitor price" width="100%">
<h3>Visitor</h3>
Has any other email address.
<br><br>
<b>Price:</b> UPT price + 20%<br>
<b>Can:</b> see both menus, but not reserve
</td>
<td width="33%" valign="top">
<img src="docs/images/account-admin.png" alt="The same dish with an edit button" width="100%">
<h3>Admin</h3>
Works at the canteen.
<br><br>
<b>Price:</b> sees both<br>
<b>Can:</b> add, edit and delete dishes
</td>
</tr>
</table>

There are two menus: one that changes **daily** and a **standard** one. Every dish has a picture, a description, a price and the number of portions left.

## How it works

<img src="docs/images/architecture.svg" alt="Students, visitors and admins use the React website. The website talks to the C# API. The API keeps users, dishes and stock in SQL Server and sends the order by email" width="100%">

When a student presses **Rezervă!**:

1. The website sends the chosen dishes and the student's token to the API.
2. The API lowers the stock of each dish by one portion.
3. It adds up the total, using the UPT price for `upt.ro` email addresses.
4. It emails the student the order, the total price and the pickup time.

## Screenshots

<details open>
<summary><b>Show or hide the pictures</b></summary>
<br>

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

</details>

The food photos are free to use, from rawpixel, Flickr and Unsplash.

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

The API was moved here from its original repository, **[CANTINA_UPT_API](https://github.com/AD-Costut/CANTINA_UPT_API)**.
