import { Injectable } from '@nestjs/common';

interface UserSession {
  socketId: string;
  username: string;
  room: string;
}

@Injectable()
export class ChatService {
  private users = new Map<string, UserSession>();

  addUser(socketId: string, username: string, room: string) {
    this.users.set(socketId, { socketId, username, room });
  }

  removeUser(socketId: string) {
    const user = this.users.get(socketId);
    this.users.delete(socketId);
    return user;
  }

  getUser(socketId: string) {
    return this.users.get(socketId);
  }
}
