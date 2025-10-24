const request = require('supertest');
const app = require('../index');

describe('GET /me (integration)', () => {
  test('returns 200 and expected JSON shape', async () => {
    const res = await request(app).get('/me').timeout({ response: 5000, deadline: 6000 });
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    const body = res.body;
    expect(body).toHaveProperty('status', 'success');
    expect(body).toHaveProperty('user');
    expect(body.user).toHaveProperty('email');
    expect(body.user).toHaveProperty('name');
    expect(body.user).toHaveProperty('stack');
    expect(body).toHaveProperty('timestamp');
    expect(typeof body.timestamp).toBe('string');
    expect(body).toHaveProperty('fact');
    expect(typeof body.fact).toBe('string');
  }, 20000);
});
describe('GET /me (integration)', () => {
const request = require('supertest');
const app = require('../index');

describe('GET /me (integration)', () => {
  test('returns 200 and expected JSON shape', async () => {
    const res = await request(app).get('/me').timeout({ response: 5000, deadline: 6000 });
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    const body = res.body;
    expect(body).toHaveProperty('status', 'success');
    expect(body).toHaveProperty('user');
    expect(body.user).toHaveProperty('email');
    expect(body.user).toHaveProperty('name');
    expect(body.user).toHaveProperty('stack');
    expect(body).toHaveProperty('timestamp');
    expect(typeof body.timestamp).toBe('string');
    expect(body).toHaveProperty('fact');
    expect(typeof body.fact).toBe('string');
  }, 20000);
});
