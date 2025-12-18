import express from 'express';
import morgan from 'morgan';

import { errorHandler } from './middleware/errorHandler.ts';
import routes from './routes/index.ts';

const app = express();

// Enable CORS for frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);
app.use(errorHandler);

export default app;



