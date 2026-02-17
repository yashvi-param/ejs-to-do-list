
import express from "express";

import HttpError from "./middleware/httpError.js";

const app = express();

app.use(express.json());


// Home Route

app.get("/", (req, res) => {

  res.status(200).json({ message: "Welcome to My To-Do App 🔥" });

});

let todoList = [
  {
  id: 1,
  title: "Complete Assignment",
  description: "Finish the full stack development project tasks"
},
{
  id: 2,
  title: "Learn Express.js",
  description: "Practice routing and middleware in Express"
},
{
  id: 3,
  title: "Database Practice",
  description: "Work on MongoDB CRUD operations"
},
{
  id: 4,
  title: "Exercise",
  description: "Go for a 30-minute walk in the evening"
},
{
  id: 5,
  title: "Family Time",
  description: "Spend quality time with family members"
}
];

// Get All todos

app.get("/todos", (req, res) => {

  res.status(200).json({
    message: "To-do data fetched successfully 🔥",
    todoList,
  });

});

// GET single todo by ID

app.get("/todos/:id", (req, res, next) => {

  const id = Number(req.params.id);

  const todo = todoList.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json("The specified task could not be found ❗");
  }

  res.status(200).json(todo);

});


// CREATE new todo

app.post("/todos", (req, res, next) => {

  const { title, description } = req.body;

  const newTodo = {
    id: new Date().getTime(),
    title,
    description,
  };

  todoList.push(newTodo);

  res.status(201).json({
    message: "Task created successfully ✅",
    newTodo,
  });

});


// UPDATE todo (PATCH)

app.patch("/todos/:id", (req, res) => {

  const id = Number(req.params.id);

  const { task, description } = req.body;

  const todo = todoList.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Task not available in the list",
    });
  }

  if (task !== undefined) {
  todo.task = task;
}

  if (description !== undefined) {
  todo.description = description;
}

  res.status(200).json({ 
     message: "Task updated successfully ✅",
    todo,
  });
  
});


// REPLACE todo (PUT)

app.put("/todos/:id", (req, res) => {

  const id = Number(req.params.id);

  const { task, description } = req.body;

  const index = todoList.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  todoList[index] = {
    ...todoList[index],
    task,
    description,
  };

  res.status(200).json({
    message: "Task updated successfully ✅",
    todo: todoList[index],
  });

});



// DELETE todo

app.delete("/todos/:id", (req, res, next) => {

  const id = parseInt(req.params.id);

  const index = todoList.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  todoList.splice(index, 1);

  res.status(200).json({
    message: "Task deleted successfully ✅"
  });
  
});


// undefined routes handling

app.use((req, res, next) => {

  next(new HttpError("Oops! Route not found ⚠️", 404));

});

// centralize error handling

app.use((error,req,res,next) => {

    res.status(error.statuscode || 500).json({
        message:error.message || "Internal Server Error"
    });

});

// server

const port=5000;

app.listen(port, () => {
  console.log("server listening on port", port);
});

