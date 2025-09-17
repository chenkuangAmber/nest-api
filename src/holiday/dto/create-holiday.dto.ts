import { IsString, IsNotEmpty, IsOptional, IsNumberString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateHolidayDto {
  /**
   * 节日名称
   * @example 春节
   */
  @IsString({ message: '节日名称必须是字符串' })
  @IsNotEmpty({ message: '节日名称不能为空' })
  name: string;

  /**
   * 日期（YYYY-MM-DD 格式）
   * @example 2025-01-29
   */
  @IsString({ message: '日期必须是字符串格式 YYYY-MM-DD' })
  @IsNotEmpty({ message: '日期不能为空' })
  @Type(() => String)
  date: string; // 前端传 "2025-01-29"

  /**
   * 类型：节日、生日、纪念日等
   * @example 节日
   */
  @IsString({ message: '类型必须是字符串' })
  @IsNotEmpty({ message: '类型不能为空' })
  type: string;

  /**
   * 描述（可选）
   * @example 农历新年，阖家团圆
   */
  @IsString({ message: '描述必须是字符串' })
  @IsOptional()
  description?: string;

  /**
   * 用户 ID（bigint 类型，用字符串传入避免精度丢失）
   * @example 123456789012345
   */
  @IsNumberString({}, { message: '用户 ID 必须是数字字符串' })
  @IsNotEmpty({ message: '用户 ID 不能为空' })
  userId: number; // 前端用字符串传入，后端再转为 bigint

  /**
   * 图标（可选，Emoji 或图标名）
   * @example 🎉
   */
  @IsString({ message: '图标必须是字符串' })
  @IsOptional()
  @IsNotEmpty()
  icon?: string;
}