const { randomBytes, timingSafeEqual, scrypt } = require('node:crypto')
const derive = require('node:util').promisify(scrypt)
const params = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }

async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const key = await derive(password, salt, 64, params)
  return `${salt}:${key.toString('hex')}`
}

async function verifyPassword(user, password) {
  if (typeof password !== 'string' || !password) return false
  if (user.passwordHash) {
    const [salt, hash] = user.passwordHash.split(':')
    const key = await derive(password, salt, 64, params)
    const expected = Buffer.from(hash, 'hex')
    return expected.length === key.length && timingSafeEqual(key, expected)
  }
  // Migrate legacy local accounts after the first successful sign-in.
  if (!user.password || user.password !== password) return false
  user.passwordHash = await hashPassword(password)
  user.password = undefined
  await user.save()
  return true
}

module.exports = { hashPassword, verifyPassword }
