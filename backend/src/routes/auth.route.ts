import Router from 'koa-router';
import { AuthController } from '../controllers/auth.controller';
import { TYPES } from '../types';
import { container } from '../inversify.config';
import { validateDto } from '../middleware/validateDto';
import { LoginDto, RegisterDto } from '../dtos/auth.dto';

import { auth, requireModerator } from '../middleware/auth';

const router = new Router({ prefix: '/auth' });
const controller = container.get<AuthController>(TYPES.AuthController);

router.post('/register', validateDto(RegisterDto), (ctx) => controller.register(ctx));
router.post('/login', validateDto(LoginDto), (ctx) => controller.login(ctx));


export default router;
