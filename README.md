Home Route
<img width="1920" height="1080" alt="HOME ROUTE" src="https://github.com/user-attachments/assets/a96a294f-6ac3-4e13-921c-352a10c27ccb" />

Undefined Route Handling
<img width="1920" height="1080" alt="Undefined Route Handling" src="https://github.com/user-attachments/assets/7a7ff714-52d2-4ed3-9b13-e25be7dc64ce" />


Get All Todos
<img width="1920" height="1080" alt="GET ALL ROUTES" src="https://github.com/user-attachments/assets/9a589684-bb06-4802-86fc-9575746d47e1" />


Get Todo by ID
<img width="1920" height="1080" alt="GET TODO BY ID" src="https://github.com/user-attachments/assets/54774a95-01dd-499a-b795-3595c4cb97b1" />

Create Todo
<img width="1920" height="1080" alt="CREATE THE NEW TO-DO" src="https://github.com/user-attachments/assets/6de77cbd-57d4-47cb-8972-54d7f60e1fda" />


Update Todo (PATCH)
<img width="1920" height="1080" alt="UPDATE THE TO-DO BY PATCH METHOD" src="https://github.com/user-attachments/assets/6409d3ac-81de-4aa6-bcf4-2e096cf66be2" />


Update Todo (PUT)
<img width="1920" height="1080" alt="UPDATE THE TO-DO BY PUT METHOD" src="https://github.com/user-attachments/assets/cf2234d0-f7b2-4990-9f1d-67d1cd4bb0a0" />


Delete Todo
<img width="1920" height="1080" alt="DELETE TO-DO" src="https://github.com/user-attachments/assets/101db548-640a-43ba-9217-b31407a3f795" />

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
