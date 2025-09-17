import { Test, TestingModule } from '@nestjs/testing';
import { RemindSettingController } from './remind-setting.controller';
import { RemindSettingService } from './remind-setting.service';

describe('RemindSettingController', () => {
  let controller: RemindSettingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RemindSettingController],
      providers: [RemindSettingService],
    }).compile();

    controller = module.get<RemindSettingController>(RemindSettingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
