import express from 'express';
import cors from 'cors';

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Eat Dinner",
    description: "Go and cook yourself",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
  {
    id: 2,
    title: "Eat Lunch",
    description: "Eat burger",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },  {
    id: 3,
    title: "Eat Dinner",
    description: "Go and cook yourself",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
  {
    id: 4,
    title: "Eat Lunch",
    description: "Eat burger",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
    {
    id: 5,
    title: "Eat Dinner",
    description: "Go and cook yourself",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
  {
    id: 6,
    title: "Eat Lunch",
    description: "Eat burger",
    completed: false,
    createdAt: new Date(),
    priority: "high"
  },
];

let nextId = 3;

function checkTask({ title, priority }) {
  if (priority && !["low", "medium", "high"].includes(priority)) {
    return("Priority can only be low, medium, or high");
  }
  else{
    return null;
  }
}

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title, description, priority } = req.body;
  const error = checkTask({ title, priority });

  if (error) {
    return res.status(400).json({ message: error });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description || "",
    completed: false,
    createdAt: new Date(),
    priority: priority
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(400).json({ message: "Task not found" });
  }

  const { title, description, priority } = req.body;
  const error = checkTask({ title, priority });

  if (error) {
    return res.status(400).json({ message: error });
  }

  task.title = title ? title.trim() : task.title;
  task.description = description !== undefined ? description : task.description;
  task.priority = priority || task.priority;

  res.status(200).json(task);
});

app.patch("/api/tasks/:id/toggle", (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(400).json({ message: "Task not found" });
  }

  task.completed = !task.completed;
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(400).json({ message: "Task not found" });
  }
  
  // Actually remove the task from the array
  tasks.splice(taskIndex, 1);
  res.status(200).json({ message: "Task removed successfully" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(400).json({ message: "Something went really wrong" });
});

app.listen(port, () => {
  console.log(`Server is live at http://localhost:${port}`);
});
