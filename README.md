Home Route
<img width="1919" height="977" alt="Screenshot 2026-02-14 221553" src="https://github.com/user-attachments/assets/1f33f9d6-b4a6-49fd-a4e6-3b964cc863fa" />

Undefined Route Handling
<img width="1919" height="1015" alt="Screenshot 2026-02-14 223214" src="https://github.com/user-attachments/assets/1b9b8e33-21fd-4d68-920a-079c1053b369" />

Get All Todos
<img width="1918" height="981" alt="Screenshot 2026-02-14 223432" src="https://github.com/user-attachments/assets/ae71e54a-390a-4430-91a3-287e4f0a0357" />

Get Todo by ID
<img width="1905" height="1023" alt="Screenshot 2026-02-14 223640" src="https://github.com/user-attachments/assets/a1ae1c21-f281-40fb-872e-053d56597a64" />

Create Todo

📝 To-Do List API (Node.js + Express)

This is a simple RESTful To-Do List API built using Node.js and Express.js.
It allows you to perform CRUD operations (Create, Read, Update, Delete) on todo items.


🚀 Features


Get all todos


Get single todo by ID

Create new todo

Update todo (PATCH & PUT)

Delete todo

Custom error handling

JSON response format

📦 Technologies Used

Node.js

Express.js

JavaScript (ES6)

📁 Project Structure
project-folder/
│
├── middleware/
│   └── HttpError.js
│
├── app.js (or index.js)
└── README.md
⚙️ Installation & Setup

1️⃣ Clone the repository

git clone <your-repository-link>

2️⃣ Install dependencies

npm install

3️⃣ Start the server

node app.js

Server will run on:

http://localhost:5000
📌 API Endpoints
1️⃣ Home Route

GET /

http://localhost:5000/

Response:

{
  "message": "this is the my To-Do List"
}
2️⃣ Get All Todos

GET /todos

http://localhost:5000/todos
3️⃣ Get Todo By ID

GET /todos/:id

Example:

http://localhost:5000/todos/1
4️⃣ Create New Todo

POST /todos

Body (JSON):

{
  "title": "New Task",
  "description": "Task description here"
}
5️⃣ Update Todo (Partial Update)

PATCH /todos/:id

Body:

{
  "task": "Updated Task",
  "description": "Updated description"
}
6️⃣ Replace Todo (Full Update)

PUT /todos/:id

Body:

{
  "task": "New Task",
  "description": "New Description"
}
7️⃣ Delete Todo

DELETE /todos/:id

❌ Error Handling

Returns 404 if route not found

Returns 404 if todo ID does not exist

Returns 500 for server errors

📌 Example Response Format
{
  "message": "Todo added successfully",
  "newTodo": {
    "id": 123456,
    "title": "Sample",
    "description": "Sample description"
  }
}
