import 'reflect-metadata';
import mongoose, { Types } from 'mongoose';
import { SubmissionDocument, SubmissionModel } from '../models/submission.schema';
import { CreateSubmissionDto } from '../dtos/submission.dto';
import { injectable } from 'inversify';

@injectable()
export class SubmissionRepository {
  async findApproved(): Promise<SubmissionDocument[]> {
    return SubmissionModel.find({ status: 'approved' })
      .sort({ date: -1 })
      .populate('userId', 'name email')
      .exec();
  }

  async findAll(): Promise<SubmissionDocument[]> {
    return SubmissionModel.find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email')
      .exec();
  }

  async findPending(): Promise<SubmissionDocument[]> {
    return SubmissionModel.find({ status: 'pending' })
      .sort({ createdAt: 1 })
      .populate('userId', 'name email')
      .exec();
  }

  async findByUserId(userId: string): Promise<SubmissionDocument[]> {
    return SubmissionModel.find({ userId: new mongoose.Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email')
      .exec();
  }

  async findById(id: string): Promise<SubmissionDocument | null> {
    return SubmissionModel.findById(id).populate('userId', 'name email').exec();
  }

  async create(dto: CreateSubmissionDto, userId: Types.ObjectId): Promise<SubmissionDocument> {
    const location =
      dto.location && typeof dto.location.lat === 'number' && typeof dto.location.lng === 'number'
        ? { lat: dto.location.lat, lng: dto.location.lng }
        : { lat: null, lng: null };
    const doc = new SubmissionModel({
      title: dto.title.trim(),
      description: dto.description?.trim() ?? '',
      category: dto.category?.trim() ?? 'other',
      imageUrl: dto.imageUrl ?? null,
      userId,
      location,
      status: 'pending',
    });
    return doc.save();
  }

  async setStatus(id: string, status: 'approved' | 'rejected'): Promise<SubmissionDocument | null> {
    return SubmissionModel.findByIdAndUpdate(id, { status }, { new: true })
      .populate('userId', 'name email')
      .exec();
  }
}