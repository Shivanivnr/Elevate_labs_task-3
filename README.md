# Book Management REST API

## Overview
This project is a simple REST API built using Node.js and Express. It allows users to perform basic CRUD (Create, Read, Update, Delete) operations on a list of books. The data is stored in memory, so no database is required.

## Features
* Retrieve all books
* Retrieve a single book by ID
* Add a new book
* Update an existing book
* Delete a book
* Search books by author

## Technologies Used
* Node.js
* Express
* Postman

The server will run on:
http://localhost:3000

## API Endpoints

### 1. Get All Books
Method: GET
URL: /books

### 2. Get Book by ID
Method: GET
URL: /books/:id

### 3. Add a New Book
Method: POST
URL: /books
Request Body (JSON):
{
"title": "Book Title",
"author": "Author Name"
}

### 4. Update a Book
Method: PUT
URL: /books/:id

Request Body (JSON):
{
"title": "Updated Title",
"author": "Updated Author"
}

### 5. Delete a Book
Method: DELETE
URL: /books/:id

### 6. Search Books by Author
Method: GET
URL: /books/search?author=AuthorName
