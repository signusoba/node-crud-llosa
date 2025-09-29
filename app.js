var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');

var app = express();

// 1. Connect to the database first.
const uri =
  "mongodb+srv://expressdbyosa:12345@cluster0.kxkwlhq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function connect() {
  try {
    await mongoose.connect(uri);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
}
connect();

// 2. Require your routes AFTER the database connection
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var employees = require('./routes/employees');

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// 3. Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // ✅ replaced bodyParser
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 4. Define your routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/employees', employees);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

// 5. Start the server last
app.listen(8000, () => {
  console.log('🚀 Server started on http://localhost:8000');
});

module.exports = app;
