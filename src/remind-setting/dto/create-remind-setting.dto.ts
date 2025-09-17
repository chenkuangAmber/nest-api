import { IsString, IsNumber, IsOptional, IsInt, Min, Max, IsUrl, ValidateIf } from 'class-validator';

export class CreateRemindSettingDto {
  /**
   * 提醒设置名称（可选）
   * @example 生日提前3天邮件提醒
   */
  @IsString({ message: '名称必须是字符串' })
  @IsOptional()
  name?: string;

  /**
   * 提醒类型：如 'webhook', 'email', 'sms'
   * @example email
   */
  @IsString({ message: '类型必须是字符串' })
  @IsOptional()
  type?: string;

  /**
   * Webhook 地址（仅当 type 为 webhook 时需要）
   * @example https://example.com/webhook/notify
   */
  @ValidateIf((dto) => dto.type === 'webhook')
  @IsUrl({}, { message: 'hookUrl 必须是一个有效的 URL' })
  @IsOptional()
  hookUrl?: string;

  /**
   * 提前多少天提醒（默认 1）
   * @example 3
   */
  @IsInt({ message: 'remindDaysInAdvance 必须是整数' })
  @Min(0, { message: '提前天数不能小于 0' })
  @Max(365, { message: '提前天数不能大于 365' })
  @IsOptional()
  remindDaysInAdvance?: number = 1;

  /**
   * 额外配置（JSON 字符串，可选）
   * @example {"subject": "生日提醒", "template": "simple"}
   */
  @IsString({ message: 'config 必须是字符串（JSON 格式）' })
  @IsOptional()
  config?: string;

  /**
   * 用户 ID（bigint，前端建议用字符串传入）
   * @example 123456789012345
   */
  @IsNumber({}, { message: '用户 ID 必须是数字' })
  userId: number;
}