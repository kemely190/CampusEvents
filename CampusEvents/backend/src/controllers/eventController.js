const db = require('../database/db');

module.exports = {
  async index(req, res) {
    const [rows] = await db.promise().query(
      'SELECT * FROM events'
    );
    return res.json(rows);
  },

  async store(req, res) {
    const { title, description, user_id } = req.body;

    await db.promise().query(
      'INSERT INTO events (title, description, user_id) VALUES (?, ?, ?)',
      [title, description, user_id]
    );

    return res.status(201).json({ message: 'Evento criado com sucesso' });
  },

  async eventsByUser(req, res) {
    const { id } = req.params;

    const [rows] = await db.promise().query(
      'SELECT * FROM events WHERE user_id = ?',
      [id]
    );

    return res.json(rows);
  },

  async update(req, res) {
    const { id } = req.params;
    const { title, description } = req.body;

    await db.promise().query(
      'UPDATE events SET title = ?, description = ? WHERE id = ?',
      [title, description, id]
    );

    return res.json({ message: 'Evento atualizado' });
  },

  async destroy(req, res) {
    const { id } = req.params;

    await db.promise().query(
      'DELETE FROM events WHERE id = ?',
      [id]
    );

    return res.json({ message: 'Evento removido' });
  }
};


