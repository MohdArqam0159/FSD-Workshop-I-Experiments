import { writeFile, readFile, appendFile, unlink } from 'node:fs/promises';

const file = 'notes.txt';
try {
  await writeFile(file, 'FSD Workshop-I\n', 'utf8');
  console.log('File created.');
  console.log('Original content:\n' + await readFile(file, 'utf8'));
  await appendFile(file, 'Learning Node.js file system module.\n', 'utf8');
  console.log('Updated content:\n' + await readFile(file, 'utf8'));
  await unlink(file);
  console.log('File deleted.');
} catch (error) {
  console.error('File operation failed:', error.message);
  process.exitCode = 1;
}
