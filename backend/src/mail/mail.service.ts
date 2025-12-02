import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string) {
    await this.transporter.sendMail({
      from: process.env.MAIL_USER,
      to,
      subject: 'Bem-vindo ao Tarot App',
      html: `
        <h2>Olá, ${name}!</h2>
        <p>Seu cadastro foi realizado com sucesso.</p>
        <p>Seu email de login é: <strong>${to}</strong></p>
      `,
    });
  }
}
