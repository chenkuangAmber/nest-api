import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RemindSettingService } from './remind-setting.service';
import { CreateRemindSettingDto } from './dto/create-remind-setting.dto';
import { UpdateRemindSettingDto } from './dto/update-remind-setting.dto';

@Controller('remind-setting')
export class RemindSettingController {
  constructor(private readonly remindSettingService: RemindSettingService) {}

  @Post()
  create(@Body() createRemindSettingDto: CreateRemindSettingDto) {
    return this.remindSettingService.create(createRemindSettingDto);
  }

  @Get()
  findAll() {
    return this.remindSettingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.remindSettingService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRemindSettingDto: UpdateRemindSettingDto) {
    return this.remindSettingService.update(+id, updateRemindSettingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.remindSettingService.remove(+id);
  }
}
