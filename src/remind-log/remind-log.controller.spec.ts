import { Test, TestingModule } from '@nestjs/testing';
import { RemindLogController } from './remind-log.controller';
import { RemindLogService } from './remind-log.service';

describe('RemindLogController', () => {
  let controller: RemindLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RemindLogController],
      providers: [RemindLogService],
    }).compile();

    controller = module.get<RemindLogController>(RemindLogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
