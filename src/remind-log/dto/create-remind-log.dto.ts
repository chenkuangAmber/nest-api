// src/remind-log/dto/create-remind-log.dto.ts
import { IsString, IsNotEmpty, IsNumber, IsDate, Min, Max } from 'class-validator';

export class CreateRemindLogDto {
  /**
   * 提醒标题
   * @example "🎉 中秋节提醒"
   */
  @IsString({ message: '标题必须是字符串' })
  @IsNotEmpty({ message: '标题不能为空' })
  title: string;

  /**
   * 提醒内容（支持 Markdown）
   * @example "中秋节还有 3 天！记得买月饼哦~"
   */
  @IsString({ message: '内容必须是字符串' })
  content?: string;

  /**
   * 提醒触发时间
   * @example "2025-09-14T08:00:00Z"
   */
  @IsDate({ message: '提醒时间必须是一个有效的日期' })
  @IsNotEmpty({ message: '提醒时间不能为空' })
  remindTime: Date;

  /**
   * 接收用户 ID
   * @example 1
   */
  @IsNumber({ allowNaN: false }, { message: '接收用户 ID 必须是一个数字' })
  @IsNotEmpty({ message: '接收用户 ID 不能为空' })
  receiveUserId: number;

  /**
   * 提醒状态
   * 0: 未发送, 1: 已发送, 2: 发送失败
   * @example 1
   */
  @IsNumber({ allowNaN: false }, { message: '提醒状态必须是数字' })
  @Min(0)
  @Max(2)
  remindStatus: number;
}