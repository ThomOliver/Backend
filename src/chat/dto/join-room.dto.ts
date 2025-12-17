/* eslint-disable @typescript-eslint/no-unsafe-call */

import { IsString, MinLength } from 'class-validator';

export class JoinRoomDto {
  @IsString()
  @MinLength(2)
  username: string;

  @IsString()
  @MinLength(2)
  room: string;
}
