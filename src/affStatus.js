  function classifyAffScore(score) {
    if (typeof score !== 'number' || Number.isNaN(score)) {
      throw new TypeError('score debe ser un numero');
    }

    if (score < 0 || score > 100) {
      throw new RangeError('score debe estar entre 0 y 100');
    }

    if (score >= 90) {
      return 'aprobado';
    }

    if (score >= 70) {
      return 'observacion';
    }

    return 'fallido';
  }

  module.exports = {
    classifyAffScore,
  };

