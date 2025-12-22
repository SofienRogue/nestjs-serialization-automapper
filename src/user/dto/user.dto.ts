import { AutoMap } from '@automapper/classes';

export class UserDto {
  @AutoMap()
  id: number;

  @AutoMap()
  email: string;

  //Exclude from mapper
  password: string;

  @AutoMap()
  userName: string;

  @AutoMap()
  createdAt: Date;
}
