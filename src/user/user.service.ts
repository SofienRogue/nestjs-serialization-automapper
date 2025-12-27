import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UserEntity } from './entities/user.entity';
import { UserDto } from './dto/user.dto';
import { Paginated, PaginationType } from '../utils/pagination.type';

@Injectable()
export class UserService {
  users: UserEntity[] = [];
  constructor(@InjectMapper() private readonly mapper: Mapper) {}

  create(createUserDto: CreateUserDto): UserEntity {
    const user = new UserEntity();
    user.id = this.users.length + 1;
    user.email = createUserDto.email;
    user.password = createUserDto.password;
    user.createdAt = new Date();
    this.users.push(user);
    return this.mapper.map(user, UserEntity, UserDto);
    // return user;
  }

  findAll(): UserEntity[] {
    return this.mapper.mapArray(this.users, UserEntity, UserDto);
  }

  async findAllPaginated(query: PaginationType): Promise<Paginated<UserDto>> {
    const { page, limit } = query;
    const paginated = this.users.slice((page - 1) * limit, page * limit);
    return {
      data: this.mapper.mapArray(paginated, UserEntity, UserDto),
      meta: {
        page: page,
        limit: limit,
        totalItems: this.users.length,
        totalPages: Math.ceil(this.users.length / limit),
        hasMore: page * limit < this.users.length,
        hasPrevious: page > 1,
        next: page + 1,
        previous: page - 1,
      },
    };
  }
}
