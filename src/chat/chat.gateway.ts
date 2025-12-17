import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

import { ChatService } from './chat.service';
import { JoinRoomDto } from './dto/join-room.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { ImageService } from './image.service';
import { WsLoggerService } from '../common/logger/ws-logger.service';

@WebSocketGateway({ cors: true })
export class ChatGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly imageService: ImageService,
    private readonly logger: WsLoggerService,
  ) {}

  @SubscribeMessage('join-room')
  handleJoin(
    @MessageBody() data: JoinRoomDto,
    @ConnectedSocket() client: Socket,
  ): void {
    client.join(data.room);
    this.chatService.addUser(client.id, data.username, data.room);

    this.logger.log(
      `${data.username} entrou na sala ${data.room}`,
      'ROOM',
      client.id,
    );

    this.server.to(data.room).emit('system-message', {
      content: `${data.username} entrou na sala`,
      socketId: client.id,
    });
  }

  @SubscribeMessage('send-message')
  async handleMessage(
    @MessageBody() data: SendMessageDto,
    @ConnectedSocket() client: Socket,
  ): Promise<void> {
    const user = this.chatService.getUser(client.id);

    if (!user) {
      this.logger.warn(
        'Usuário não encontrado ao tentar enviar mensagem',
        'MESSAGE',
        client.id,
      );
      return;
    }

    let imageUrl: string | null = null;

    if (data.imageUrl) {
      try {
        imageUrl = await this.imageService.compressBase64Image(data.imageUrl);

        this.logger.log('Imagem processada com sucesso', 'IMAGE', client.id);
      } catch (err) {
        this.logger.error(
          'Erro ao processar imagem',
          err instanceof Error ? err.stack : undefined,
          'IMAGE',
          client.id,
        );
        return;
      }
    }

    this.logger.log('Mensagem enviada', 'MESSAGE', client.id);

    this.server.to(user.room).emit('new-message', {
      socketId: client.id,
      username: user.username,
      content: data.content ?? null,
      imageUrl,
      timestamp: new Date(),
    });
  }

  handleDisconnect(client: Socket): void {
    const user = this.chatService.removeUser(client.id);

    if (user) {
      this.logger.log(
        `${user.username} saiu da sala ${user.room}`,
        'ROOM',
        client.id,
      );

      this.server.to(user.room).emit('system-message', {
        content: `${user.username} saiu da sala`,
      });
    }
  }
}
