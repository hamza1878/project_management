const db = require("../config/db");

exports.createTask = (req, res) => {
  const {
    project_id,
    titre,
    description,
    responsable_id,
    debut,
    fin
  } = req.body;

  db.query(
    "INSERT INTO tasks (project_id, titre, description, responsable_id, debut, fin) VALUES (?, ?, ?, ?, ?, ?)",
    [project_id, titre, description, responsable_id, debut, fin],
    (err, result) => {
      if (err) return res.status(500).json(err);

      // Ajouter automatiquement dans le planning du responsable
      db.query(
        "INSERT INTO planning (task_id, user_id, titre, date_event, type) VALUES (?, ?, ?, ?, 'deadline')",
        [result.insertId, responsable_id, titre, fin],
      );

      res.json({ message: "Tâche créée", taskId: result.insertId });
    }
  );
};

exports.getTasksByProject = (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE project_id = ?",
    [req.params.project_id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};

exports.updateTask = (req, res) => {
  const { titre, description, statut, progression } = req.body;

  db.query(
    "UPDATE tasks SET titre=?, description=?, statut=?, progression=? WHERE id=?",
    [titre, description, statut, progression, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Tâche mise à jour" });
    }
  );
};

exports.deleteTask = (req, res) => {
  db.query("DELETE FROM tasks WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Tâche supprimée" });
  });
};
exports.getCalendar = (req, res) => {
  db.query(
    "SELECT * FROM planning WHERE user_id = ? ORDER BY date_event ASC",
    [req.params.user_id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};
