import { Module } from "@nestjs/common";
import { WorkerManagerService } from "apps/dynamic1/src/modules/worker-manager/worker-manager.service";

@Module({
  providers: [WorkerManagerService],
  exports: [WorkerManagerService],
})
export class WorkersModule {}