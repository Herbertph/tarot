import { Module } from '@nestjs/common';
import { MailService } from './mail.service';

@Module({
  providers: [MailService],
  exports: [MailService], // torna o service disponível para outros módulos
})
export class MailModule {}
