import { parentPort, workerData } from 'worker_threads';

interface WorkerData {
  configId: number;
  config: string;
}

const { configId, config } = workerData as WorkerData;

console.log(`🚀 Worker started for config ID: ${configId}`);

function processConfig() {
  console.log(
    `⚡ [${new Date().toISOString()}] Processing config ID: ${configId}`
  );
  console.log('🚀 ~ config:', config);
}

const interval = setInterval(processConfig, 15000);

parentPort?.on('message', (message: any) => {
  if (message === 'terminate') {
    console.log(`🛑 Worker ${configId} being finished...`);
    clearInterval(interval);
    process.exit(0);
  }

  if (message.type === 'update-config') {
    console.log(`🔄 Config ${configId} updated:`, message.config);
  }
});

processConfig();
