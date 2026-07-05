import request from 'supertest';
import app from '../src/app';
import { db, resetStore } from '../src/data/store';

beforeEach(() => {
  resetStore();
});

describe('GET /health', () => {
  it('répond ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('ok');
  });
});

describe('GET /api/tickets', () => {
  it('retourne la liste complète des tickets', async () => {
    const res = await request(app).get('/api/tickets');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data).toHaveLength(db.tickets.length);
    expect(res.body.meta.total).toBe(db.tickets.length);
  });
});

describe('GET /api/tickets/:id', () => {
  it('retourne un ticket existant', async () => {
    const existing = db.tickets[0];
    const res = await request(app).get(`/api/tickets/${existing.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(existing.id);
    expect(res.body.data.title).toBe(existing.title);
  });

  it('retourne 404 pour un id inconnu', async () => {
    const res = await request(app).get('/api/tickets/TCK-999');
    expect(res.status).toBe(404);
    expect(res.body.data).toBeNull();
    expect(res.body.error).toBeTruthy();
  });
});

describe('POST /api/tickets', () => {
  it('crée un ticket avec le statut open', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'Nouveau ticket de test', description: 'Créé par la suite de tests', assigneeId: 2 });
    expect(res.status).toBe(201);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.status).toBe('open');
    expect(res.body.data.title).toBe('Nouveau ticket de test');
  });
});

describe('PATCH /api/tickets/:id/status', () => {
  it('met à jour le statut avec une valeur autorisée', async () => {
    const existing = db.tickets[0];
    const res = await request(app)
      .patch(`/api/tickets/${existing.id}/status`)
      .send({ status: 'in_progress' });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('in_progress');
  });

  it('refuse une valeur de statut invalide', async () => {
    const existing = db.tickets[0];
    const res = await request(app)
      .patch(`/api/tickets/${existing.id}/status`)
      .send({ status: 'archived' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeTruthy();
  });

  it('retourne 404 pour un id inconnu', async () => {
    const res = await request(app)
      .patch('/api/tickets/TCK-999/status')
      .send({ status: 'resolved' });
    expect(res.status).toBe(404);
  });
});
