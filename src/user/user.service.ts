import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto);
    const createResult = this.userRepository.insert(user);
    return createResult;
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return this.userRepository.findOneBy({ id_user: id });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.preload({
      id_user: id,
      ...updateUserDto,
    });

    if (!user) {
      throw new Error('User not found');
    }

    return this.userRepository.save(user);
  }

  async remove(id: number) {
    const toDelete = await this.userRepository.findOneBy({ id_user: id });
    if (!toDelete) {
      throw new Error('User not found');
    }
    return this.userRepository.remove(toDelete);
  }
}
