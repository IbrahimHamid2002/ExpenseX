const mongoose = require('mongoose');
//db connection
mongoose.connect(process.env.DATABASE_URI)
  .then(() => {
    console.log('Database Connected Successfully!')
  }).catch((err) => {
    console.log("Database Connection Failed! ", err);
  });