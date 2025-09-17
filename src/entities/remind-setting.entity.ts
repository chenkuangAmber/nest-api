// src/entities/remind-setting.entity.ts
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  @Entity('remind_setting')
  export class RemindSetting {
    @PrimaryGeneratedColumn({ type: 'int' })
    id: number;
  
    @Column({ length: 100, nullable: true })
    name: string;
  
    @Column({ length: 50, nullable: true })
    type: string; // 如: 'webhook', 'email', 'sms'
  
    @Column({ length: 500, nullable: true })
    hookUrl: string;
  
    @Column({ type: 'integer', default: 1, nullable: false })
    remindDaysInAdvance: number;
  
    @Column({ type: 'text', nullable: true })
    config: string; // 可存储 JSON 配置
  
    @CreateDateColumn({ type: 'datetime' })
    createTime: Date;
  
    @UpdateDateColumn({ type: 'datetime' })
    updateTime: Date;
  
    @Column({ type: 'bigint', nullable: false })
    userId: number;
  }