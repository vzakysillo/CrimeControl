import { Context, Next } from 'koa';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user.schema';
import { UnauthorizedError, ForbiddenError } from '../errors/app-err';

const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-change-in-production';

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export function auth() {
  return async (ctx: Context, next: Next) => {
    const header = ctx.get('Authorization');
    const token = header?.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
      throw new UnauthorizedError('Token not provided');
    }
    try {
      const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
      const user = await UserModel.findById(payload.userId).select('-password').lean();
      if (!user) throw new UnauthorizedError('User not found');
      ctx.state.user = {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      };
      await next();
    } catch (err) {
      if (err instanceof UnauthorizedError) throw err;
      throw new UnauthorizedError('Invalid token');
    }
  };
}

export function requireModerator() {
  return async (ctx: Context, next: Next) => {
    if (ctx.state.user?.role !== 'moderator') {
      throw new ForbiddenError('Moderator access only');
    }
    await next();
  };
}
