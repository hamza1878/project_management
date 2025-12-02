const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use(express.json());

// Routes

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
      console.log(`Serveur lancé sur http://localhost:${PORT}`)
);

