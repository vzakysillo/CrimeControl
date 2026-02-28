import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { Context, Next } from 'koa';

export function validateDto(dtoClass: new () => object) {
  return async (ctx: Context, next: Next) => {
    const instance = plainToInstance(dtoClass, ctx.request.body ?? {});
    const errors = await validate(instance);
    if (errors.length > 0) {
      ctx.status = 400;
      ctx.body = {
        errors: errors.map((err) => ({
          field: err.property,
          messages: err.constraints,
        })),
      };
      return;
    }
    (ctx.state as { validatedDto?: object }).validatedDto = instance;
    await next();
  };
}
