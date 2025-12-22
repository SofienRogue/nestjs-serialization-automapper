import { AutoMap } from '@automapper/classes';

export class UserEntity {
  @AutoMap()
  id: number;

  @AutoMap()
  email: string;

  @AutoMap()
  password: string;

  @AutoMap()
  createdAt: Date;
}
