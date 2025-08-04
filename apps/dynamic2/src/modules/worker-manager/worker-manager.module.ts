import { Module } from "@nestjs/common";
// eslint-disable-next-line @nx/enforce-module-boundaries
import { WorkerManagerController } from "apps/dynamic2/src/modules/worker-manager/worker-manager.controller";
// eslint-disable-next-line @nx/enforce-module-boundaries
import { WorkerManagerService } from "apps/dynamic2/src/modules/worker-manager/worker-manager.service";

@Module({
  controllers: [WorkerManagerController],
  providers: [WorkerManagerService],
  exports: [WorkerManagerService],
})
export class WorkersModule {}