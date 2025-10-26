import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🚀 Starting MYSTERIOUS TRAVIS development servers...\n');

// Start the mock API server
console.log('Starting mock API server on port 5179...');
const apiServer = spawn('node', ['index.js'], {
  cwd: join(__dirname, 'services', 'mock-api'),
  stdio: 'inherit',
  shell: true
});

// Start the Vite dev server
console.log('Starting Vite dev server on port 5173...');
const viteServer = spawn('npm', ['run', 'dev'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  apiServer.kill();
  viteServer.kill();
  process.exit(0);
});

apiServer.on('error', (err) => {
  console.error('API server error:', err);
});

viteServer.on('error', (err) => {
  console.error('Vite server error:', err);
});

