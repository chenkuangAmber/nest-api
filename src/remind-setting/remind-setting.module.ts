import { Module } from '@nestjs/common';
import { RemindSettingService } from './remind-setting.service';
import { RemindSettingController } from './remind-setting.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemindSetting } from 'src/entities/remind-setting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RemindSetting])],
  controllers: [RemindSettingController],
  providers: [RemindSettingService],
  exports: [RemindSettingService]
})
export class RemindSettingModule {}
