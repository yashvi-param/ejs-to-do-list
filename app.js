import express from "express";

import HttpError from "./middleware/HttpError.js";

const app = express();

app.use(express.json());


app.get("/", (req, res) => {

  res.status(200).json({ message: "this is the my To-Do List"});

});

let todoList = [
  {
    id: 1,
    title: "Complete Assignment",
    description: "Finish the full stack development assignment"
  },
  {
    id: 2,
    title: "Attend Online Class",
    description: "Join the React.js live session at 7 PM"
  },
  {
    id: 3,
    title: "Update GitHub",
    description: "Push latest project code to GitHub repository"
  },
  {
    id: 4,
    title: "Database Practice",
    description: "Practice MongoDB CRUD operations"
  },
  {
    id: 5,
    title: "Revise JavaScript",
    description: "Review array methods and ES6 concepts"
  }
];


app.get("/todos", (req, res) => {

  res.status(200).json({
    message: "To-do data loaded successfully",
    todoList,
  });

});

app.get("/todos/:id", (req, res, next) => {

  const id = Number(req.params.id);

  const todo = todoList.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "To-do list not found",
    });
  }

  res.status(200).json(todo);

});

app.post("/todos", (req, res, next) => {

  const { title, description } = req.body;

  const newTodo = {
    id: new Date().getTime(),
    title,
    description,
  };

  todoList.push(newTodo);

  res.status(201).json({
    message: "Todo added successfully",
    newTodo,
  });

});

app.patch("/todos/:id", (req, res) => {

  const id = Number(req.params.id);

  const { task, description } = req.body;

  const todo = todoList.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "To-do list not found",
    });
  }

  if (task !== undefined) {
  todo.task = task;
}

  if (description !== undefined) {
  todo.description = description;
}

  res.status(200).json({ 
     message: "Task not available",
    todo,
  });
  
});


app.put("/todos/:id", (req, res) => {

  const id = Number(req.params.id);

  const { task, description } = req.body;

  const index = todoList.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "To-do list not found",
    });
  }

  todoList[index] = {
    ...todoList[index],
    task,
    description,
  };

  res.status(200).json({
    message: "To-do item updated",
    todo: todoList[index],
  });

});

app.delete("/todos/:id", (req, res, next) => {

  const id = parseInt(req.params.id);

  const index = todoList.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "To-do list not found",
    });
  }

  todoList.splice(index, 1);

  res.status(200).json({
    message: "To-do list deleted successfully"
  });
  
});

app.use((req, res, next) => {

  next(new HttpError("Route not found", 404));

});


app.use((error,req,res,next) => {

    res.status(error.statuscode || 500).json({
        message:error.message || "Internal Server Error"
    });

});

const port=5000;

app.listen(port, () => {
  console.log("server listening on port", port);
});
