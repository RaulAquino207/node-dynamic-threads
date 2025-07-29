import { Module } from '@nestjs/common';
import { AdminSettingsService } from './admin-settings.service';
import { AdminSettingsController } from './admin-settings.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { AdminSetting } from 'apps/dynamic1/src/modules/admin-settings/entities/admin-setting.entity';
import { WorkersModule } from 'apps/dynamic1/src/modules/worker-manager/worker-manager.module';

@Module({
  imports: [SequelizeModule.forFeature([AdminSetting]), WorkersModule],
  controllers: [AdminSettingsController],
  providers: [AdminSettingsService],
})
export class AdminSettingsModule {}
