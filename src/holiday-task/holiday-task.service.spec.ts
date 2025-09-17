import { Test, TestingModule } from '@nestjs/testing';
import { HolidayTaskService } from './holiday-task.service';

describe('HolidayTaskService', () => {
  let service: HolidayTaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HolidayTaskService],
    }).compile();

    service = module.get<HolidayTaskService>(HolidayTaskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
