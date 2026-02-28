import { Container } from 'inversify';
import { TYPES } from './types';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { UserRepository } from './repository/user.repository';
import { SubmissionService } from './services/submission.service';
import { SubmissionController } from './controllers/submission.controller';
import { SubmissionRepository } from './repository/submission.repository';

const container = new Container();

container.bind<UserRepository>(TYPES.UserRepository).to(UserRepository).inSingletonScope();
container.bind<AuthService>(TYPES.AuthService).to(AuthService).inSingletonScope();
container.bind<AuthController>(TYPES.AuthController).to(AuthController).inSingletonScope();

container.bind<SubmissionRepository>(TYPES.SubmissionRepository).to(SubmissionRepository).inSingletonScope();
container.bind<SubmissionService>(TYPES.SubmissionService).to(SubmissionService).inSingletonScope();
container.bind<SubmissionController>(TYPES.SubmissionController).to(SubmissionController).inSingletonScope();

export { container };
