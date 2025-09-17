import { Test, TestingModule } from '@nestjs/testing';
import { RemindLogService } from './remind-log.service';

describe('RemindLogService', () => {
  let service: RemindLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RemindLogService],
    }).compile();

    service = module.get<RemindLogService>(RemindLogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
