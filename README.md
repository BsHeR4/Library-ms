# Library Management System

This project is a simple Library Management System created as an educational exercise to demonstrate core Object-Oriented Programming (OOP) principles using plain JavaScript, HTML, and CSS. The application allows users to view, search, and filter a collection of books managed entirely on the client-side.

---

## Features

The user interface provides the following functionalities:

* **Book List Display:** Shows all books as individual cards with details like title, author, category, and availability.
* **Live Search:** A search bar that filters the book list in real-time by title or author.
* **Category Filter:** A dropdown menu to display books belonging to a specific category.
* **Status Toggle:** A button on each book card to change its availability status between "Available" and "Not Available".

---

## Core OOP Concepts Implemented

This project was built to specifically implement the four main pillars of Object-Oriented Programming:

### 1. Encapsulation
Class properties are kept private using the `#` syntax (e.g., `#title`, `#books`). This prevents direct access from outside the class, protecting the internal state of the objects.

### 2. Abstraction
Interaction with object data is done through a public interface of getters and setters (e.g., `book.title`). The complex internal logic is hidden, providing a simple way to work with the objects.

### 3. Inheritance
A `ReferenceBook` class is created that inherits from the base `Book` class. It extends the parent's functionality by adding a new `locationCode` property.

### 4. Polymorphism
The `displayInfo()` method is defined in the `Book` class and then overridden in the `ReferenceBook` child class to include the extra `locationCode` information, demonstrating that a single method can have different implementations.

---

## Technology Stack

* **HTML5**
* **CSS3**
* **JavaScript (ES6+)**:
    * ES Modules for code organization.
    * Classes, private fields, inheritance, and other OOP features.

---

## How to Run the Project

Since this project uses ES Modules (`import`/`export`), you need to run it through a local web server. Opening the `index.html` file directly in the browser will likely result in a CORS error.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/BsHeR4/Library-ms
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd Library-ms
    ```
3.  **Serve the files:**
    The easiest way is to use a simple server extension like **Live Server** in Visual Studio Code.
    * Right-click on `index.html`.
    * Select "Open with Live Server".