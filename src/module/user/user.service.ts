import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entrities/User';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  
  findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  findOne(id: number): Promise<User|null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async remove(id:number): Promise<void> {
    await this.userRepository.delete(id);
  }

  create(user: User): Promise<User> {
    return this.userRepository.save(user);
  }
}
