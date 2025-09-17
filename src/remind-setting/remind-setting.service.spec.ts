import { Test, TestingModule } from '@nestjs/testing';
import { RemindSettingService } from './remind-setting.service';

describe('RemindSettingService', () => {
  let service: RemindSettingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RemindSettingService],
    }).compile();

    service = module.get<RemindSettingService>(RemindSettingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
