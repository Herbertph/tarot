import { Controller, Post, Body } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {

  @Post('test-validator')
  testValidator(@Body() dto: RegisterDto) {
    return dto;
  }
}
