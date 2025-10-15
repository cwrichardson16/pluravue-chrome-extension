// apps/api/src/server.ts - Add this to your existing server configuration

// Add after your existing route imports
import extensionRouter from './routes/extension';

// Add after your existing authenticated routes
api.use('/api/extension', extensionRouter);

// Example of how to integrate with your existing server setup:
/*
// Your existing server.ts should look something like this:
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Your existing imports
import authRouter from './routes/auth';
import requestRouter from './routes/requests';
import userRouter from './routes/users';
import clinicRouter from './routes/clinics';
import webhookRouter from './routes/webhooks';
import extensionRouter from './routes/extension'; // Add this

const app = express();

// Your existing middleware setup
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

// Your existing routes
app.use('/api/auth', authRouter);
app.use('/api/requests', requestRouter);
app.use('/api/users', userRouter);
app.use('/api/clinics', clinicRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api/extension', extensionRouter); // Add this line

// Your existing error handling and server startup
*/
