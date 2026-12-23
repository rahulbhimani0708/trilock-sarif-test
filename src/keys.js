const crypto = require('crypto');

function makeKeys() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

module.exports = { makeKeys };
