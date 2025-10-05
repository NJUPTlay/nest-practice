import { Controller, Get, Param, Post, Body, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/entrities/User';

@Controller('user')
export class UserController {
  constructor(private readonly appService: UserService) {}

  @Get()
  async getUser(): Promise<User[]> {
    const users = await this.appService.findAll();
    return users;
  }

  @Get(':id')
  async getUserById(@Param('id') id: number): Promise<User|null> {
    const user = await this.appService.findOne(id);
    return user;
  }

  @Post()
  async createUser(@Body() user: User): Promise<User> {
    const newUser = await this.appService.create(user);
    return newUser;
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: number): Promise<void> {
    await this.appService.remove(id);
  }
}
