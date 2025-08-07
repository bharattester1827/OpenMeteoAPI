import request from 'supertest';
import { expect } from 'chai';
// Adjust the import path below to match the actual location of your Express app entry point.
// For example, if your app is in 'src/server.ts', use:
import app from '../../src/server'; 

describe('Activity API Tests', () => {
  it('returns 7-day ranked activities for valid city', async () => {
    const res = await request(app).get('/api/activities?city=London');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.lengthOf(7);
    res.body.forEach(day => {
      expect(day).to.have.property('date');
      expect(day).to.have.property('activity');
      expect(day.rank).to.be.within(1, 10);
      expect(day).to.have.property('reasoning');
    });
  });

  it('returns 404 for invalid city', async () => {
    const res = await request(app).get('/api/activities?city=Atlantis');
    expect(res.status).to.equal(404);
    expect(res.body.message).to.equal('City not found');
  });

  it('handles API failure gracefully', async () => {
    const res = await request(app).get('/api/activities?city=simulate_error');
    expect(res.status).to.equal(500);
    expect(res.body.message).to.match(/error/i);
  });
});
