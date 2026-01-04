import { BadRequestException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

@Injectable()
export class HashingService {
  private readonly hashOptions: argon2.Options = {
    type: argon2.argon2id, // Use argon2id for passwords
    memoryCost: 65536, // 64 MB -- high but safe for servers
    timeCost: 3, // 3 iterations
    parallelism: 1, // 1 thread (avoids DoS risk in web req)
    hashLength: 32, // 32 bytes = 256 bits output
  };

  async hash(password: string): Promise<string> {
    if (!password) throw new BadRequestException('Password is required');
    return await argon2.hash(password, this.hashOptions);
  }

  async verify(hash: string, password: string): Promise<boolean> {
    if (!hash || !password) return false;
    return await argon2.verify(hash, password);
  }
}
