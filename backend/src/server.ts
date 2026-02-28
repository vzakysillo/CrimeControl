import 'dotenv/config';
import 'reflect-metadata';
import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import cors from '@koa/cors';
import { connectToDatabase } from './database';
import { errorHandler } from './middleware/error-handler';
import authRoute from './routes/auth.route';
import submissionRoute from './routes/submission.route';

export async function bootstrap() {
  const app = new Koa();

  app.use(errorHandler);
  app.use(cors({ credentials: true }));
  app.use(bodyParser());

  app.use(authRoute.routes()).use(authRoute.allowedMethods());
  app.use(submissionRoute.routes()).use(submissionRoute.allowedMethods());

  await connectToDatabase();

  const PORT = process.env.PORT ?? 3001;
  app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
  });
}

bootstrap();
