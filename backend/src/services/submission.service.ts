import 'reflect-metadata';
import mongoose from 'mongoose';
import { inject, injectable } from 'inversify';
import { TYPES } from '../types';
import { SubmissionRepository } from '../repository/submission.repository';
import { CreateSubmissionDto } from '../dtos/submission.dto';
import { NotFoundError } from '../errors/app-err';

@injectable()
export class SubmissionService {
  constructor(
    @inject(TYPES.SubmissionRepository) private submissionRepository: SubmissionRepository
  ) {}

  async listApproved() {
    return this.submissionRepository.findApproved();
  }

  async listAll() {
    return this.submissionRepository.findAll();
  }

  async listPending() {
    return this.submissionRepository.findPending();
  }

  async listMine(userId: string) {
    return this.submissionRepository.findByUserId(userId);
  }

  async getById(id: string) {
    const doc = await this.submissionRepository.findById(id);
    if (!doc) throw new NotFoundError('Not found');
    if (doc.status !== 'approved') throw new NotFoundError('Not found');
    return doc;
  }

  async getByIdForModerator(id: string) {
    const doc = await this.submissionRepository.findById(id);
    if (!doc) throw new NotFoundError('Not found');
    return doc;
  }

  async create(dto: CreateSubmissionDto, userId: string) {
    const id = new mongoose.Types.ObjectId(userId);
    const doc = await this.submissionRepository.create(dto, id);
    return doc.populate('userId', 'name email');
  }

  async approve(id: string) {
    const doc = await this.submissionRepository.setStatus(id, 'approved');
    if (!doc) throw new NotFoundError('Submission not found');
    return doc;
  }

  async reject(id: string) {
    const doc = await this.submissionRepository.setStatus(id, 'rejected');
    if (!doc) throw new NotFoundError('Submission not found');
    return doc;
  }

  static isValidId(id: string): boolean {
    return mongoose.Types.ObjectId.isValid(id);
  }
}