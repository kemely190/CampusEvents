const { v4: uuidv4 } = require('uuid');

class User {
  constructor({ nome, email }) {
    this.id = uuidv4();
    this.nome = nome;
    this.email = email;
  }
}

module.exports = User;
