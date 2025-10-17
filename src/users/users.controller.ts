import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ValidationPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAllUsers(@Query('role') role?: 'admin' | 'moderator' | 'user') {
    return this.usersService.findAllUsers(role);
  }

  @Get('/get-user-by-id/:userId')
  findUserById(@Param('userId', ParseIntPipe) userId: number) {
    return this.usersService.findUserById(userId);
  }

  @Post('/create-user')
  createUser(
    @Body(ValidationPipe)
    createUserDto: CreateUserDTO,
  ) {
    return this.usersService.createUser(createUserDto);
  }

  @Patch('/update-user/:userId')
  updateUser(
    @Param('userId', ParseIntPipe) userId: number,
    @Body()
    updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.updateUser(userId, updateUserDto);
  }

  @Delete('/delete-user/:userId')
  deleteUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.usersService.deleteUser(userId);
  }
}
