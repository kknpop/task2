import { resolve } from 'node:path';
import { readdir, stat } from 'node:fs/promises';
const customError = new Error('FS operation failed');

export const changeDirectory = async (currentDir, newDir) => {
  if (!newDir) throw customError;
  const newPath = resolve(currentDir, newDir);
  try {
    const newPathStat = await stat(newPath);
    if (!newPathStat.isDirectory()) throw customError;
    return newPath;
  } catch {
    throw customError;
  }
};

export const listFolder = async (directory) => {
  let folderList = [];
  let fileList = [];
  try {
    const files = await readdir(directory);

    for (const file of files) {
      if (file.startsWith('.')) continue; //skip hidden
      const filePath = resolve(directory, file);
      const stats = await stat(filePath);
      if (stats.isDirectory) folderList.push(file);
      if (stats.isFile) fileList.push(file);
    }

    const filesSorted = fileList.sort((a, b) => a.localeCompare(b));
    const foldersSorted = folderList.sort((a, b) => a.localeCompare(b));

    for (const folder of foldersSorted) console.log(`${folder}\t[folder]`);
    for (const file of filesSorted) console.log(`${file}\t[file]`);
  } catch {
    throw customError;
  }
};
