import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { UsersService } from './users.service';
import { AdminCreateUserDto, UpdateUserDto } from './dto/user.dto';
import { ServiceApiKeyGuard } from '../common/guards/service-api-key.guard';
import { SessionAuthGuard } from '../common/guards/session-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseGuards(ServiceApiKeyGuard)
  adminCreate(@Body() dto: AdminCreateUserDto) {
    return this.usersService.adminCreate(dto).then((u) => this.usersService.sanitizeUser(u));
  }

  @Get()
  @UseGuards(ServiceApiKeyGuard)
  findAll() {
    return this.usersService.findAll().then((users) =>
      users.map((u) => this.usersService.sanitizeUser(u)),
    );
  }

  @Get(':id')
  @UseGuards(ServiceApiKeyGuard)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id).then((u) => this.usersService.sanitizeUser(u));
  }

  @Put(':id')
  @UseGuards(SessionAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateUserDto, @Req() req: Request) {
    if (req.session!.userId !== id) {
      throw new ForbiddenException('You can only update your own profile');
    }
    return this.usersService.update(id, dto).then((u) => this.usersService.sanitizeUser(u));
  }

  @Delete(':id')
  @UseGuards(ServiceApiKeyGuard)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id).then((u) => this.usersService.sanitizeUser(u));
  }
}
