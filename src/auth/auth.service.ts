import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async signup(input: { email: string; name?: string }) {
    const email = input.email?.trim().toLowerCase();
    if (!email) {
      throw new ConflictException('Email is required');
    }

    // optional: avoid Prisma unique constraint error message
    const existing = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Email already in use');
    }

    return this.prisma.user.create({
      data: {
        email,
        name: input.name?.trim() || null,
      },
    });
  }
}
