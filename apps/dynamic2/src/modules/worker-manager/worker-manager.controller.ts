import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class WorkerManagerController {
  @MessagePattern('admin_settings_queue')
  handleAdminSettingsQueue(data: any) {
    console.log(
      '🚀 ~ WorkerManagerController ~ handleAdminSettingsQueue ~ data:',
      data
    );
  }
}
