import { useState } from 'react';
import api from '../services/api';

export default function CreateEvent() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function handleSubmit(e) {
  e.preventDefault();

  try {
    await api.post('/events', {
      title,
      description,
      user_id: 1 // organizador fixo para o trabalho
    });

    alert('Evento criado com sucesso!');
    setTitle('');
    setDescription('');
  } catch (error) {
    alert('Erro ao criar evento');
    console.error(error);
  }
}

  return (
    <div>
      <h1>Criar Evento</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Título"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Descrição"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <br /><br />

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}
