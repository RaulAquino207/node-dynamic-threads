import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Worker } from 'worker_threads';
import { join } from 'path';
import { IWorkerManager } from 'apps/dynamic1/src/modules/worker-manager/contracts/worker-manager.interface';
// import './config-worker';

@Injectable()
export class WorkerManagerService implements IWorkerManager, OnModuleDestroy {
  private readonly logger = new Logger(WorkerManagerService.name);
  private readonly workers = new Map<number, Worker>();

  async createWorker(configId: number, config: string): Promise<void> {
    try {
      if (this.workers.has(configId)) {
        await this.removeWorker(configId);
      }

      // const workerPath = join(__dirname, 'config-worker.js');
      const workerPath = "/home/ubuntu-2404/Repositories/node-dynamic-threads/apps/dynamic1/src/modules/worker-manager/config-worker.js";

      const worker = new Worker(workerPath, {
        workerData: {
          configId,
          config,
        },
      });

      worker.on('error', (error) => {
        this.logger.error(`Worker ${configId} error:`, error);
        this.workers.delete(configId);
      });

      worker.on('exit', (code) => {
        this.logger.log(`Worker ${configId} exited with code: ${code}`);
        this.workers.delete(configId);
      });

      worker.on('message', (message) => {
        this.logger.log(`Worker ${configId} message:`, message);
      });

      this.workers.set(configId, worker);
      this.logger.log(`✅ Worker created with ID: ${configId}`);
    } catch (error) {
      this.logger.error(`Error creating worker for config ${configId}:`, error);
      throw error;
    }
  }

  async updateWorker(configId: number, config: string): Promise<void> {
    const worker = this.workers.get(configId);

    if (!worker) {
      this.logger.warn(
        `Worker ${configId} not found for update. Creating new...`
      );
      return this.createWorker(configId, config);
    }

    try {
      worker.postMessage({
        type: 'update-config',
        config,
      });

      this.logger.log(`🔄 Config updated for worker ${configId}`);
    } catch (error) {
      this.logger.error(`Error updating worker ${configId}:`, error);

      await this.removeWorker(configId);
      await this.createWorker(configId, config);
    }
  }

  async removeWorker(configId: number): Promise<void> {
    const worker = this.workers.get(configId);

    if (!worker) {
      this.logger.warn(`Worker ${configId} not found for removal`);
      return;
    }

    try {
      worker.postMessage('terminate');

      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          worker.terminate();
          resolve(void 0);
        }, 5000);

        worker.on('exit', () => {
          clearTimeout(timeout);
          resolve(void 0);
        });
      });

      this.workers.delete(configId);
      this.logger.log(`🚮 Worker ${configId} removed`);
    } catch (error) {
      this.logger.error(`Error removing worker ${configId}:`, error);

      await worker.terminate();
      this.workers.delete(configId);
    }
  }

  getActiveWorkers(): number[] {
    return Array.from(this.workers.keys());
  }

  async onModuleDestroy() {
    this.logger.log('🧹 Cleaning up all workers...');

    const promises = Array.from(this.workers.keys()).map((configId) =>
      this.removeWorker(configId)
    );

    await Promise.all(promises);
    this.logger.log('✅ All workers cleaned up');
  }
}
