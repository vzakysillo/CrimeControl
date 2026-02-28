import { UserDocument, UserModel } from '../models/user.schema';
import { injectable } from 'inversify';

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: 'user' | 'moderator';
}

@injectable()
export class UserRepository {
  async findByEmail(email: string): Promise<UserDocument | null> {
    return UserModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async create(data: CreateUserData): Promise<UserDocument> {
    const user = new UserModel({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
      role: data.role === 'moderator' ? 'moderator' : 'user',
    });
    return user.save();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return UserModel.findById(id).select('-password').exec();
  }
}
