// src/entities/remind-log.entity.ts
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  @Entity('remind_log')
  export class RemindLog {
    @PrimaryGeneratedColumn({ type: 'int' })
    id: number;
  
    @Column({ length: 200, nullable: false })
    title: string;
  
    @Column({ type: 'text', nullable: true })
    content: string;
  
    @Column({ type: 'datetime', nullable: false })
    remindTime: Date;
  
    @CreateDateColumn({ type: 'datetime' })
    createTime: Date;
  
    @UpdateDateColumn({ type: 'datetime' })
    updateTime: Date;
  
    @Column({ type: 'int', nullable: false })
    receiveUserId: number;

    @Column({ type: 'int'})
    remindStatus: number;
  }