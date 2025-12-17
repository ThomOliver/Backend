/* eslint-disable @typescript-eslint/no-unsafe-call */

import { IsString, MinLength } from 'class-validator';

export class CreateRoomDto {
  @IsString()
  @MinLength(2)
  room: string;
}
