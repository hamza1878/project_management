const db = require('../config/db');
const { hashPassword, verifyPassword } = require('../utils/hash');

function registerUser(req, res) {
  const { nom, email, password, role } = req.body;
  const hashedPassword = hashPassword(password);

  const sql = 'INSERT INTO users (nom, email, password, role) VALUES (?, ?, ?, ?)';
  db.query(sql, [nom, email, hashedPassword, role || 'employe'], (err, result) => {
    if(err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Utilisateur créé avec succès', userId: result.insertId });
  });
}

function loginUser(req, res) {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if(err) return res.status(500).json({ error: err.message });
    if(results.length === 0) return res.status(400).json({ error: 'Email non trouvé' });

    const user = results[0];
    if(!verifyPassword(password, user.password)) return res.status(400).json({ error: 'Mot de passe incorrect' });

    res.json({ message: 'Connexion réussie', user: { id: user.id, nom: user.nom, role: user.role } });
  });
}

module.exports = { registerUser, loginUser };
