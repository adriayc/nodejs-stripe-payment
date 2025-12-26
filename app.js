require('dotenv').config();
require('express-async-errors');
const express = require('express');
// Custom middlewares
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
// Controllers
const stripeController = require('./controllers/stripeController');

const app = express();

// Call middlewares
app.use(express.json());
app.use(express.static('./public')); // Add front-end

// Routes
app.post('/stripe', stripeController);

// Call custom middleware
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = () => {
  try {
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}...`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
