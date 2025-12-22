import { Injectable } from '@nestjs/common';
import {
  createMap,
  forMember,
  mapFrom,
  Mapper,
  MappingProfile,
  typeConverter,
} from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { UserEntity } from './entities/user.entity';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserSerializationProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper) => {
      createMap(
        mapper,
        UserEntity,
        UserDto,
        forMember(
          (dto: UserDto) => dto.userName,
          mapFrom((source: UserEntity) => source.email.split('@')[0]),
        ),
        typeConverter(Date, String, (date) => date.getUTCDate().toString()),
      );
    };
  }
}
