const createError = require('http-errors');
const dotenv = require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const expressSession = require('express-session');
const flash = require('connect-flash');

const indexRouter = require('./routes/index');
const User = require('./models/usersModel');
const passport = require('passport');
require('./DB/connection');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(flash());
app.use(expressSession({
  resave: false,
  saveUninitialized: false,
  secret: process.env.SECRET
}));

app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
// app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// app.listen(process.env.PORT, () => console.log(`App listening on PORT ${process.env.PORT}`))
app.listen(process.env.PORT, () => {
  console.log(`App listening on PORT ${process.env.PORT}`);
}).on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${process.env.PORT} is busy, trying another one...`);
    app.listen(0, () => { // 0 means assign any free port
      const altPort = app.address().port;
      console.log(`App started automatically on free port ${altPort}`);
    });
  }
});

module.exports = app;
