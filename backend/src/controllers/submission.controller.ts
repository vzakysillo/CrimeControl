import 'reflect-metadata';
import { Context } from 'koa';
import { inject, injectable } from 'inversify';
import { TYPES } from '../types';
import { SubmissionService } from '../services/submission.service';
import { CreateSubmissionDto } from '../dtos/submission.dto';
import { ValidationError } from '../errors/app-err';

@injectable()
export class SubmissionController {
  constructor(
    @inject(TYPES.SubmissionService) private submissionService: SubmissionService
  ) {}

  async listAll(ctx: Context) {
    ctx.body = await this.submissionService.listAll();
  }

  async listApproved(ctx: Context) {
    ctx.body = await this.submissionService.listApproved();
  }

  async listPending(ctx: Context) {
    ctx.body = await this.submissionService.listPending();
  }

  async listMine(ctx: Context) {
    const user = ctx.state.user;
    if (!user) throw new ValidationError('User not authorized');
    ctx.body = await this.submissionService.listMine(user._id);
  }

  async getById(ctx: Context) {
    const id = ctx.params.id;
    if (!SubmissionService.isValidId(id)) throw new ValidationError(`id ${id} is not valid`);
    ctx.body = await this.submissionService.getById(id);
  }

  async getByIdForModerator(ctx: Context) {
    const id = ctx.params.id;
    if (!SubmissionService.isValidId(id)) throw new ValidationError(`id ${id} is not valid`);
    ctx.body = await this.submissionService.getByIdForModerator(id);
  }

  async create(ctx: Context) {
    const dto = ctx.state.validatedDto as CreateSubmissionDto;
    const user = ctx.state.user;
    if (!user) throw new ValidationError('User not authorized');
    const doc = await this.submissionService.create(dto, user._id);
    ctx.status = 201;
    ctx.body = doc;
  }

  async approve(ctx: Context) {
    const id = ctx.params.id;
    if (!SubmissionService.isValidId(id)) throw new ValidationError(`id ${id} is not valid`);
    ctx.body = await this.submissionService.approve(id);
  }

  async reject(ctx: Context) {
    const id = ctx.params.id;
    if (!SubmissionService.isValidId(id)) throw new ValidationError(`id ${id} is not valid`);
    ctx.body = await this.submissionService.reject(id);
  }
}
