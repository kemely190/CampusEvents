const db = require('../database/db');

module.exports = {
  // LISTAR USUÁRIOS
  async index(req, res) {
    const [rows] = await db.promise().query('SELECT * FROM users');
    return res.json(rows);
  },

  // CRIAR USUÁRIO
  async store(req, res) {
    const { name, email } = req.body;

    await db.promise().query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );

    return res.status(201).json({ message: 'Usuário criado com sucesso!' });
  },

  // MÉTRICAS DO USUÁRIO ORGANIZADOR
  async metrics(req, res) {
    const { id } = req.params;

    try {
      // total de eventos criados pelo usuário
      const [[eventsCount]] = await db.promise().query(
        'SELECT COUNT(*) AS total_events FROM events WHERE user_id = ?',
        [id]
      );

      // total de inscrições nos eventos do usuário
      const [[subscriptionsCount]] = await db.promise().query(
        `
        SELECT COUNT(*) AS total_subscriptions
        FROM subscriptions
        JOIN events ON events.id = subscriptions.event_id
        WHERE events.user_id = ?
        `,
        [id]
      );

      // evento com mais inscritos
      const [[topEvent]] = await db.promise().query(
        `
        SELECT 
          events.id,
          events.title,
          COUNT(subscriptions.id) AS total_inscritos
        FROM events
        LEFT JOIN subscriptions 
          ON subscriptions.event_id = events.id
        WHERE events.user_id = ?
        GROUP BY events.id
        ORDER BY total_inscritos DESC
        LIMIT 1
        `,
        [id]
      );

      return res.json({
        total_events: eventsCount.total_events,
        total_subscriptions: subscriptionsCount.total_subscriptions,
        top_event: topEvent || null
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Erro ao buscar métricas do usuário' });
    }
  }
};

