import { Context, Next } from 'koa';

interface ErrorLike {
  statusCode?: number;
  message?: string;
  name?: string;
}

export async function errorHandler(ctx: Context, next: Next) {
  try {
    await next();
  } catch (err: unknown) {
    const error = err as ErrorLike;
    ctx.status = error.statusCode ?? 500;
    ctx.body = {
      error: error.name ?? 'InternalServerError',
      message: error.message ?? 'An unexpected error occurred',
    };
    console.error(err);
  }
}
