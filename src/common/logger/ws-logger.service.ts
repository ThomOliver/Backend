import { Injectable, LoggerService } from '@nestjs/common';

export type WsLogContext = 'GATEWAY' | 'ROOM' | 'MESSAGE' | 'IMAGE' | 'SYSTEM';

@Injectable()
export class WsLoggerService implements LoggerService {
  log(message: string, context?: WsLogContext, socketId?: string) {
    console.log(this.format('LOG', message, context, socketId));
  }

  warn(message: string, context?: WsLogContext, socketId?: string) {
    console.warn(this.format('WARN', message, context, socketId));
  }

  error(
    message: string,
    trace?: string,
    context?: WsLogContext,
    socketId?: string,
  ) {
    console.error(this.format('ERROR', message, context, socketId));

    if (trace) {
      console.error(trace);
    }
  }

  private format(
    level: string,
    message: string,
    context?: WsLogContext,
    socketId?: string,
  ) {
    const timestamp = new Date().toISOString();

    return `[${timestamp}] [WS] [${level}]${
      context ? ` [${context}]` : ''
    }${socketId ? ` [socket:${socketId}]` : ''} ${message}`;
  }
}
