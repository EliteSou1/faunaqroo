import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      log:
        process.env.NODE_ENV === 'development'
          ? ['query', 'info', 'warn', 'error']
          : ['error'],
    });
  }

  async onModuleInit(): Promise<void> {
    // Conecta una sola vez cuando Nest levanta el módulo.
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    // Cierra la conexión de forma ordenada al apagar la app.
    await this.$disconnect();
  }
}