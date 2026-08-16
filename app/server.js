const express = require("express");

const app = express();

const PORT = process.env.PORT || 3100;
const APP_NAME = process.env.APP_NAME || "K8s WebApp";
const APP_VERSION = process.env.APP_VERSION || "dev";

app.use(express.json());

const tasks = [
    {
        id: 1,
        title: "Learn Docker",
        completed: true
    },
    {
        id: 2,
        title: "Learn Kubernetes",
        completed: false
    }
];

// Home
app.get("/", (req, res) => {
    res.json({
        application: APP_NAME,
        version: APP_VERSION,
        message: "K8s WebApp Platform is running"
    });
});

// Health
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

// Readiness
app.get("/ready", (req, res) => {
    res.status(200).json({
        status: "ready"
    });
});

// List tasks
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Get task
app.get("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    res.json(task);
});

// Create task
app.post("/api/tasks", (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    const task = {
        id: tasks.length + 1,
        title,
        completed: false
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Complete task
app.patch("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    task.completed = req.body.completed ?? task.completed;

    res.json(task);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json(deletedTask[0]);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`${APP_NAME} ${APP_VERSION} listening on port ${PORT}`);
});
