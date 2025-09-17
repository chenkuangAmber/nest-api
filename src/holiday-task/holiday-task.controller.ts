// src/holiday-task/holiday-task.controller.ts
import { Controller, Get } from '@nestjs/common';
import { HolidayTaskService } from './holiday-task.service';

@Controller('/holiday-task')
export class HolidayTaskController {
  constructor(private readonly holidayTaskService: HolidayTaskService) {}

  /**
   * 手动触发节日检查
   * GET /debug/holiday/check
   */
  @Get('check')
  async manualCheck() {
    await this.holidayTaskService.checkUpcomingHolidays();
    return {
      message: '✅ 节日检查任务已手动执行',
      timestamp: new Date().toISOString(),
    };
  }
}