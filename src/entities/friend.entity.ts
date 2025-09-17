// src/entities/friend.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 朋友实体类
 * 对应数据库表 `friend`
 */
@Entity('friend')
export class Friend {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  /**
   * 姓名
   * @example "张三"
   */
  @Column({ length: 100, nullable: false })
  name: string;

  /**
   * 年龄
   * 可为空
   * @example 25
   */
  @Column({ type: 'integer', nullable: true })
  age: number;

  /**
   * 地址
   * 可为空
   * @example "北京市朝阳区xxx街道"
   */
  @Column({ length: 255, nullable: true })
  address: string;

  /**
   * 手机号码
   * 可为空
   * @example "13800138000"
   */
  @Column({ length: 20, nullable: true })
  phone: string;

  /**
   * 电子邮箱
   * 可为空
   * @example "zhangsan@example.com"
   */
  @Column({ length: 100, nullable: true })
  email: string;

  /**
   * 生日（YYYY-MM-DD）
   * 可为空
   * @example "1995-08-20"
   */
  @Column({ type: 'date', nullable: true })
  birthday: string; // YYYY-MM-DD

  /**
   * 创建时间
   * 自动生成，无需手动设置
   * @example "2025-09-08T10:00:00.000Z"
   */
  @CreateDateColumn({ type: 'datetime' })
  createTime: Date;

  /**
   * 更新时间
   * 每次更新时自动刷新
   * @example "2025-09-08T14:30:00.000Z"
   */
  @UpdateDateColumn({ type: 'datetime' })
  updateTime: Date;

  /**
   * 性别
   * 0: 未知, 1: 男, 2: 女
   * 可为空
   * @example 1
   */
  @Column({ type: 'integer', nullable: true })
  sex: number; // 0: 未知, 1: 男, 2: 女

  /**
   * 兴趣爱好
   * 可为空
   * @example "读书、跑步、摄影"
   */
  @Column({ length: 255, nullable: true })
  hobby: string;

  /**
   * 关系类型（如：同学、同事、好友等）
   * 可为空
   * @example "大学同学"
   */
  @Column({ length: 100, nullable: true })
  relationship: string;

  /**
   * 备注信息
   * 长文本，可为空
   * @example "高中同桌，关系很好"
   */
  @Column({ type: 'text', nullable: true })
  remark: string;

  /**
   * 所属用户 ID
   * 标识该朋友属于哪个用户（外键逻辑上关联 user 表）
   * 不可为空
   * 使用 bigint 支持大用户ID（如微信OpenID）
   * @example "123456789012345"
   */
  @Column({ type: 'bigint', nullable: false })
  userId: number;

  /**
   * 相识时间（第一次见面的日期）
   * 格式：YYYY-MM-DD
   * 可为空
   * @example "2020-03-15"
   */
  @Column({ type: 'date', nullable: true })
  firstMeetDate: string; // YYYY-MM-DD

    /**
   * 确定关系时间（如：成为挚友、结拜、闺蜜日等）
   * 格式：YYYY-MM-DD
   * 可为空
   * @example "2022-10-01"
   */
    @Column({ type: 'date', nullable: true })
    relationshipDate: string; // YYYY-MM-DD
}