import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UserEntity } from './entities/user.entity';
// import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(@InjectMapper() private readonly mapper: Mapper) {}

  create(createUserDto: CreateUserDto): UserEntity {
    const user = new UserEntity();
    user.id = 1;
    user.email = createUserDto.email;
    user.password = createUserDto.password;
    user.createdAt = new Date();
    // return this.mapper.map(user, UserEntity, UserDto);
    return user;
  }
}
