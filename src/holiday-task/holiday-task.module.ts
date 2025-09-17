// src/holiday-task/holiday-task.module.ts
import { Module } from '@nestjs/common';
import { HolidayTaskService } from './holiday-task.service';
import { HolidayTaskController } from './holiday-task.controller';
import { HolidayModule } from 'src/holiday/holiday.module';
import { RemindSettingModule } from 'src/remind-setting/remind-setting.module';
import { RemindLogModule } from 'src/remind-log/remind-log.module';

@Module({
  imports: [
    HolidayModule,  // ✅ 必须导入！这样 HolidayService 才能被注入
    RemindSettingModule,
    RemindLogModule
  ],
  providers: [HolidayTaskService],
  controllers: [HolidayTaskController],
  exports: [HolidayTaskService],
})
export class HolidayTaskModule {}