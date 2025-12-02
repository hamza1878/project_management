const db = require('../config/db');
const { hashPassword, verifyPassword } = require('../utils/hash');

function registerUser(req, res) {
  const { nom, email, password, role } = req.body;
  const hashedPassword = hashPassword(password);

  const sql = 'INSERT INTO users (nom, email, password, role) VALUES (?, ?, ?, ?)';
  db.query(sql, [nom, email, hashedPassword, role || 'employe'], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Utilisateur créé avec succès', userId: result.insertId });
  });
}

function loginUser(req, res) {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(400).json({ error: 'Email non trouvé' });

    const user = results[0];
    if (!verifyPassword(password, user.password)) return res.status(400).json({ error: 'Mot de passe incorrect' });

    res.json({ message: 'Connexion réussie', user: { id: user.id, nom: user.nom, role: user.role } });
  });
}

function updateUser(req, res) {
  const { id } = req.params;
  const { nom, email, password, role } = req.body;

  const hashedPassword = password ? hashPassword(password) : undefined;

  let fields = [];
  let values = [];
  if (nom) { fields.push('nom = ?'); values.push(nom); }
  if (email) { fields.push('email = ?'); values.push(email); }
  if (hashedPassword) { fields.push('password = ?'); values.push(hashedPassword); }
  if (role) { fields.push('role = ?'); values.push(role); }

  if (fields.length === 0) return res.status(400).json({ error: 'Aucun champ à mettre à jour' });

  const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
  values.push(id);

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Utilisateur non trouvé' });

    res.json({ message: 'Utilisateur mis à jour avec succès' });
  });
}

module.exports = { registerUser, loginUser, updateUser };
