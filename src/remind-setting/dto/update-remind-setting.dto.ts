import { PartialType } from '@nestjs/mapped-types';
import { CreateRemindSettingDto } from './create-remind-setting.dto';

export class UpdateRemindSettingDto extends PartialType(CreateRemindSettingDto) {}
