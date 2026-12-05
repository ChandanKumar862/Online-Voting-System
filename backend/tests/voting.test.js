import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../index.js';

describe('Voting System Workflow & Double-Voting Prevention', () => {
  let priyaToken = '';
  let maharashtraVoterToken = '';
  let ongoingElectionId = '44444444-4444-4444-4444-444444444401'; // General Parliamentary Election 2026
  let patnaCandidateId = '77777777-7777-7777-7777-777777777701'; // Dr. Vikramaditya Singh in Patna Sahib
  let positionId = '55555555-5555-5555-5555-555555555501';

  beforeAll(async () => {
    // Login as Priya (Bihar, Patna Sahib)
    const priyaRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'priya@gmail.com', password: 'voter123' });
    expect(priyaRes.status).toBe(200);
    priyaToken = priyaRes.body.token;

    // Login as Rahul (Maharashtra, Mumbai South)
    const rahulRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'rahul@gmail.com', password: 'voter123' });
    expect(rahulRes.status).toBe(200);
    maharashtraVoterToken = rahulRes.body.token;
  });

  it('Elections Listing: should return election races', async () => {
    const res = await request(app).get('/api/elections');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('Candidates Listing: should return candidate nominations for an election', async () => {
    const res = await request(app).get(`/api/candidates/election/${ongoingElectionId}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('Vote Status Check: should report whether user has already voted', async () => {
    const res = await request(app)
      .get(`/api/votes/status/${ongoingElectionId}`)
      .set('Authorization', `Bearer ${priyaToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('hasVoted');
  });

  it('Security: Constituency Eligibility Enforcement - rejects candidate if voter is outside constituency', async () => {
    // Rahul (Mumbai South) attempts to vote for candidate in Patna Sahib
    const res = await request(app)
      .post('/api/votes')
      .set('Authorization', `Bearer ${maharashtraVoterToken}`)
      .send({
        electionId: ongoingElectionId,
        candidateId: patnaCandidateId,
        positionId
      });

    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/mismatch|eligibility|constituency/i);
  });

  it('Vote Casting: voter in eligible constituency submits ballot and receives SHA-256 receipt', async () => {
    // Register a fresh voter in Patna Sahib to test clean casting
    const freshVoter = {
      name: 'Fresh Voter Bihar',
      email: `bihar_voter_${Date.now()}@example.com`,
      password: 'Password@123',
      voterId: `IND-BHR-${Math.floor(Math.random() * 90000 + 10000)}`,
      state: 'Bihar',
      constituency: 'Patna Sahib'
    };

    const regRes = await request(app).post('/api/auth/register').send(freshVoter);
    expect(regRes.status).toBe(201);
    const token = regRes.body.token;

    // Submit ballot
    const voteRes = await request(app)
      .post('/api/votes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        electionId: ongoingElectionId,
        candidateId: patnaCandidateId,
        positionId
      });

    expect(voteRes.status).toBe(201);
    expect(voteRes.body.success).toBe(true);
    expect(voteRes.body).toHaveProperty('receiptHash');
    expect(voteRes.body.receiptHash).toMatch(/^[a-f0-9]{64}$/); // Valid SHA-256 string

    // Duplicate Vote Attempt
    const dupRes = await request(app)
      .post('/api/votes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        electionId: ongoingElectionId,
        candidateId: patnaCandidateId,
        positionId
      });

    expect(dupRes.status).toBe(400);
    expect(dupRes.body.message).toMatch(/already.*submitted|already.*voted/i);

    // Verify Vote History
    const historyRes = await request(app)
      .get('/api/votes/history')
      .set('Authorization', `Bearer ${token}`);

    expect(historyRes.status).toBe(200);
    expect(Array.isArray(historyRes.body)).toBe(true);
    expect(historyRes.body.length).toBe(1);
    expect(historyRes.body[0].receiptHash).toBe(voteRes.body.receiptHash);
  });

  it('Certified Election Results: calculates live vote tally from recorded ballots', async () => {
    const res = await request(app).get(`/api/results/election/${ongoingElectionId}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('electionId');
    expect(res.body).toHaveProperty('results');
    expect(Array.isArray(res.body.results)).toBe(true);
    expect(res.body.votesCast).toBeGreaterThanOrEqual(1);
  });
});
