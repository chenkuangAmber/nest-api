// src/entities/holiday.entity.ts
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  @Entity('holiday')
  export class Holiday {
    @PrimaryGeneratedColumn({ type: 'int' })
    id: number;
  
    @Column({ length: 100, nullable: false })
    name: string;
  
    @Column({ type: 'date', nullable: false })
    date: string; // YYYY-MM-DD
  
    @Column({ length: 50, nullable: false })
    type: string; // 如: '节日', '生日', '纪念日'
  
    @Column({ type: 'text', nullable: true })
    description: string;
  
    @CreateDateColumn({ type: 'datetime' })
    createTime: Date;
  
    @UpdateDateColumn({ type: 'datetime' })
    updateTime: Date;
  
    @Column({ type: 'bigint', nullable: false })
    userId: number;
  
    @Column({ length: 10, nullable: true, default: '🎉' })
    icon: string; // 可存储 Emoji 或图标名
  }