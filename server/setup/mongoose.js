const mongoose = require('mongoose')

mongoose
  .connect(process.env.BLOGDB_CONNECTION_URL)
  .then(() => {
    console.log('Connected to MongoDB Atlas')
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB')
    process.exit(1)
  })
