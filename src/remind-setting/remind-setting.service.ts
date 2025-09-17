// src/remind-settings/remind-setting.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRemindSettingDto } from './dto/create-remind-setting.dto';
import { UpdateRemindSettingDto } from './dto/update-remind-setting.dto';
import { RemindSetting } from 'src/entities/remind-setting.entity';

@Injectable()
export class RemindSettingService {
  constructor(
    @InjectRepository(RemindSetting)
    private readonly remindSettingRepository: Repository<RemindSetting>,
  ) {}

  // 创建提醒设置
  async create(createRemindSettingDto: CreateRemindSettingDto): Promise<RemindSetting> {
    const setting = this.remindSettingRepository.create(createRemindSettingDto);
    return await this.remindSettingRepository.save(setting);
  }

  // 查询所有提醒设置（可加用户过滤）
  async findAll(): Promise<RemindSetting[]> {
    return await this.remindSettingRepository.find();
  }

  // 根据 ID 查询
  async findOne(id: number): Promise<RemindSetting> {
    const setting = await this.remindSettingRepository.findOne({
      where: { id },
    });
    if (!setting) {
      throw new NotFoundException(`ID 为 ${id} 的提醒设置不存在`);
    }
    return setting;
  }

  // 更新提醒设置
  async update(
    id: number,
    updateRemindSettingDto: UpdateRemindSettingDto,
  ): Promise<RemindSetting> {
    const setting = await this.findOne(id);
    Object.assign(setting, updateRemindSettingDto);
    return await this.remindSettingRepository.save(setting);
  }

  // 删除提醒设置
  async remove(id: number): Promise<void> {
    const setting = await this.findOne(id);
    await this.remindSettingRepository.remove(setting);
  }

  // 可选：根据用户查询提醒设置
  async findByUser(userId: number): Promise<RemindSetting[]> {
    return await this.remindSettingRepository.find({
      where: { userId },
    });
  }
}