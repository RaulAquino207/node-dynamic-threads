import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { AdminSetting } from 'apps/dynamic1/src/modules/admin-settings/entities/admin-setting.entity';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { RabbitMQService } from 'apps/dynamic1/src/modules/rabbitmq/rabbitmq.service';
import { AdminSettingsController } from './admin-settings.controller';
import { AdminSettingsService } from './admin-settings.service';

@Module({
  imports: [SequelizeModule.forFeature([AdminSetting])],
  controllers: [AdminSettingsController],
  providers: [AdminSettingsService, RabbitMQService],
})
export class AdminSettingsModule {}
