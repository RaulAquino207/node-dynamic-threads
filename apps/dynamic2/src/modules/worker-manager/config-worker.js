const { parentPort, workerData } = require('worker_threads');

const { configId, config } = workerData;

console.log(`🚀 Worker started for config ID: ${configId}`);

function processConfig() {
  console.log(
    `⚡ [${new Date().toISOString()}] Processing config ID: ${configId}`
  );
  console.log('🚀 ~ config:', config);
}

const interval = setInterval(processConfig, 15000);

parentPort?.on('message', (message) => {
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
