// src/remind-log/dto/update-remind-log.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateRemindLogDto } from './create-remind-log.dto';

/**
 * UpdateRemindLogDto 继承 CreateRemindLogDto，并使所有字段可选
 */
export class UpdateRemindLogDto extends PartialType(CreateRemindLogDto) {}