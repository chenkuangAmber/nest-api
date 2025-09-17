// src/remind-log/remind-log.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRemindLogDto } from './dto/create-remind-log.dto';
import { UpdateRemindLogDto } from './dto/update-remind-log.dto';
import { Between } from 'typeorm';
import { RemindLog } from 'src/entities/remind-log.entity';

@Injectable()
export class RemindLogService {
  constructor(
    @InjectRepository(RemindLog)
    private readonly remindLogRepository: Repository<RemindLog>,
  ) {}

  /**
   * 创建一条提醒日志
   */
  async create(createRemindLogDto: CreateRemindLogDto): Promise<RemindLog> {
    const log = this.remindLogRepository.create({
      ...createRemindLogDto,
      // 可以在这里设置默认值（如果 DTO 没传）
      // 例如：content: createRemindLogDto.content || '无内容',
    });
    return await this.remindLogRepository.save(log);
  }

  /**
   * 查询所有提醒日志（按创建时间倒序）
   */
  async findAll(): Promise<RemindLog[]> {
    return await this.remindLogRepository.find({
      order: { createTime: 'DESC' }, // 使用 createTime 排序
    });
  }

  /**
   * 分页查询（推荐用于生产环境）
   * @param page 页码（从 1 开始）
   * @param limit 每页数量
   */
  async findAllWithPagination(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [items, totalCount] = await this.remindLogRepository.findAndCount({
      skip,
      take: limit,
      order: { createTime: 'DESC' },
    });
    return {
      items,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    };
  }

  /**
   * 根据 ID 查询单条日志
   */
  async findOne(id: number): Promise<RemindLog> {
    const log = await this.remindLogRepository.findOne({
      where: { id },
    });
    if (!log) {
      throw new Error(`RemindLog with ID ${id} not found`);
    }
    return log;
  }

  /**
   * 更新提醒日志
   */
  async update(id: number, updateRemindLogDto: UpdateRemindLogDto): Promise<RemindLog> {
    const log = await this.findOne(id); // 先查是否存在

    // 更新字段
    Object.assign(log, updateRemindLogDto);

    return await this.remindLogRepository.save(log);
  }

  /**
   * 删除一条日志
   */
  async remove(id: number): Promise<void> {
    const result = await this.remindLogRepository.delete(id);
    if (result.affected === 0) {
      throw new Error(`RemindLog with ID ${id} not found`);
    }
  }

  /**
   * 根据用户 ID 查询该用户的提醒日志
   */
  async findByUserId(userId: number): Promise<RemindLog[]> {
    return await this.remindLogRepository.find({
      where: { receiveUserId: userId },
      order: { remindTime: 'DESC' }, // 按提醒时间倒序
    });
  }

  /**
   * 查询某个时间范围内的提醒日志
   */
  async findByDateRange(
    start: Date,
    end: Date,
    userId?: number,
  ): Promise<RemindLog[]> {
    const where: any = {
      remindTime: { $between: [start, end] },
    };
    if (userId) {
      where.receiveUserId = userId;
    }

    // TypeORM 写法
    return await this.remindLogRepository.find({
      where: {
        remindTime: between(start, end),
        ...(userId && { receiveUserId: userId }),
      },
      order: { remindTime: 'ASC' },
    });
  }
}

// 辅助函数：TypeORM 的 between
const between = (start: Date, end: Date) => Between(start, end);