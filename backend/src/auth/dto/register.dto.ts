import { IsEmail, IsNotEmpty, MinLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Nome é obrigatório.' })
  name: string;

  @IsEmail({}, { message: 'Email inválido.' })
  email: string;

  @MinLength(8, { message: 'Senha deve ter no mínimo 8 caracteres.' })
  @Matches(/[A-Z]/, { message: 'Senha deve conter pelo menos uma letra maiúscula.' })
  @Matches(/\d/, { message: 'Senha deve conter pelo menos um número.' })
  @Matches(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, {
    message: 'Senha deve conter pelo menos um símbolo.',
  })
  password: string;
}
