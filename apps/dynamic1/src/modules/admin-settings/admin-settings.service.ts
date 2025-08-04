import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { AdminSetting } from 'apps/dynamic1/src/modules/admin-settings/entities/admin-setting.entity';
import { CreateAdminSettingDto } from './dto/create-admin-setting.dto';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { RabbitMQService } from 'apps/dynamic1/src/modules/rabbitmq/rabbitmq.service';

@Injectable()
export class AdminSettingsService {
  constructor(
    @InjectModel(AdminSetting)
    private readonly adminSettingRepository: typeof AdminSetting,
    private readonly rabbitMQService: RabbitMQService
  ) // private readonly workerManagerService: WorkerManagerService
  {}

  async create(createAdminSettingDto: CreateAdminSettingDto) {
    const { group, token, config } = createAdminSettingDto;
    try {
      const adminSetting = await this.adminSettingRepository.create({
        group,
        token,
        config: JSON.stringify(config),
      });

      // await this.workerManagerService.createWorker(
      //   adminSetting.id,
      //   adminSetting.config
      // );

      await this.rabbitMQService.sendAdminSettings({
        adminSetting,
        status: 'created',
      });
    } catch (error) {
      console.log('🚀 ~ AdminSettingsService ~ create ~ error:', error);
    }
  }

  async findAll() {
    const adminSettings = await this.adminSettingRepository.findAll();
    // const activeWorkers = this.workerManagerService.getActiveWorkers();

    // return {
    //   configs: adminSettings,
    //   activeWorkers,
    //   message: `${adminSettings.length} found, ${activeWorkers.length} active workers`,
    // };
  }

  // async findOne(id: number) {}

  // async update(id: number, updateAdminSettingDto: UpdateAdminSettingDto) {}

  async remove(id: number) {
    try {
      const deletedRows = await this.adminSettingRepository.destroy({
        where: { id },
      });

      if (deletedRows === 0) {
        throw new Error(`Config ID ${id} not found`);
      }

      // await this.workerManagerService.removeWorker(id);

      // return {
      //   message: 'Config removed successfully',
      // };
    } catch (error) {
      throw new Error(`Error removing config: ${error.message}`);
    }
  }

  async initializeExistingWorkers() {
    try {
      const existingConfigs = await this.adminSettingRepository.findAll();

      // for (const config of existingConfigs) {
      //   await this.workerManagerService.createWorker(config.id, config.config);
      // }

      // console.log(
      //   `🚀 ${existingConfigs.length} workers initialized at startup`
      // );
    } catch (error) {
      console.error('Error initializing existing workers:', error);
    }
  }
}
