import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function loadEvents() {
      const response = await api.get('/events');
      setEvents(response.data);
    }

    loadEvents();
  }, []);

  async function handleSubscribe(eventId) {
    await api.post('/subscriptions', {
      user_id: 1,
      event_id: eventId
    });

    alert('Inscrição realizada com sucesso!');
  }

  return (
    <div>
      <h1>Eventos disponíveis</h1>

      {events.length === 0 && <p>Nenhum evento encontrado.</p>}

      {events.map(event => (
        <div key={event.id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
          <strong>{event.title}</strong>
          <p>{event.description}</p>

          <button onClick={() => handleSubscribe(event.id)}>
            Inscrever-se
          </button>
        </div>
      ))}
    </div>
  );
}

