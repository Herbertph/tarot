import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,

    private mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const { name, email, password } = dto;

    // 1. Validar força da senha
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    if (!passwordRegex.test(password)) {
      throw new BadRequestException(
        'A senha deve ter no mínimo 8 caracteres, incluindo uma letra maiúscula, um número e um símbolo.',
      );
    }

    // 2. Verificar se já existe um usuário com esse email
    const exists = await this.userModel.findOne({ email });
    if (exists) {
      throw new BadRequestException('Este email já está registrado.');
    }

    // 3. Criar hash seguro da senha
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 4. Criar usuário no banco
    const user = await this.userModel.create({
      name,
      email,
      passwordHash,
      plan: 'free',
    });

    // 5. Enviar email de boas-vindas
    await this.mailService.sendWelcomeEmail(email, name);

    return {
      message: 'Usuário registrado com sucesso.',
      email: user.email,
    };
  }
}
