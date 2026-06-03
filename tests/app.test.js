const request = require('supertest');
const app = require('../app/index');

describe('GET /', () => {
  it('should return welcome message and version', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message', 'Hello from CI/CD Pipeline App!');
    expect(res.body).toHaveProperty('version', '1.0.0');
  });
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('uptime');
  });
});

describe('GET /api/greet/:name', () => {
  it('should greet a user by name', async () => {
    const res = await request(app).get('/api/greet/Alice');
    expect(res.statusCode).toBe(200);
    expect(res.body.greeting).toBe('Hello, Alice!');
  });

  it('should return 400 for whitespace-only name', async () => {
    const res = await request(app).get('/api/greet/ ');
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

describe('POST /api/sum', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request(app)
      .post('/api/sum')
      .send({ a: 5, b: 7 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(12);
  });

  it('should return 400 if inputs are not numbers', async () => {
    const res = await request(app)
      .post('/api/sum')
      .send({ a: 'foo', b: 3 });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('should handle negative numbers', async () => {
    const res = await request(app)
      .post('/api/sum')
      .send({ a: -3, b: 10 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(7);
  });

  it('should handle decimal numbers', async () => {
    const res = await request(app)
      .post('/api/sum')
      .send({ a: 1.5, b: 2.5 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(4);
  });
});
