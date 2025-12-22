import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { UserSerializationProfile } from './user.profile';

@Module({
  controllers: [UserController],
  providers: [UserService, UserSerializationProfile],
})
export class UserModule {}
