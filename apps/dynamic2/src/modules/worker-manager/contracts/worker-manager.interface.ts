export interface IWorkerManager {
  createWorker(configId: number, config: string): Promise<void>;
  updateWorker(configId: number, config: string): Promise<void>;
  removeWorker(configId: number): Promise<void>;
  getActiveWorkers(): number[];
}
