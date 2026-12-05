import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../index.js';

describe('Authentication & Authorization Security Tests', () => {
  const testVoter = {
    name: 'Test Candidate Voter',
    email: `voter_${Date.now()}@example.com`,
    password: 'Password@123',
    voterId: `IND-TEST-${Math.floor(Math.random() * 90000 + 10000)}`,
    state: 'Bihar',
    constituency: 'Patna Sahib'
  };

  let voterToken = '';
  let voterId = '';
  let adminToken = '';

  beforeAll(async () => {
    // Obtain admin token
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@voting.gov.in', password: 'admin123' });
    expect(res.status).toBe(200);
    adminToken = res.body.token;
  });

  it('Health Check: should return healthy status and port', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  it('Registration: should register a new voter successfully with role=voter', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testVoter);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user.email).toBe(testVoter.email.toLowerCase());
    expect(res.body.user.role).toBe('voter');

    voterToken = res.body.token;
    voterId = res.body.user.id;
  });

  it('Security: Privilege Escalation Prevention - registration should ignore role=admin payload', async () => {
    const maliciousUser = {
      name: 'Hacker Admin Attempt',
      email: `hacker_${Date.now()}@example.com`,
      password: 'Password@123',
      voterId: `IND-HCK-${Math.floor(Math.random() * 90000 + 10000)}`,
      state: 'Bihar',
      constituency: 'Patna Sahib',
      role: 'admin' // Attempted escalation
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(maliciousUser);

    expect(res.status).toBe(201);
    expect(res.body.user.role).toBe('voter'); // Strictly forced to voter
  });

  it('Login: should succeed with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testVoter.email, password: testVoter.password });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(testVoter.email.toLowerCase());
  });

  it('Login: should reject invalid credentials with 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testVoter.email, password: 'WrongPassword' });

    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/invalid/i);
  });

  it('Auth Verification: should return current authenticated profile via /api/auth/me', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${voterToken}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(voterId);
    expect(res.body.email).toBe(testVoter.email.toLowerCase());
  });

  it('Security: IDOR Prevention - voter cannot view another user profile', async () => {
    // Attempt to view admin user's profile
    const adminId = '11111111-1111-1111-1111-111111111101';
    const res = await request(app)
      .get(`/api/users/${adminId}`)
      .set('Authorization', `Bearer ${voterToken}`);

    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/forbidden|unauthorized/i);
  });

  it('Security: Privilege Escalation Prevention - voter cannot change their own role to admin', async () => {
    const res = await request(app)
      .put(`/api/users/${voterId}`)
      .set('Authorization', `Bearer ${voterToken}`)
      .send({ fullName: 'Updated Name', role: 'admin' });

    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/not authorized to modify user roles/i);
  });

  it('Security: Role-Based Authorization - voter cannot access full voter registry', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${voterToken}`);

    expect(res.status).toBe(403);
  });

  it('Admin Access: admin can view full voter registry', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
