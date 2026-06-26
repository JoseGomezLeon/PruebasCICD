  const test = require('node:test');
  const assert = require('node:assert/strict');
  const { classifyAffScore } = require('../src/affStatus');

  test('clasifica score alto como aprobado', () => {
    assert.equal(classifyAffScore(95), 'aprobado');
  });

  test('clasifica score medio como observacion', () => {
    assert.equal(classifyAffScore(75), 'observacion');
  });

  test('clasifica score bajo como fallido', () => {
    assert.equal(classifyAffScore(40), 'fallido');
  });

  test('rechaza score fuera de rango', () => {
    assert.throws(() => classifyAffScore(120), RangeError);
  });

