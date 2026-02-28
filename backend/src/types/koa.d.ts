declare module 'koa' {
  interface BaseContext {
    state: {
      validatedDto?: object;
      user?: { _id: string; name: string; email: string; role: string };
    };
  }
}
