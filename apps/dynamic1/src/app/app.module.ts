import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { dataBaseConfig } from 'apps/dynamic1/src/database/database.config';
import { AdminSettingsModule } from 'apps/dynamic1/src/modules/admin-settings/admin-settings.module';

@Module({
  imports: [AdminSettingsModule, SequelizeModule.forRoot(dataBaseConfig)],
  controllers: [],
  providers: [],
})
export class AppModule {}
