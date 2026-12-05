import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../index.js';

describe('Admin Management Workflows', () => {
  let adminToken = '';

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@voting.gov.in', password: 'admin123' });
    expect(res.status).toBe(200);
    adminToken = res.body.token;
  });

  it('States & Constituencies: can list registered federal states', async () => {
    const res = await request(app).get('/api/states');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('Political Parties: admin can register a new political party', async () => {
    const newParty = {
      name: `Progressive Democratic Front ${Date.now()}`,
      shortName: 'PDF',
      symbol: 'Torch',
      logo: '🔥',
      color: '#10b981',
      description: 'Official test political party'
    };

    const res = await request(app)
      .post('/api/parties')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newParty);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe(newParty.name);
  });

  it('Elections Management: admin can create a new election race', async () => {
    const newElection = {
      name: `Municipal Corporation General Election ${Date.now()}`,
      type: 'Municipal',
      status: 'upcoming',
      startDate: new Date(Date.now() + 86400000).toISOString(),
      endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
      description: 'City municipal council election'
    };

    const res = await request(app)
      .post('/api/elections')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newElection);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe(newElection.name);
    expect(res.body.status).toBe('upcoming');
  });

  it('Positions Management: admin can create an electoral position', async () => {
    const newPosition = {
      name: 'Municipal Councillor (Ward 1)',
      description: 'Ward representative'
    };

    const res = await request(app)
      .post('/api/positions')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newPosition);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe(newPosition.name);
  });
});

