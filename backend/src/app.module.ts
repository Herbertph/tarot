import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { MailService } from './mail/mail.service';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/tarot'),
    AuthModule,
  ],
  providers: [MailService],
  exports: [MailService],
})
export class AppModule {}