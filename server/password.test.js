const { test } = require('node:test')
const assert = require('node:assert/strict')
const { verifyPassword } = require('./setup/password')

test('migrate a legacy password only after successful sign-in', async () => {
  const user = { password: 'test passphrase', save() {} }
  assert.equal(await verifyPassword(user, 'wrong'), false)
  assert.equal(user.passwordHash, undefined)
  assert.equal(await verifyPassword(user, 'test passphrase'), true)
  assert.equal(user.password, undefined)
  assert.equal(await verifyPassword(user, 'wrong'), false)
  assert.equal(await verifyPassword(user, 'test passphrase'), true)
  assert.equal(await verifyPassword({}, 'anything'), false)
})
