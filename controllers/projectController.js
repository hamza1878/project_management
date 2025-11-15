const db = require("../config/db");

exports.createProject = (req, res) => {
  const { titre, description, chef_id, date_debut, date_fin, priorite } = req.body;

  db.query(
    "INSERT INTO projects (titre, description, chef_id, date_debut, date_fin, priorite) VALUES (?, ?, ?, ?, ?, ?)",
    [titre, description, chef_id, date_debut, date_fin, priorite],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Projet créé", projectId: result.insertId });
    }
  );
};

exports.getAllProjects = (_, res) => {
  db.query("SELECT * FROM projects", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getProjectById = (req, res) => {
  db.query(
    "SELECT * FROM projects WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
};

exports.updateProject = (req, res) => {
  const { titre, description, statut, priorite } = req.body;
  db.query(
    "UPDATE projects SET titre=?, description=?, statut=?, priorite=? WHERE id=?",
    [titre, description, statut, priorite, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Projet mis à jour" });
    }
  );
};

exports.deleteProject = (req, res) => {
  db.query("DELETE FROM projects WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Projet supprimé" });
  });
};
