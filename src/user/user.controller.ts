import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  HttpCode,
  HttpStatus,
  Get,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './entities/user.entity';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { UserDto } from './dto/user.dto';
import { MapInterceptor } from '@automapper/nestjs';
import { Paginated } from 'src/utils/pagination.type';

@ApiTags('Users')
@Controller({ path: 'users', version: '1' })
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  // @UseInterceptors(MapInterceptor(UserEntity, UserDto))
  create(@Body() createUserDto: CreateUserDto): UserEntity {
    return this.userService.create(createUserDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  // @UseInterceptors(MapInterceptor(UserEntity, UserDto, { isArray: true }))
  findAll(): UserEntity[] {
    return this.userService.findAll();
  }

  @Get('paginate')
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 2 })
  @HttpCode(HttpStatus.OK)
  findAllPaginated(
    @Query('page', ParseIntPipe) page: number,
    @Query('limit', ParseIntPipe) limit: number,
  ): Promise<Paginated<UserDto>> {
    return this.userService.findAllPaginated({ page, limit });
  }
}
