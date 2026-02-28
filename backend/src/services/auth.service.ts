import jwt from 'jsonwebtoken';
import { inject, injectable } from 'inversify';
import { TYPES } from '../types';
import { UserRepository } from '../repository/user.repository';
import { LoginDto, RegisterDto, AuthResponseDto } from '../dtos/auth.dto';
import { ConflictError, UnauthorizedError } from '../errors/app-err';

const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-change-in-production';

@injectable()
export class AuthService {
  constructor(@inject(TYPES.UserRepository) private userRepository: UserRepository) {}

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) throw new ConflictError('Email already taken');
    const user = await this.userRepository.create({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      role: dto.role === 'moderator' ? 'moderator' : 'user',
    });
    return this.toAuthResponse(user);
  }

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user || !(await user.comparePassword(dto.password)))
      throw new UnauthorizedError('Invalid email or password');
    return this.toAuthResponse(user);
  }

  private toAuthResponse(user: { _id: { toString(): string }; name: string; email: string; role: string }) {
    const token = jwt.sign({ userId: user._id.toString() }, JWT_SECRET, { expiresIn: '7d' });
    return {
      token,
      user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
    };
  }
}
