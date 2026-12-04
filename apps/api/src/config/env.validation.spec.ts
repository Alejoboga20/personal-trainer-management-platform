import { validateEnvironment } from './env.validation.js';

describe('validateEnvironment', () => {
  const base = { MONGODB_URI: 'mongodb://localhost:27017/test' };

  it('applies defaults and parses typed values', () => {
    const env = validateEnvironment({
      ...base,
      PORT: '4000',
      CORS_ORIGINS: 'http://a.test, http://b.test',
    });

    expect(env.NODE_ENV).toBe('development');
    expect(env.PORT).toBe(4000);
    expect(env.CORS_ORIGINS).toEqual(['http://a.test', 'http://b.test']);
    expect(env.SWAGGER_ENABLED).toBe(true);
  });

  it('disables Swagger by default in production', () => {
    const env = validateEnvironment({ ...base, NODE_ENV: 'production' });

    expect(env.SWAGGER_ENABLED).toBe(false);
  });

  it('rejects a missing database URI', () => {
    expect(() => validateEnvironment({})).toThrow(/MONGODB_URI/);
  });

  it('rejects an invalid port', () => {
    expect(() => validateEnvironment({ ...base, PORT: 'abc' })).toThrow(/PORT/);
  });
});
