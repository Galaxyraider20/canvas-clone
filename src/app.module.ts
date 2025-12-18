import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import {AuthModule} from './auth/auth.module'
@Module({
  imports: [HealthModule, AuthModule, ConfigModule.forRoot({
      isGlobal: true, // loads .env automatically
    })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
