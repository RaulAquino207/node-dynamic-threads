import { Injectable } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { AdminSetting } from 'apps/dynamic1/src/modules/admin-settings/entities/admin-setting.entity';

export type RabbitMQAdminSettings = {
  adminSetting: AdminSetting;
  status: 'created' | 'updated' | 'deleted';
};

@Injectable()
export class RabbitMQService {
  private readonly client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://localhost:5672'],
        queue: 'admin_settings_queue',
        queueOptions: {
          durable: false,
        }
      },
    });
  }

  async sendAdminSettings(adminSetting: RabbitMQAdminSettings) {
    return await this.client
      .emit('admin_settings_queue', adminSetting)
      .toPromise();
  }
}
