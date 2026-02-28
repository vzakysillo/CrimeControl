import { Context } from 'koa';
import { inject, injectable } from 'inversify';
import { TYPES } from '../types';
import { AuthService } from '../services/auth.service';
import { LoginDto, RegisterDto } from '../dtos/auth.dto';

@injectable()
export class AuthController {
  constructor(@inject(TYPES.AuthService) private authService: AuthService) {}

  async register(ctx: Context) {
    const dto = ctx.state.validatedDto as RegisterDto;
    const result = await this.authService.register(dto);
    ctx.status = 201;
    ctx.body = result;
  }

  async login(ctx: Context) {
    const dto = ctx.state.validatedDto as LoginDto;
    const result = await this.authService.login(dto);
    ctx.body = result;
  }
}
