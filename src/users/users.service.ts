import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
      age: 25,
      role: 'admin',
    },
    { id: 2, name: 'Bob', email: 'bob@example.com', age: 30, role: 'user' },
    {
      id: 3,
      name: 'Charlie',
      email: 'charlie@example.com',
      age: 28,
      role: 'moderator',
    },
    { id: 4, name: 'Diana', email: 'diana@example.com', age: 22, role: 'user' },
    {
      id: 5,
      name: 'Ethan',
      email: 'ethan@example.com',
      age: 35,
      role: 'admin',
    },
  ];

  findAllUsers(role?: 'admin' | 'moderator' | 'user') {
    if (role) {
      const usersWithRole = this.users.filter((user) => user.role == role);
      return usersWithRole;
    }
    return this.users;
  }

  findUserById(userId: number) {
    const user = this.users.find((user) => user.id == userId);
    return user;
  }

  createUser(createUserDto: CreateUserDTO) {
    const newUser = {
      id: this.users.length + 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(
    userId: number,
    updateUserDto: UpdateUserDto,
  ) {
    const passedUser = this.users.find((user) => user.id == userId);
    if (!passedUser) {
      throw new NotFoundException('User not found.');
    }
    this.users = this.users.map((user) => {
      if (user.id == userId) {
        return {
          ...user,
          ...updateUserDto,
        };
      }
      return user;
    });
    return { ...passedUser, ...updateUserDto };
  }

  deleteUser(userId: number) {
    const passedUser = this.users.find((user) => user.id == userId);
    if (!passedUser) {
      throw new NotFoundException('User not found.');
    }
    this.users = this.users.filter((user) => user.id != userId);

    return { ...passedUser };
  }
}
