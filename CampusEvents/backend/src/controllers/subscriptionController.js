const db = require('../database/db');

module.exports = {
  async store(req, res) {
    const { user_id, event_id } = req.body || {};

    if (!user_id || !event_id) {
      return res.status(400).json({
        error: 'user_id e event_id são obrigatórios'
      });
    }

    try {
      await db.promise().query(
        'INSERT INTO subscriptions (user_id, event_id) VALUES (?, ?)',
        [user_id, event_id]
      );

      return res.status(201).json({ message: 'Inscrição realizada com sucesso!' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao realizar inscrição' });
    }
  },

  async listByUser(req, res) {
    const { id } = req.params;

    const [rows] = await db.promise().query(
      `
      SELECT events.*
      FROM subscriptions
      JOIN events ON events.id = subscriptions.event_id
      WHERE subscriptions.user_id = ?
      `,
      [id]
    );

    return res.json(rows);
  }
};
