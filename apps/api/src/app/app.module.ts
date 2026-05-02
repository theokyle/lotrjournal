import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SessionsModule } from './sessions/sessions.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [SessionsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
