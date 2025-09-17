import { Module } from '@nestjs/common';
import { RemindLogService } from './remind-log.service';
import { RemindLogController } from './remind-log.controller';
import { RemindLog } from 'src/entities/remind-log.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([RemindLog])],
  controllers: [RemindLogController],
  providers: [RemindLogService],
  exports: [RemindLogService]
})
export class RemindLogModule {}
