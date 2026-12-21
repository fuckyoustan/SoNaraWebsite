import test from 'node:test';
import assert from 'node:assert/strict';

test('particle budget scales with panel area and clamps both ends', async () => {
  const { particleBudget } = await import('../src/lib/hero-particles');
  assert.equal(particleBudget(320, 480), 700);
  assert.equal(particleBudget(1200, 700), 2800);
  assert.equal(particleBudget(4000, 3000), 3600);
});

test('scatter strength falls off linearly from the pointer', async () => {
  const { scatterStrength } = await import('../src/lib/hero-particles');
  assert.equal(scatterStrength(0, 200, 60), 60);
  assert.equal(scatterStrength(100, 200, 60), 30);
  assert.equal(scatterStrength(200, 200, 60), 0);
});
