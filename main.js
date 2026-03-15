import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { changeDirectory, listFolder } from './src/navigation.js';

let currentDir = homedir();

const main = async () => {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: '>',
  });

  console.log('Welcome to Data Processing CLI!');
  console.log(`You are currently in ${currentDir}`);
  rl.prompt();
  rl.on('line', async (line) => {
    const cmdFromUser = line.trim().split(' ');
    const firstArg = cmdFromUser[0];
    const secondArg = cmdFromUser[1] || '';
    switch (firstArg) {
      case '.exit':
        rl.prompt();
        rl.close();
        break;
      case 'up':
        currentDir = resolve(currentDir, '../');
        break;
      case 'cd':
        try {
          currentDir = await changeDirectory(currentDir, secondArg);
        } catch {
          console.error('FS operation failed');
        }
        break;
      case 'ls':
        try {
          listFolder(currentDir);
        } catch {
          console.error('FS operation failed');
        }
      default:
        console.log('Unknown command');
        rl.prompt();
        break;
    }
    console.log(`You are currently in ${currentDir}`);
  });
  rl.on('close', () => {
    console.log('Thank you for using Data Processing CLI!');
  });
};

await main();
