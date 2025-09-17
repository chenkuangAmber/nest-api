// src/holiday/holiday.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { Holiday } from 'src/entities/holiday.entity';

@Injectable()
export class HolidayService {
  constructor(
    @InjectRepository(Holiday)
    private readonly holidayRepository: Repository<Holiday>,
  ) {}

  // ✅ 创建节日
  async create(createHolidayDto: CreateHolidayDto): Promise<Holiday> {
    const holiday = this.holidayRepository.create(createHolidayDto);
    return await this.holidayRepository.save(holiday);
  }

  // ✅ 查询所有节日
  async findAll(): Promise<Holiday[]> {
    return await this.holidayRepository.find();
  }

  // ✅ 根据 ID 查询单个节日
  async findOne(id: number): Promise<Holiday> {
    const holiday = await this.holidayRepository.findOne({
      where: { id },
    });
    if (!holiday) {
      throw new NotFoundException(`节日 ID ${id} 不存在`);
    }
    return holiday;
  }

  // ✅ 更新节日
  async update(id: number, updateHolidayDto: UpdateHolidayDto): Promise<Holiday> {
    const holiday = await this.findOne(id); // 复用 findOne，自动处理 404
    Object.assign(holiday, updateHolidayDto);
    holiday.updateTime = new Date(); // 可选：手动更新时间戳
    return await this.holidayRepository.save(holiday);
  }

  // ✅ 删除节日
  async remove(id: number): Promise<void> {
    const holiday = await this.findOne(id);
    await this.holidayRepository.remove(holiday);
  }
}