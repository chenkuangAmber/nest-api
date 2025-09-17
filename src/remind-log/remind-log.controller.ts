import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RemindLogService } from './remind-log.service';
import { CreateRemindLogDto } from './dto/create-remind-log.dto';
import { UpdateRemindLogDto } from './dto/update-remind-log.dto';

@Controller('remind-log')
export class RemindLogController {
  constructor(private readonly remindLogService: RemindLogService) {}

  @Post()
  create(@Body() createRemindLogDto: CreateRemindLogDto) {
    return this.remindLogService.create(createRemindLogDto);
  }

  @Get()
  findAll() {
    return this.remindLogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.remindLogService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRemindLogDto: UpdateRemindLogDto) {
    return this.remindLogService.update(+id, updateRemindLogDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.remindLogService.remove(+id);
  }
}
