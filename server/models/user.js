const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: { type: String, select: false },
  passwordHash: { type: String, select: false },
})
const User = mongoose.model('users', userSchema)
module.exports = User
