# Backend Assignment 1 - Server-Side Programming Fundamentals with Node

**Aldiyar Kairollin**  
**Group:** SE-2539

## Description

This project demonstrates server-side programming fundamentals using Node.js and Express.js. It includes working with files, handling HTTP requests, processing form submissions, validating user input, and organizing an application using the MVC architecture.

## Requirements

- Node.js (LTS version)
- npm

## Installation

1. Extract the submitted ZIP archive.
2. Open the project folder in a terminal.
3. Install dependencies:

```bash
npm install
```

## Running the Assignment Parts

- **Part 1:** `node index.js` - Basic Node.js application.
- **Part 2:** Open `public/register.html` in a browser - Registration form.
- **Part 3:** `node files.js` - File system operations.
- **Part 4:** `node server.js` - Basic HTTP server.
- **Part 5:** `node server-files.js` - HTTP server with file handling.
- **Part 6:** `node express-server.js` - Express server.
- **Part 7:** `npm start` - MVC-based Express application.
- **Part 8:** `README.md` - Project documentation.

To stop a running server, press `Ctrl + C`.

## Routes

The following routes are available in the Express application (Parts 6 and 7):

- **GET `/register`** - Displays the registration form.
- **POST `/register`** - Validates and registers a user.
- **GET `/users`** - Displays the list of registered users.
- **Any other address** - Returns a 404 response.

Part 4 (`server.js`) also includes:

- **GET `/`** - Displays the home page.
- **GET `/about`** - Displays group information.

## Validation Rules

The registration form applies the following validation rules:

- Username must contain between 3 and 20 characters.
- Username may contain only English letters, digits, and underscores.
- Username must be unique.
- Email must contain the `@` character.
- Email must not contain a comma.

## HTTP Status Codes

- **201** - Registration successful.
- **400** - Invalid username or email.
- **409** - Username already exists.
- **404** - Page not found.

## Data Storage

Registered users are stored in `users.txt`.

Each user is saved on a separate line using the following format:

```text
username,email
```

Example:

```text
alex123,alex@gmail.com
john456,john@gmail.com
```

## MVC Architecture

In Part 7, the Express application is organized using the Model-View-Controller architecture:

- **Model** (`models/userModel.js`) handles user data, validation, and file operations.
- **View** (`views/pages.js`) generates HTML content.
- **Controller** (`controllers/userController.js`) handles requests and coordinates the Model and View.
- **Routes** (`routes/userRoutes.js`) maps URLs to controller functions.
- **Entry point** (`app.js`) configures middleware, routes, and starts the server.
