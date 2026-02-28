import Router from 'koa-router';
import { SubmissionController } from '../controllers/submission.controller';
import { TYPES } from '../types';
import { container } from '../inversify.config';
import { auth, requireModerator } from '../middleware/auth';
import { validateDto } from '../middleware/validateDto';
import { CreateSubmissionDto } from '../dtos/submission.dto';

const router = new Router({ prefix: '/submissions' });
const controller = container.get<SubmissionController>(TYPES.SubmissionController);

router.get('/all', (ctx) => controller.listAll(ctx));

router.get('/mine', auth(), (ctx) => controller.listMine(ctx));

router.get('/', (ctx) => controller.listPending(ctx));

router.post('/', auth(), validateDto(CreateSubmissionDto), (ctx) => controller.create(ctx));

router.get('/moderator/pending', auth(), requireModerator(), (ctx) => controller.listPending(ctx));
router.get('/moderator/:id', auth(), requireModerator(), (ctx) => controller.getByIdForModerator(ctx));
router.patch('/moderator/:id/approve', auth(), requireModerator(), (ctx) => controller.approve(ctx));
router.patch('/moderator/:id/reject', auth(), requireModerator(), (ctx) => controller.reject(ctx));

router.get('/:id', (ctx) => controller.getById(ctx));

export default router;