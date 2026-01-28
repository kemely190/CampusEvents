-- Script de inicialização do banco de dados CampusEvents
-- Cria as tabelas e insere dados de exemplo

USE campusevents;

-- Criar tabela users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Criar tabela events
CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  date_time DATETIME NOT NULL,
  location VARCHAR(255),
  type VARCHAR(100),
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Criar tabela subscriptions
CREATE TABLE IF NOT EXISTS subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_subscription (user_id, event_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Inserir usuários de exemplo
INSERT INTO users (name, email) VALUES 
  ('João Silva', 'joao@example.com'),
  ('Maria Santos', 'maria@example.com'),
  ('Pedro Oliveira', 'pedro@example.com')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Inserir eventos de exemplo
INSERT INTO events (title, description, date_time, location, type, user_id) VALUES 
  ('Workshop de JavaScript', 'Aprenda os fundamentos de JavaScript moderno', '2026-02-15 14:00:00', 'Sala 101', 'workshop', 1),
  ('Palestra sobre React', 'Desenvolvimento de aplicações com React', '2026-02-20 15:30:00', 'Auditório', 'palestra', 5),
  ('Hackathon de Inovação', 'Evento de 24 horas para desenvolver soluções criativas', '2026-03-01 09:00:00', 'Campus Principal', 'grupo de estudo', 2),
  ('Meetup Backend com Node.js', 'Discussão sobre melhores práticas em Node.js', '2026-02-28 18:00:00', 'Sala 205', 'palestra', 7);

-- Exemplo de inscrição
INSERT INTO subscriptions (user_id, event_id) VALUES 
  (2, 1),
  (5, 1),
  (1, 2)
ON DUPLICATE KEY UPDATE id=id;

-- Verificar dados inseridos
SELECT '--- USUÁRIOS ---' AS info;
SELECT * FROM users;

SELECT '--- EVENTOS ---' AS info;
SELECT * FROM events;

SELECT '--- INSCRIÇÕES ---' AS info;
SELECT * FROM subscriptions;
