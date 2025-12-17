import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';
import { ImageService } from './image.service';
import { WsLoggerService } from '../common/logger/ws-logger.service';

@Module({
  providers: [ChatGateway, ChatService, ImageService, WsLoggerService],
})
export class ChatModule {}
