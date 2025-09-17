// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemController } from './controllers/item.controller';
import { ItemService } from './services/item.service';
import { Item } from './entities/item.entity';
import { RemindLog } from './entities/remind-log.entity';
import { Holiday } from './entities/holiday.entity';
import { Friend } from './entities/friend.entity';
import { RemindSetting } from './entities/remind-setting.entity';
import { FriendModule } from './friend/friend.module';
import { RemindLogModule } from './remind-log/remind-log.module';
import { HolidayModule } from './holiday/holiday.module';
import { RemindSettingModule } from './remind-setting/remind-setting.module';
import { ScheduleModule } from '@nestjs/schedule';
import { HolidayTaskModule } from './holiday-task/holiday-task.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === 'production' ? '.env.docker' : '.env',
    }),
    FriendModule,
    RemindLogModule,
    HolidayModule,
    RemindSettingModule,
    ScheduleModule.forRoot(), // 启用定时任务
    HolidayTaskModule,
    // 2. TypeORM 动态模块
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: configService.get<string>('DATABASE_PATH'),
        entities: [Item, Friend, Holiday, RemindLog, RemindSetting],
        synchronize: configService.get('NODE_ENV') !== 'production', // 生产关闭
        logging: configService.get('NODE_ENV') === 'development',
      }),
      dataSourceFactory: async (options) => {
        const dataSource = await new DataSource(options).initialize();
        return dataSource;
      },
    }),
    TypeOrmModule.forFeature([Item, Friend, Holiday, RemindLog, RemindSetting]),
    HolidayTaskModule,
  ],
  controllers: [ItemController],
  providers: [ItemService],
})
export class AppModule {}