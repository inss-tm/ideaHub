import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, SignupDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private sanitizeUser(user: User) {
    const { passwordHash: _removed, ...safe } = user;
    return safe;
  }

  private signToken(user: User): string {
    return this.jwtService.sign({
      sub: user.id,
      role: user.role,
    });
  }

  async signup(dto: SignupDto) {
    const username = dto.username.trim().toLowerCase().replace(/^@/, '');
    const email = dto.email.trim().toLowerCase();
    const name = dto.name?.trim() || username;

    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    });

    if (existing) {
      if (existing.username === username) {
        throw new ConflictException('That username is already taken.');
      }
      throw new ConflictException('An account with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name,
        username,
        email,
        passwordHash,
        role: UserRole.MEMBER,
      },
    });

    return {
      accessToken: this.signToken(user),
      user: this.sanitizeUser(user),
    };
  }

  async login(dto: LoginDto) {
    const clean = dto.identifier.trim().toLowerCase();
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ email: clean }, { username: clean }],
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email/username or password.');
    }

    const matches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!matches) {
      throw new UnauthorizedException('Invalid email/username or password.');
    }

    return {
      accessToken: this.signToken(user),
      user: this.sanitizeUser(user),
    };
  }
}
