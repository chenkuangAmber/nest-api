// src/friend/friend.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFriendDto } from './dto/create-friend.dto';
import { UpdateFriendDto } from './dto/update-friend.dto';
import { Friend } from 'src/entities/friend.entity';

@Injectable()
export class FriendService {
  constructor(
    @InjectRepository(Friend)
    private readonly friendRepository: Repository<Friend>,
  ) {}

  // ✅ 实现 create 方法
  async create(createFriendDto: CreateFriendDto): Promise<Friend> {
    const friend = this.friendRepository.create(createFriendDto);
    return await this.friendRepository.save(friend);
  }

  // ✅ 实现 findAll
  async findAll(): Promise<Friend[]> {
    return await this.friendRepository.find();
  }

  // ✅ 实现 findOne
  async findOne(id: number): Promise<Friend> {
    return await this.friendRepository.findOne({ where: { id } });
  }

  // ✅ 实现 update
  async update(id: number, updateFriendDto: UpdateFriendDto): Promise<Friend> {
    await this.friendRepository.update(id, updateFriendDto);
    return await this.findOne(id);
  }

  // ✅ 实现 remove
  async remove(id: number): Promise<void> {
    await this.friendRepository.delete(id);
  }
}