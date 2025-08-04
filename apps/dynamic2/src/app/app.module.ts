import { Module } from '@nestjs/common';
import { WorkersModule } from 'apps/dynamic2/src/modules/worker-manager/worker-manager.module';

@Module({
  imports: [WorkersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
