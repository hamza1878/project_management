const crypto = require('crypto');

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function verifyPassword(password, hashed) {
  return hashPassword(password) === hashed;
}

module.exports = { hashPassword, verifyPassword };
